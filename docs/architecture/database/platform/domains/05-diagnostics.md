# Diagnostics — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [diagnostics.specimens](#diagnostics-specimens) — Physical mapping of specimen; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [diagnostics.specimen_custodies](#diagnostics-specimen_custodies) — Physical mapping of specimen_custody; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [diagnostics.specimen_derivation_links](#diagnostics-specimen_derivation_links) — Physical mapping of specimen_derivation_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [diagnostics.work_specimen_links](#diagnostics-work_specimen_links) — Physical mapping of work_specimen_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [catalogue.product_definitions](#catalogue-product_definitions) — Physical mapping of product_definition; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [supply.device_units](#supply-device_units) — Physical mapping of device_unit; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [supply.device_uses](#supply-device_uses) — Physical mapping of device_use; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [supply.device_custodies](#supply-device_custodies) — Physical mapping of device_custody; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md
- [diagnostics.lab_accessions](#diagnostics-lab_accessions) — One laboratory issuer-local receipt/accession context
- [diagnostics.specimen_containers](#diagnostics-specimen_containers) — One source-described physical container
- [diagnostics.lab_test_items](#diagnostics-lab_test_items) — One requested test/material portion tracked by the accepting laboratory
- [diagnostics.material_acceptance_events](#diagnostics-material_acceptance_events) — One acceptance, rejection or recollection request
- [diagnostics.material_loans](#diagnostics-material_loans) — One issue/loan/return of block, slide or other retained material
- [diagnostics.analysis_runs](#diagnostics-analysis_runs) — One source-attributed instrument/manual processing run
- [diagnostics.run_test_items](#diagnostics-run_test_items) — One accepted test processed in a run
- [diagnostics.quality_control_observations](#diagnostics-quality_control_observations) — One quality/control observation and recorded decision
- [diagnostics.lab_result_items](#diagnostics-lab_result_items) — One source-attributed result for an exact test item
- [diagnostics.report_versions](#diagnostics-report_versions) — One issued lab/imaging report revision with exact evidence
- [diagnostics.report_result_links](#diagnostics-report_result_links) — One result included in an exact report version
- [diagnostics.result_notifications](#diagnostics-result_notifications) — One attempted/delivered/acknowledged result communication
- [diagnostics.imaging_studies](#diagnostics-imaging_studies) — One source-scoped imaging/functional study
- [diagnostics.study_objects](#diagnostics-study_objects) — One archive series/object descriptor or external locator
- [diagnostics.study_report_links](#diagnostics-study_report_links) — One report version describing an exact study
- [diagnostics.functional_recordings](#diagnostics-functional_recordings) — One waveform/functional recording artifact with measurement context
- [blood.donor_records](#blood-donor_records) — One blood-service-local donor registration, not a universal patient merge
- [blood.donation_events](#blood-donation_events) — One source-attributed donation occurrence
- [blood.components](#blood-components) — One traceable unit or derived component
- [blood.screening_results](#blood-screening_results) — One exact screening result/evidence for a donation/component
- [blood.compatibility_requests](#blood-compatibility_requests) — One patient/order-specific requested component and compatibility context
- [blood.compatibility_results](#blood-compatibility_results) — One source-described compatibility result for a requested unit
- [blood.component_events](#blood-component_events) — One reservation, release, issue, return or disposal event
- [blood.transfusion_events](#blood-transfusion_events) — One recorded actual administration/reaction event
- [diagnostics.microbiology_result_components](#diagnostics-microbiology_result_components) — One source organism/susceptibility result component, not a clinical interpretation

<a id="diagnostics-specimens"></a>

## `diagnostics.specimens`

Physical mapping of specimen; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DSS`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `material_description` | `text` | R | Actual material context, without inferred origin. No additional requiredness condition; preserve actual source meaning. |
| `specimen_reference` | `text` | O | Source accession/specimen label. No additional requiredness condition; preserve actual source meaning. |
| `reference_issuer` | `text` | C | Source scope of specimen_reference. Required when the corresponding source reference/code is supplied; otherwise null. |
| `collection_at` | `timestamptz(6)` | O | Exact collection event when known. No additional requiredness condition; preserve actual source meaning. |
| `collection_on` | `date` | O | Date-only collection if known. No additional requiredness condition; preserve actual source meaning. |
| `received_at` | `timestamptz(6)` | O | Actual receipt, not collection. No additional requiredness condition; preserve actual source meaning. |
| `specimen_origin_code` | `text` | R | Collected/derived/received_unknown source meaning. No additional requiredness condition; preserve actual source meaning. |
| `container_reference` | `text` | O | Container/source context, distinct from specimen. No additional requiredness condition; preserve actual source meaning. |
| `condition_note` | `text` | O | Source condition/acceptance/uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.specimens; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `specimen_origin_code_version_id` | `uuid` | R | Pinned code family specimen_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1968a6c3224eeb0f96_ck` — primary key: id
- `p_181d3bab9172e2fbd8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_91a2ae2a9fd39bed93_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_694aaec9f55b8afbdf_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_32875dc6627d191a04_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d5f699ddb98130e5d6_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a9d5074fba6950c8c4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_11d0f847b305687efc_ck` — guard: CODE: specimen_origin_code belongs to specimen_origin at specimen_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4ceac4dc635782f1a6_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_cf84cd3a698e1199b8_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_e0d69cc0f6c5a98701_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_70c8a2fb697c711cd6_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_0ec8e18c9703b97001_ck` — check: reference_kind_key = 'diagnostics.specimens'
- `p_4f713b5bffc0552ce9_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_0639e3dbdd14de8033_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7dfe64ef1af82c4d0f_ck` — guard: Code specimen_origin_code and specimen_origin_code_version_id either both null or same published family specimen_origin; no caller-controlled family.
- `p_018ef6858903419856_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b9ca63cd04321a8bf7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ff0237f67df19f0af7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_716aa128695b2a825c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c743cdb631427ffe9f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_42df1596c2cf386417_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0aad81905acd57607_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e28d7af68215a1b0d1_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe162306014f5a22a9_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6a63178d06d99ea78_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30b23f04e936b9728b_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eadeb8516b39d55cec_ck` — check: material_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19a424c8147fac4f78_ck` — check: specimen_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64922854fd46a0f989_ck` — check: reference_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52dde19b2e18a1da84_ck` — check: collection_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_be284468b2baa60507_ck` — check: collection_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_511d470ef21992ee24_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_63d4e1fd775cb1bd96_ck` — check: specimen_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ef8693a497a63ea80_ck` — check: container_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d7010cc18b9b7c77c_ck` — check: condition_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_916c4287fd79f0f786_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e1fdcb05f5ee575f6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0816451c8b1f48a211_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0f2421ecd953611a76_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_50e75469e28e5ef7c3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4334adbdf5c8d7540a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3631798e1f8cfa7cd2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c13f204fbd55b3dc1f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d6f08c562544b4e45b_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1ee3443724ce9caec8_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d430352136ebed2204_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7a1f56c2d0f7d64a0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_738831e5fce508fea0_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d4e3963d92ee810c50_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d2a7b2e6f4ed4cef6a_fk` | `specimen_origin_code_version_id`, `specimen_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_76f8abcda895e5d1c2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ac64cbbef8fd5a9604_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2c5575a787ab926932_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ecd2aaf62a347d2ee9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0c8d3cbb0972800caf_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4887f0bfac8b7dbcb5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3c737d09a18a030e20_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6fad62ef7af870fab8_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_979fd692faeaadad92_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_8b01087cc1aae48637_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_245eaad273baf4b40b_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-specimen_custodies"></a>

## `diagnostics.specimen_custodies`

Physical mapping of specimen_custody; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DSC`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `specimen_id` | `uuid` | R | `diagnostics.specimens`; Material concerned. No additional requiredness condition; preserve actual source meaning. |
| `sending_custodian` | `text` | C | Source custodian as stated. At least known origin/destination or explicit limitation required. |
| `receiving_custodian` | `text` | C | Intended/actual receiver as stated. Required for claimed receipt/return into custody when known; missing receiver requires limitation_note and cannot prove named acceptance. |
| `custody_event_code` | `text` | R | Dispatch/receipt/return/hold/disposition or recorded source purpose. No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `numeric(24,6)` | O | Source-stated transferred quantity. No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `text` | C | Unit when quantity provided. Required when the corresponding quantity is supplied; otherwise null. |
| `acceptance_evidence` | `text` | C | Evidence for asserted actual acceptance. Required when claiming actual receipt/acceptance; absent evidence cannot be promoted from dispatch. |
| `limitation_note` | `text` | O | Unknown custodian/quantity/source or discrepancy. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.specimen_custodies; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `custody_event_code_version_id` | `uuid` | R | Pinned code family custody_event; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_0c83cc901c81bfb918_ck` — primary key: id
- `p_0778002f2a081aa198_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5f256c87795c6cfddb_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9d364d694ddef9c6e1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_00b077d5a44c16f7c2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_36f61e9f30cfaee5b1_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_28085555c85e90a265_ck` — guard: CODE: custody_event_code belongs to custody_event at custody_event_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d7d526b41e61535c01_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_7aa39a231955ab4893_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_ecd5d19b4f63223d51_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_8373ae9ad17df2d141_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_c50473f5e3f1bb0946_ck` — check: reference_kind_key = 'diagnostics.specimen_custodies'
- `p_5a06564e06eeb09959_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5d93e77dce65b71af4_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_fddb959292b334f366_ck` — guard: Code custody_event_code and custody_event_code_version_id either both null or same published family custody_event; no caller-controlled family.
- `p_febfd6661ccbd5f42a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b3786d8442351baacb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cb86fdc9fee7d863b8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9486771a585cab7726_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb81f09acae6677d2c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de66ed2c6cc183dcd6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccb02d40244304c5f3_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41437bddb332b75511_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e537b44e2934ae0a7_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b17661032b837c8b08_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_11dfa62ca97e26c766_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d6651c242dd25d70a7_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fac1d388feefc57ff9_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_436b012cf942fc939a_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e1a85d85907768d98_ck` — check: sending_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eee2a3c4bad985f24c_ck` — check: receiving_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e87b12ecc534a41ed_ck` — check: custody_event_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_291fa8f8ffcf602c7d_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d4b7cced801b7b4df9_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4a70e4745f9b7ade77_ck` — check: acceptance_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fde26f9a43017ab0a7_ck` — check: limitation_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63caf8f851e1392c3b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0a22ac50253b741fe_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_65740c524b799037bf_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_851a6a6cda04e91504_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f040ee15c5c2a56802_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4d9a1e5e0897a4fbdb_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4c1035223dda88ab69_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a6d3173288e8555fb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d12ca954c3c0275ccf_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7636a8f4c10095b8b_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7dfdca23706d5bca0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f21243b79a31d2627_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c19731a4a22c07dd14_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_90aecc41b047c510f6_fk` | `custody_event_code_version_id`, `custody_event_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8d209cd2255c159103_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3b421cb4ca0a7860b7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_72fdbf965c3e8d584c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6365f19b8fbb56e58c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0ee1bd0e37b76e3a6f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_59fae82e6ca9fb0a1e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c53c43780d3cdb1212_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_48f0c958c9de8fb0a0_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_262004fd5348943492_ix` | `data_space_id`, `specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_fdfa2dd7f34cf3a799_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-specimen_derivation_links"></a>

## `diagnostics.specimen_derivation_links`

Physical mapping of specimen_derivation_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DSDL`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `derived_specimen_id` | `uuid` | R | `diagnostics.specimens`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `source_specimen_id` | `uuid` | R | `diagnostics.specimens`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `process_description` | `text` | R | Source derivation/process context. No additional requiredness condition; preserve actual source meaning. |
| `processed_at` | `timestamptz(6)` | O | Actual processing time if known. No additional requiredness condition; preserve actual source meaning. |
| `source_quantity` | `numeric(24,6)` | O | Source-stated contribution amount; do not infer. No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `text` | C | Unit for supplied source_quantity. Required with source_quantity. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.specimen_derivation_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_01f0df9e44e6ea7517_ck` — primary key: id
- `p_6069afb1965da9a05f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fe3bf6c5e68320baa4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d71e1562e9137abb0b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e549c6782d8e47f8c9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6137db124de00016b8_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_310e887a148873fe29_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_7ac5dc7bcfbcadd5da_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_2e944f9a89f1c21535_ck` — check: reference_kind_key = 'diagnostics.specimen_derivation_links'
- `p_aae2c76fb15988ecd4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_25482cf17c752ffe69_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df4d1b91388d61cbf0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9939e96f44bde3fe37_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_090d96a8a0c3ad0403_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4579fe2616bb97e663_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_85b9b713fbfc0c9ffc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b958df7529011f42d_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71929a7f64cf1917b1_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a10965c425cd6c1d7e_ck` — check: process_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26db2e2a16cb2b628d_ck` — check: processed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_20ce9266845007481d_ck` — check: source_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_9092c2e9f2f5f1bfc3_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ec6d778bff5ab8f35_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2a0fa8189196a591a5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e159d6ee7bdb522fe5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fceb6eb8fd410b8199_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dd41d40658edca08f8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_68e51759f70e748647_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd22d054e21a28994c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5d93203f0d63d9fdc5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4da638e3212aefa6a0_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30d393493bf0c8d1e1_fk` | `data_space_id`, `derived_specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ba5ca4d53f20cb4dd4_fk` | `data_space_id`, `source_specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_68dae5075ae9a6ecc5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_991eee22d637711847_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8943113fc1fb2cf713_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c9ca39a53c4a4170ca_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d896e094819d5aa770_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_89106eacb865e1965c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2dfc0d092ab2dec2c7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b5d1afe6e21f0fa0b4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_437ddcd5d112e5204e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_122f94cef18e6c683f_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_af067d41dd63fd5314_ix` | `data_space_id`, `derived_specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: derived_specimen_id |
| `p_bdca348bf62c736f26_ix` | `data_space_id`, `source_specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_specimen_id |
| `p_1aa139c2ac77d72f91_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-work_specimen_links"></a>

## `diagnostics.work_specimen_links`

Physical mapping of work_specimen_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DWSL`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `performed_work_id` | `uuid` | R | `clinical.performed_works`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `specimen_id` | `uuid` | R | `diagnostics.specimens`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `material_role_code` | `text` | R | Collected_from/used/derived_output/reported_other source role. No additional requiredness condition; preserve actual source meaning. |
| `role_scope_note` | `text` | R | Actual material/work relationship and uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.work_specimen_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `material_role_code_version_id` | `uuid` | R | Pinned code family work_material_role; code and version either both present or both null. |

### Constraints and transactional guards

- `p_b8c65de53eb82e9d4a_ck` — primary key: id
- `p_a8a500b073e9f27828_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_684ca698853df6c093_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5171a986596a17e9d6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_93e002dde30bb9e14d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_956b3b36055c0d31f6_ck` — guard: CODE: material_role_code belongs to work_material_role at material_role_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d7fa3a5e2abcae25d7_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_8527540f6d1f1abf04_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_b07b24a9ff02707fa7_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_c83dec236bbdbcf43f_ck` — check: reference_kind_key = 'diagnostics.work_specimen_links'
- `p_f9f1e9f46ddddb50cf_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_155c9244a93f9704f4_ck` — guard: Code material_role_code and material_role_code_version_id either both null or same published family work_material_role; no caller-controlled family.
- `p_8b9cb0bb815b4d76e2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0b844dae266dd907d8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ef7371553c5b21955c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d85bf0a3fc5b9449c6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc685d1f441000cb04_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b25f70d26f35e9c0d6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b4013f07d39cdc521_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f48b3bd8ce5d872956_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9171c6fe8a05765f9_ck` — check: material_role_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97bc3fdc4d9e1fe042_ck` — check: role_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a042060bd86c43609_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4d1e3d851730e7fb5f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5735f20128d50be245_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2dd3e2f1085b797fa1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e85e7e33f9640c8368_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ab0bffb41e9de3341b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7dfc22a96b9fd857c4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_44b76cb8cb0ddf7915_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d185363125a2a79125_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_edd424384b05ac513f_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8856177815627cbfae_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8db8b02b232a7b421b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2aad8af775da9fc511_fk` | `material_role_code_version_id`, `material_role_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3525ba95182488da92_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e7aaaac7d7b652a318_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1aac745fafa03457bd_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a24a1cfd2929bc679b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_271b350b183bbaf9c3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_662ef57a276c33629b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f216b89774ab49d576_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_621d2476ff978c0e8c_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_c79cb2359afdad38df_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_df7b322ade7c4d5ed5_ix` | `data_space_id`, `specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_533c5815ecaa683d1a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="catalogue-product_definitions"></a>

## `catalogue.product_definitions`

Physical mapping of product_definition; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `CPD`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `product_name` | `text` | R | Source product/model description. No additional requiredness condition; preserve actual source meaning. |
| `manufacturer_name` | `text` | O | Source manufacturer, not inferred. No additional requiredness condition; preserve actual source meaning. |
| `model_reference` | `text` | O | Actual source model reference. No additional requiredness condition; preserve actual source meaning. |
| `product_code` | `text` | O | Original product code. No additional requiredness condition; preserve actual source meaning. |
| `product_code_system` | `text` | C | System of product_code. Required when the corresponding source reference/code is supplied; otherwise null. |
| `product_kind_code` | `text` | O | Source/type classification if reviewed. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals catalogue.product_definitions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `product_kind_code_version_id` | `uuid` | O | Pinned code family product_kind; code and version either both present or both null. |
| `product_code_version_id` | `uuid` | O | Pinned code family catalogue_product_definitions_product_code; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a3dbc3b893d9d54553_ck` — primary key: id
- `p_74e2cd673951e941bb_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d692edb27f0297067a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8d6b11d76895784c1a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2a46ab4412060b9150_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a43a2de20fe7bf8358_ck` — guard: CODE: product_kind_code belongs to product_kind at product_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_29b98bd0b396984ebd_ck` — guard: CODE: product_code belongs to catalogue_product_definitions_product_code at product_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9d32f992a159fd15d6_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_baf738dd13c1a94dc5_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_051c90a977adc4bf8b_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_040cf5b22091651442_ck` — check: reference_kind_key = 'catalogue.product_definitions'
- `p_f9585723d460597a3d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8f1fbaa71496aba487_ck` — guard: Code product_kind_code and product_kind_code_version_id either both null or same published family product_kind; no caller-controlled family.
- `p_0f0c65caa4996c763b_ck` — guard: Code product_code and product_code_version_id either both null or same published family catalogue_product_definitions_product_code; no caller-controlled family.
- `p_619a6f9182bc7cf50d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_38b1816062e05d24cb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f6a7b0a4bf9c0b3245_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86069c6718381b92c9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c2cd73f75f75fdb1c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37acc3f179c1278a96_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2cff3df57386a4d3f_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d0c66cc63da0395a5_ck` — check: product_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c6947aa20cb4db36c_ck` — check: manufacturer_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bea6e3e5230bb14ba_ck` — check: model_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c240b58e4ab505d7ef_ck` — check: product_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d902da7a468023ba32_ck` — check: product_code_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8c660378253ad2716_ck` — check: product_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d55d81221138ba3b09_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_25ae055bf64d9b6f0e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_143ab607909ab30b57_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5006c2b3b825276ab_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_967a89483212ed2134_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d7d75e4df505618ede_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1695542a235a443649_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f8936cf433c63f04a6_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c702fb84fa3bd5f030_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0463753070486dafd3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_59b336a43623b57f47_fk` | `product_kind_code_version_id`, `product_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3affb0ac3f3ec14c12_fk` | `product_code_version_id`, `product_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c3c53efbec82b82818_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_594f40341b9a1a1a12_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_eda5e8a09ebee672ff_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8bbaa9b4f6e0abef35_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_13634250c73ddd7ad6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cb728e067ff961e5f8_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_19a8ac3ec3033ba44c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_36f58419d4df3c3ee4_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_f1a6b1ddccd34b30af_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-device_units"></a>

## `supply.device_units`

Physical mapping of device_unit; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `SDU`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `product_definition_id` | `uuid` | O | `catalogue.product_definitions`; Known model/type association. No additional requiredness condition; preserve actual source meaning. |
| `unit_description` | `text` | R | Actual description/evidence identifying a particular physical unit. No additional requiredness condition; preserve actual source meaning. |
| `serial_number` | `text` | O | Manufacturer/source serial, if known. No additional requiredness condition; preserve actual source meaning. |
| `batch_reference` | `text` | O | Relevant source batch/lot where applicable. No additional requiredness condition; preserve actual source meaning. |
| `external_unit_reference` | `text` | O | Original asset/unit reference. No additional requiredness condition; preserve actual source meaning. |
| `external_unit_issuer` | `text` | C | Issuer of external_unit_reference. Required when the corresponding source reference/code is supplied; otherwise null. |
| `identity_uncertainty_note` | `text` | O | Limits of physical-unit identification. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.device_units; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_4bae3f6fcabdfc80e6_ck` — primary key: id
- `p_a939fba12454dfb870_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9ee124e676bc8252e4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8d5b4430a86f8dd53f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_53118ebb6d12c068d0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7c526233524abc21d3_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_0e8c72a0db5c341467_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_c29732fb74d0ffe081_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_0ff27454511f1b9c8d_ck` — check: reference_kind_key = 'supply.device_units'
- `p_4b92820e641a1ada90_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_60203088c2db3b4367_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_998e85545e2408ddb9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3836b02cc02494d221_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbb5c2371d0c495ca8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f698c003b3db4ff754_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df364ca723235b439a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b6fb7ffb7cb3b7b55_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a1d8bd38e0ef07aa5_ck` — check: unit_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca4b0ded26a84cf326_ck` — check: serial_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5a5c67c2d4a1d1804_ck` — check: batch_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5005bee14396231ee8_ck` — check: external_unit_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17cef24479a3f811fd_ck` — check: external_unit_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_46ed443a66896452a2_ck` — check: identity_uncertainty_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13ed3244e55093d901_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_046099068c28f8032b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1e409552f0704da5a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c24a2e6f95aa4eed1d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f85f3c5c2a4e4a5025_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_876571bc9adc120ae9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_641fc56f4f135bb588_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_51324c7f11048df486_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a50f689b00412533d0_fk` | `data_space_id`, `product_definition_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c3042fd8b07a5f8df_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d6b0ea91331342c70b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d9ebb2418116523dec_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_20c8c28bb0c24ca533_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bc0cc779c7a2c913b2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_907c48841bda30f5d0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7d1b770ff22ff62c2c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ae38d85742ae2fd57f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b6340a921c86becd2f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d77c7b6313ab731749_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_d26f520b8ef1b36321_ix` | `data_space_id`, `product_definition_id`, `id` | false | product_definition_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_definition_id |
| `p_1a6a4fe4b12a72783a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-device_uses"></a>

## `supply.device_uses`

Physical mapping of device_use; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `SDU1`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Actual identified physical unit; can remain unknown. No additional requiredness condition; preserve actual source meaning. |
| `product_definition_id` | `uuid` | O | `catalogue.product_definitions`; Known model/product without requiring a unit. No additional requiredness condition; preserve actual source meaning. |
| `performed_work_id` | `uuid` | O | `clinical.performed_works`; Associated actual work where known. No additional requiredness condition; preserve actual source meaning. |
| `product_description` | `text` | C | Source-described product/use when no unit/catalogue known. Require known unit, product definition or meaningful source description. |
| `use_basis_code` | `text` | R | Observed/documented/reported/unknown source basis. No additional requiredness condition; preserve actual source meaning. |
| `use_description` | `text` | R | Actual source statement and limitations. No additional requiredness condition; preserve actual source meaning. |
| `patient_site_description` | `text` | O | Relevant side/site/source context; not facility location. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.device_uses; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `use_basis_code_version_id` | `uuid` | R | Pinned code family device_use_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_bea5b7068ad85aeb1c_ck` — primary key: id
- `p_793c2a27baad22ae2d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f75f547954ae61db48_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1ee02fd43e2b25e50e_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_593a7b6ac7fd9c3375_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f5da0654a720dd6b38_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_76c4ed6bcf8756d596_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_17f9d8081aabe720fe_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6ee666f3a2164631f7_ck` — guard: CODE: use_basis_code belongs to device_use_basis at use_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b8447f6fe2fd34bf4b_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_1d32b8bef024f622f0_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_35e1688c833e367baa_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_68f410e0d57ffa559e_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_c5b16a940f7af8a9df_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_6b00d7e424f6495251_ck` — check: reference_kind_key = 'supply.device_uses'
- `p_b688b893439de0c59d_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_09fd58dec41ae20faa_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_563af22d29deb6e511_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_ed1a019a892cc99706_ck` — guard: Code use_basis_code and use_basis_code_version_id either both null or same published family device_use_basis; no caller-controlled family.
- `p_3240bb3be6bd05bb64_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5a4b6a137c867cf940_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a23cd142e1a691235e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6cadbd9d482cbbed90_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b92ad0576de091c0ae_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3836307c70d01c8ecb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e66bdd263f64b1b29_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b28d8a4bc6d9147d4_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f39f0cba86444a455_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2554926f63de3e165f_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_205805c00b6a94aaf3_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_444086eb23dafd664a_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_934cf0d6ddea7101f9_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d881dfb158590d9b6_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7534cf1144a1a9eeb1_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e8130cd29d81660b67_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25253486650ee39f02_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_169221e23f0ef1c895_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_31f6f4f414755a6e98_ck` — check: product_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c9b63e42cc32241ea_ck` — check: use_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2b85f9c5f79ced7d3_ck` — check: use_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a417aea110579510f3_ck` — check: patient_site_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a512d742f10f83fd7c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82d34bee661c8710ea_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c698a1324c1d9cf35c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_208c579a589dee5d00_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e870a8e309319cbe74_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19f8a87dc7ae546a63_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1a54ab29390fadd5b9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c8e18b1d0c9bd70fb1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_16dd553bda76db42e1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a8ff62027180738f62_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c89b3d7c21f5c1c6fd_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d5540f08d917b1a302_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0dfa60188c24cbe6e5_fk` | `data_space_id`, `product_definition_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a67f7c7f0526aaf66_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_963a3e4e24d04e8a91_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dc4bac3a47a56152ab_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ded28cb5f87808839a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b97f7a7d64fb451d3b_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2d5e7af01bc119ccb0_fk` | `use_basis_code_version_id`, `use_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_626d3c41ce37172905_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a1b340c4123b8e1ef9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_12759b2bfad16cdf50_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a4adbaf70fe5f0fafd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c86a102415054c1b43_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4bc5ea32f0108e9626_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_276a9ea9e9893d3abb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b6d19b0b75a29714f2_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_5b3d979e72d48ba9fd_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_afa95e85110eeb81cb_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_855a82c8a49667bc7a_ix` | `data_space_id`, `product_definition_id`, `id` | false | product_definition_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_definition_id |
| `p_562efd9ae3ce95363e_ix` | `data_space_id`, `performed_work_id`, `id` | false | performed_work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_d6c0bbb0ffcb0f44c1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_9f189d5c27ecd01ce7_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-device_custodies"></a>

## `supply.device_custodies`

Physical mapping of device_custody; canonical business meaning remains in docs/domains/clinical-care/dictionary/specimens-and-devices.md

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `SDC`. **Typed context owner:** yes.

**Canonical input:** [specimens-and-devices.md](../../../../domains/clinical-care/dictionary/specimens-and-devices.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `device_unit_id` | `uuid` | R | `supply.device_units`; Known physical unit concerned. No additional requiredness condition; preserve actual source meaning. |
| `sending_custodian` | `text` | O | Source of movement. No additional requiredness condition; preserve actual source meaning. |
| `receiving_custodian` | `text` | O | Intended/actual receiver. No additional requiredness condition; preserve actual source meaning. |
| `custody_event_code` | `text` | R | Source movement/loan/receipt/return purpose. No additional requiredness condition; preserve actual source meaning. |
| `acceptance_evidence` | `text` | C | Evidence for asserted actual receipt. Required when claiming actual receipt/acceptance; absent evidence cannot be promoted from dispatch. |
| `limitation_note` | `text` | O | Unknown source or discrepancy. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.device_custodies; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `custody_event_code_version_id` | `uuid` | R | Pinned code family custody_event; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c1b649c1331f91464c_ck` — primary key: id
- `p_84fc946cc92362b97b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_76d2d8b2ba150b892c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b3efa7fc28d976a42d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ded315efeeaefbc0f0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_472e90aad2c4b2a543_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_10616868c38cde34d0_ck` — guard: CODE: custody_event_code belongs to custody_event at custody_event_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5729170fa8157c4759_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_3abff1516a5ed7cb5d_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3cc0cf62ff640052c8_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_8afaadfbc20a36b06e_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_823f841e0fb170e136_ck` — check: reference_kind_key = 'supply.device_custodies'
- `p_0f27e982d2a6c51cea_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fc757feac8e9eb78f2_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_4c0130b84da63eae3e_ck` — guard: Code custody_event_code and custody_event_code_version_id either both null or same published family custody_event; no caller-controlled family.
- `p_7a7898f85ab23befdf_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b59510953386ab7ad8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c95f53270f1629208f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2dae3206e52aa00021_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ffe917b5b3058a82a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_048ca3f019efd31d3e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5bfb6815ff51c5bb5_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_faaf3c7a3de0845af4_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b68b9b1130f59061b3_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_049f5b737cfab6e6a4_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2778f7496458401625_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bfed37b1b750e64808_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b2fdc641550ce8c4fa_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8a32d4635037253aa_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d615adb3159be64c5a_ck` — check: sending_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7302e2ec8028fd4804_ck` — check: receiving_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87052018e4b8d53670_ck` — check: custody_event_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f4c86af85e91c1ef2_ck` — check: acceptance_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1972a2f7cc3ebc8b3f_ck` — check: limitation_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f54eb7b2e435bb730c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5aafc86ccf7093f7ae_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_67de63510a28f0c124_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_86d14f4a64768f8eab_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_61b62b2825c956d23a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dabfc759705be832f6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6d7c5c0bd4ba3c1f70_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_de3097465f172eab85_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_48c3004831960b500e_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18b49c01171c0bad64_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ddbddc9baed8efbf70_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_85651577dc00d61ad6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e01f1305d2b4897fa0_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_4614cb52430740b8d0_fk` | `custody_event_code_version_id`, `custody_event_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3ecaa0e13ee3c546a2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_41bb2573eeca03c69a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6a836f6352228befa7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0189d7560467e5a967_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_97c2bf3b01deccbc4e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c611b63d11fce6b4c1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_85e3ab713d89f81dd9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9681da8c5bfce698be_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_ad4fe89cc8fecb26e2_ix` | `data_space_id`, `device_unit_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_b96fe5004a4f33bb3c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-lab_accessions"></a>

## `diagnostics.lab_accessions`

One laboratory issuer-local receipt/accession context

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DLA`. **Typed context owner:** yes.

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
| `accession_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `received_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_source` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `order_version_id` | `uuid` | O | `clinical.order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.lab_accessions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d982395e59dc525771_ck` — primary key: id
- `p_be4f621b1f55bee777_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0c1cea62d10383a52e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5cb316ad47cf598783_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_32ce40bc67b1752761_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_36e790578c58df2aae_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d519ab13d1da30fa01_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6fb8d8977eba712dce_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_6ad9b885fd690a7b16_ck` — check: reference_kind_key = 'diagnostics.lab_accessions'
- `p_9291064c7ac6b78042_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8266129f9173f7f7f4_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_f06e59757ac44d7127_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9eb69e587dff4530b4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f4da96848afec74fc8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_359410952918c7e7ca_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca1714e2d12ed79b84_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eeb8bbca320ac2218f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_093b0fc7590c388ede_ck` — check: accession_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b21f345264285e296_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fc848b8c368a8584ff_ck` — check: issuer_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e962cb9983c466f6d_ck` — check: request_source is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79d9fb3e78645e9767_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b140edbbf2da7a939b_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8d584dc25e1106752_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d7101969345c4233d_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f34d51006abf1a5fb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a854c54fc8de3cb1e5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e062463e7b29d44c35_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf76e14679e3ec2d56_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eef73c81e9d79d09a5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa2dc9f2aee64d5168_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1837993672cffc5c33_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cec7e79b17d49f835b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58b49c204dee840f10_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3ae04e9b4cc3fd732a_fk` | `data_space_id`, `order_version_id` | [clinical.order_versions](03-clinical.md#clinical-order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_61aa20118f6d64d998_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aedc0a402dbbdb9bfb_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9f0e5116f30c8d8fb3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a94c201a42482213c8_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_790c2820edae537f32_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5679bbaae19fc2f4eb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f89b67a11e7641aaed_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7fb982afe1a2222dd6_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_64bee3fad92c6a3c8b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_625a8f1e6962643dee_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b79e26deda2a48eae1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9376166d71f95fee1c_ix` | `data_space_id`, `order_version_id`, `id` | false | order_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_version_id |
| `p_f002bc3135049d5d2d_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_3cd275f80d5254eedc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_353d2c3d78a5a5ae76_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-specimen_containers"></a>

## `diagnostics.specimen_containers`

One source-described physical container

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DSC1`. **Typed context owner:** yes.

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
| `container_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `container_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `label_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `received_condition` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `specimen_id` | `uuid` | R | `diagnostics.specimens`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.specimen_containers; immutable. |
| `container_kind_version_id` | `uuid` | R | Pinned code family diagnostics_specimen_containers_container_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_e3268fb498eb3c6130_ck` — primary key: id
- `p_c60c7c2efbf0b4ee71_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d5f98df003134d819d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cbbd545d86b417f47b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8b0152cf1fe2356d7a_ck` — guard: CODE: container_kind belongs to diagnostics_specimen_containers_container_kind at container_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b009fcac10e845bd8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c28436dbe5813deba2_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_89fec520766cd3c4f9_ck` — check: reference_kind_key = 'diagnostics.specimen_containers'
- `p_af51186e45dfc81a1b_ck` — guard: Code container_kind and container_kind_version_id either both null or same published family diagnostics_specimen_containers_container_kind; no caller-controlled family.
- `p_dba18892464b97f500_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2ecd565ae7395bba25_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_193ff026508d2930a3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_51b2b6d69c90f9af4b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f4669143f544db20d7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c96038193b0d25a7bb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ce1070523ba01c629_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c16e1d3c6ed19152f6_ck` — check: container_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59922c64b0f99c2d8a_ck` — check: container_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_974ae5c8c26ebb341d_ck` — check: label_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b5fdcd3ab15ca54a3_ck` — check: received_condition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e46b7007fc403929f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_05b43eee3f6e8fd676_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d6f337e459f5281e6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5b3972b0d6199dd673_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ac92b18866eb32c8f7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a4b5dd7de06d0d755_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4346f7b060be9fb748_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c5f1b0000598393ac_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6434b4e80ba7210a74_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8d01f18154773a4d6_fk` | `container_kind_version_id`, `container_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b298da88d27429d155_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bd8f84356b9187588d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d52e0eb29abc9b9d3f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9a19ded576480ace7f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2030ede9d1a251adb3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7eee6f890494b27c4f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c655a4afcab241c781_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3c9b12ebe9d0be770b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_62ed3ad294c7bbdd7f_ix` | `data_space_id`, `specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_36659d49bcf1230275_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-lab_test_items"></a>

## `diagnostics.lab_test_items`

One requested test/material portion tracked by the accepting laboratory

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DLTI`. **Typed context owner:** yes.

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
| `test_source_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `test_description` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_reporting_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outsourced_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accession_id` | `uuid` | R | `diagnostics.lab_accessions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `specimen_id` | `uuid` | O | `diagnostics.specimens`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.lab_test_items; immutable. |
| `test_source_code_version_id` | `uuid` | C | Pinned code family diagnostics_lab_test_items_test_source_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_971ab4b077822d5408_ck` — primary key: id
- `p_b12e58d1fae4e17aa3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_baf53e679f4ecd1a72_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9ac0181098b43669a9_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7007e5162df62de422_ck` — guard: CODE: test_source_code belongs to diagnostics_lab_test_items_test_source_code at test_source_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f86f32728b321294b3_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7ee9ed9a3d89a4c337_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_dfca9a9ef7365b1af5_ck` — check: reference_kind_key = 'diagnostics.lab_test_items'
- `p_c3648d047533fde05f_ck` — guard: Code test_source_code and test_source_code_version_id either both null or same published family diagnostics_lab_test_items_test_source_code; no caller-controlled family.
- `p_c3a5d2f56ad2091bb4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_940e14676dffd082dc_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7269eacaef7dfae6bd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d0c1363d1dd616b66_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30bab1e87546352dfa_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_049327663f59657c1d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc82890b5f4a272ca8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84579261b3eb1c76a6_ck` — check: test_source_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_746b4cd3b4f027f27a_ck` — check: test_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_600e37948109466e99_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c977d580aef60c8ddf_ck` — check: intended_reporting_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94331901990c04e2f6_ck` — check: outsourced_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6669ca62b92fe06f48_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b5ab75ba301efef71_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ee0252d3ab777a1b1d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e745287a130234ea74_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2331938e2f4e819980_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ad316b6d867cbf865_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e2f8a4e3e8d5092bec_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a6edf7c90ddcc9c23_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dd5b7920c86abfd2a8_fk` | `data_space_id`, `accession_id` | [diagnostics.lab_accessions](05-diagnostics.md#diagnostics-lab_accessions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9b19a4d99acb61a4bf_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_feb527c373ab3e831e_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a423f3b18505ef2e09_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a973bbff5f0337634_fk` | `test_source_code_version_id`, `test_source_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_bd55336fcc101e3d9a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_82d2cc6a9f0468b89e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7fee421ebca116fbde_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_978d54d6106d569327_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c4862d31af715b6678_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_88727efeb780318d73_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2945da3e8d71d12605_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_cf986a54968642a144_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_90b6878385fbb3839c_ix` | `data_space_id`, `accession_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: accession_id |
| `p_1a941ad65b2bfdfea8_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_74601a77c1f57a06bb_ix` | `data_space_id`, `specimen_id`, `id` | false | specimen_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_d4c5770ce0bbac6ba4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-material_acceptance_events"></a>

## `diagnostics.material_acceptance_events`

One acceptance, rejection or recollection request

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DMAE`. **Typed context owner:** yes.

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
| `decision_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decided_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `affected_material_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `test_item_id` | `uuid` | R | `diagnostics.lab_test_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `specimen_id` | `uuid` | O | `diagnostics.specimens`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.material_acceptance_events; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family diagnostics_material_acceptance_events_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_fee4d03d979912a8e3_ck` — primary key: id
- `p_c52ae4c01f938f629b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_db0acf665c6daff2f8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_616fc8c35cea344897_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3f1336090d3e25f488_ck` — guard: CODE: decision_kind belongs to diagnostics_material_acceptance_events_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6cc5a4dce7a28c1ca0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_157a5eae8711a61f62_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_93a26dc828fcd876c6_ck` — check: reference_kind_key = 'diagnostics.material_acceptance_events'
- `p_6e7f633e82b343d9d1_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family diagnostics_material_acceptance_events_decision_kind; no caller-controlled family.
- `p_bca3e1c4a15db25a77_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1c130a16bc10c2fb99_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_84e10c7093baaed30f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_54cc97e11f02e11169_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7f716b053528225b4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df2c459f604ae32eca_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19188dfa483fade3b6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f9674ba18cb304dfa_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1269b9ab480a2aea85_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c1c4e9edb1bbc38b9c_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_588e4f0c14578b3e29_ck` — check: affected_material_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61547af9d44a7eed12_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bd5300d673efdc936f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4b11d0b037345a25db_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1700539ca19771ce37_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2b3711212dcc2f2023_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f713ddda2585e65d8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f8d7533cf88c71d910_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2e158d0583e13e35d5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_47deb8ce583552ac8d_fk` | `data_space_id`, `test_item_id` | [diagnostics.lab_test_items](05-diagnostics.md#diagnostics-lab_test_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c053dd175c8de25032_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_508ecb847d7ea89787_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3f3dabee05e20c1a6b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_372a9b8fb39e40b92a_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e3f521c82aefb300fb_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_29bad36b87f789f9e4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3814e5a6aec7636281_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b3fe5fc20799e6d8b4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_481353af6f0c6981f1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_67c19220fe45ab775f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1f016905dc6d88cbd5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0c4d57cbaa9c6f45e3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b08315d738928cd2e2_ix` | `data_space_id`, `test_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: test_item_id |
| `p_c87f9101a8845404f0_ix` | `data_space_id`, `specimen_id`, `id` | false | specimen_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_4bbf772c3be6d6e74e_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_947e0a34077109f7db_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-material_loans"></a>

## `diagnostics.material_loans`

One issue/loan/return of block, slide or other retained material

**Ownership:** business. **Coverage:** C19. **Specification wave:** W4. **Registered public-ID kind:** `DML`. **Typed context owner:** yes.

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
| `issued_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `due_back_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `returned_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `condition_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `specimen_id` | `uuid` | R | `diagnostics.specimens`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.material_loans; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_33b4e682ed9eaeb9c0_ck` — primary key: id
- `p_40c714c3d631e65f39_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7be7e27742c9aff51a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4dfcdfb1c53850311a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e50cb48150dabd814a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_edbde3b1feac382964_ck` — guard: Accession issuer/reference, container and specimen identity are scoped. Derived material lineage has no self/cycle; rejection/recollection targets exact item/material portion, not all request siblings. Material loan return is evidenced.
- `p_eac0113cac7cf1f3c5_ck` — check: reference_kind_key = 'diagnostics.material_loans'
- `p_b73d27cd43695707f1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_db36f4d7f9a21ce52e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e770a75e0303169800_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2bc351200c0fbe1e14_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f3e1fb256f9250ca64_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c322a5c8d2782d0499_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c4cc03d6c8b8d1fa1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88e1e18a5fc900380f_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9da0271a69e3d20741_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf626485f94e45733e_ck` — check: due_back_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5cca0be14e4b987719_ck` — check: returned_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bbe65d38c8a0339101_ck` — check: condition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fd33ad1d8d847370e2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53b5db41dfd74aed29_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3a8f47e8eae8f188be_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e9ebff56e357cf5c19_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_860e8d3c311512a27b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9fb0de1c90f2a6bda5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2dce67bd8473793561_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ae39ab83d4b2221f7d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3db8e9f73e5fa3e3bd_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df9c6a6fde70615645_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a3bc053814099c9f1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed86eba122ef4f47ef_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e179fa158886f7a508_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_22ea0a853795a3eeee_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e5a681fa1b6df29f6a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_545e4c6ed7a300baa5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2a9fc661a0121edd11_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_958f1dfdfacde71550_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6797cfc8ae8cbe38dc_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_858e947ffbf8ac9a71_ix` | `data_space_id`, `specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_c611bfd6025f939610_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e7350af0d937252a80_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-analysis_runs"></a>

## `diagnostics.analysis_runs`

One source-attributed instrument/manual processing run

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DAR`. **Typed context owner:** yes.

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
| `run_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `method_version_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `processing_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.analysis_runs; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_68b2a478d24294f474_ck` — primary key: id
- `p_1886021f4e3b98af4c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_aaece4b02e11833348_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1ffc950faae6998147_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_35d762c75527536e49_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bad4c559316018bb06_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_7a4f1eec7df092bd76_ck` — check: reference_kind_key = 'diagnostics.analysis_runs'
- `p_b3294376972dad9b29_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_44a931701adf466c17_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d4d4ba2495ed71c83e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d2eed240dce6576320_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b6c07b47939dfb8ff_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_46c15adf2811596ec7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0670c90fa20f6cde5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de91e881918b8cc9ff_ck` — check: run_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03ff398e0b2d35b5e0_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e80220bac53ec8e055_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_734013356df77ffd27_ck` — check: method_version_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5ee6194428ab09d7b_ck` — check: processing_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11fd5a62059f718810_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22b4ba83b2f08a7f6a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8e1f7abceafe6cc710_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf3f04d8c3c329808b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a0f440e92f67f77c2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e2793d0d148be48fb4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2b0e5266298dc14a1f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_489d6bfb0afc638d0b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_73f230250132df1789_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_939988a591fbf34d56_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3777f2196ea4e409e1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_592ba7515fc8ac2c6e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_bfabd2c98c6a87f6cf_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1b1ef55e29ea4e2a6d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_253d51f71a70948b85_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_01e91b7401947e0865_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6ba411e37885b73a72_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_13fc6f7db024707a33_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_53fdc056afe72050a4_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_260a173e4426dc6c25_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-run_test_items"></a>

## `diagnostics.run_test_items`

One accepted test processed in a run

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DRTI`. **Typed context owner:** yes.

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
| `processed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `repeat_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `diagnostics.analysis_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `test_item_id` | `uuid` | R | `diagnostics.lab_test_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.run_test_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_bf43a51ff4b0702c3d_ck` — primary key: id
- `p_1be801521452a71e55_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ec4eecd174c2ea2f43_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bab0563a60297281ca_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b1c3982f70adca23b8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ca42a5e12ace33f76c_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_b00c7838f6f94f897b_ck` — check: reference_kind_key = 'diagnostics.run_test_items'
- `p_ffc34ea15585b10fc5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e871de96ba94b6164e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e7d0f926b3886af34e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_11448804828c645e9b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d65868f8feaedb0ac_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc139a441ec5c2fbf9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d16829bbf447bdb03_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3350daebdca6d43a7e_ck` — check: processed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_273da6cc86ecaea80d_ck` — check: exception_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_214b7f2901f675cc94_ck` — check: repeat_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db6f907a4c9cae584e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_020b9e9ca94bad3016_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_71a1953435aa6c48f1_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_887ed6efd5d9bc5cc5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0ff9b87af16a13947_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_835208ebd0479e0e71_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d27d6a65cbf85278fa_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9013cdb0cd4430267e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_289167dd382150b373_fk` | `data_space_id`, `run_id` | [diagnostics.analysis_runs](05-diagnostics.md#diagnostics-analysis_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3fd8ae0f3c15fab40b_fk` | `data_space_id`, `test_item_id` | [diagnostics.lab_test_items](05-diagnostics.md#diagnostics-lab_test_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bdd915bf86c7db07d5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ecb5f4fcba2abac7c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2d67ee6fdfd86e3a21_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ef3bdd4a02adf3caf9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_364bf74aae2e6f34d5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3a50580dc34d993c1c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_35e87e881598b08470_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3a3a8e6d14a766126c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_bf9615792a7fb8ac6d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c784de4069c67a680c_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_aae0f29d75defd10c7_ix` | `data_space_id`, `test_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: test_item_id |
| `p_11d2bd5f04db093866_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-quality_control_observations"></a>

## `diagnostics.quality_control_observations`

One quality/control observation and recorded decision

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DQCO`. **Typed context owner:** yes.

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
| `observed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `control_source_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `value_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_disposition` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `diagnostics.analysis_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.quality_control_observations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f503b068ccada04a0d_ck` — primary key: id
- `p_61095c163982b04aec_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cf94fa0f14761e572e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_0391ffc8c0b044bc3d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4573a172ec4f971dc2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_800ddcf903b42a4bfa_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_06746b42ca1a1cabe5_ck` — check: reference_kind_key = 'diagnostics.quality_control_observations'
- `p_a00b8ef7c5035c02cc_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f35fea7e4f639e4fdd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b434e4073c0322fc6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5ea94e1d360365ce0e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2df69d3446c3255e0a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_737b2f799b97ad0541_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b90a3b8b60bcc4be6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9baac73e2d13160022_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a96818d0458171c485_ck` — check: control_source_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c639eb76d8bc412f1_ck` — check: value_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9586d4a70d9b2fe813_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_896a527599cce266cb_ck` — check: recorded_disposition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_778eec4e74e7fe7136_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c36aefe2763007a58_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a33d06117a64cb6816_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_695fc54c29d8ce21b4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3708b15dcd0b4e523a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e16a9b61168489cf2_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1932580f26b4b93c6e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b75b78d98ffd2c8309_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f316b2e3d654f1c449_fk` | `data_space_id`, `run_id` | [diagnostics.analysis_runs](05-diagnostics.md#diagnostics-analysis_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6034b60e9e2158c504_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_867dfd69d6ca2759f3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed1dfc84648dccdc91_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e2ed0f7d8b3b5ed825_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c61e20c70534b70220_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4e6ebcb1082c4eb832_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6101a6b25f12b602dc_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_51f602411b6ac09edb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4c3b2d357cb3a7e69e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ba7fcb7ef92f6da045_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f0aa95d3323293475b_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_ad330bbc07409c9edf_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_4ff8edda5c090523ad_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-lab_result_items"></a>

## `diagnostics.lab_result_items`

One source-attributed result for an exact test item

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DLRI`. **Typed context owner:** yes.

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
| `result_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `numeric_value` | `numeric(30,10)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_range_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `observed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `test_item_id` | `uuid` | R | `diagnostics.lab_test_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `run_id` | `uuid` | O | `diagnostics.analysis_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_result_id` | `uuid` | O | `diagnostics.lab_result_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.lab_result_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d05509d6d2e21be627_ck` — primary key: id
- `p_953adf9d70f98cf338_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a3a8e71612370335a0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_35c51aaa0d497f2bb8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8dcf6460f8ced27985_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_84af8cd7bdc1664fa0_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_f912212be63caedd50_ck` — guard: At least result_text OR numeric_value is supplied; numeric_value requires original unit or explicit source unknown-unit context. Prior result must belong to same test item; no circular revision chain.
- `p_5067d3222bd595ead7_ck` — check: reference_kind_key = 'diagnostics.lab_result_items'
- `p_e81b8ac32935277ec5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3d6a07c3b86aa16d3b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bfdcc68527711e0d50_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ca8baf999ebf0f5f97_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_af9b2baba2ae12c4e2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ef415f22eae3f35de_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc46651f2abbccfe2b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_791e54a188d2e69999_ck` — check: result_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1924c01daa7acbc77_ck` — check: numeric_value is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_5b705a388ece67fb5b_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08acd50e3c33e94b5f_ck` — check: source_range_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48ded8d30f5e344c8f_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_44d2629de30125d407_ck` — check: result_revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4541938588e3d1366f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77d641cd9e99285b40_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c451b07030a5dc4c1a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c4f2c7ad660cb1cfbd_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_139f017015781b8be2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9e7f520dc2d92a191_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d3b0d01f923467e99_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_594328a3af12d7e2d7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f55132b10e9eb41206_fk` | `data_space_id`, `test_item_id` | [diagnostics.lab_test_items](05-diagnostics.md#diagnostics-lab_test_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_781456f9fb26ad0a12_fk` | `data_space_id`, `run_id` | [diagnostics.analysis_runs](05-diagnostics.md#diagnostics-analysis_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c753e3c5f11d83413a_fk` | `data_space_id`, `previous_result_id` | [diagnostics.lab_result_items](05-diagnostics.md#diagnostics-lab_result_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c0e454dfe3f351d344_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_93172651a30f916c18_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9641a59928423284d5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_84474c91c0d79e8034_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3cb80702636faf0993_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_58670f9c678141af74_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_79153fd58f7e834859_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3c1f3cb3d15457839a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4458525b7fe2a7bdaf_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eb15d934dbe56ebf0d_ix` | `data_space_id`, `test_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: test_item_id |
| `p_472859da63724de3b6_ix` | `data_space_id`, `run_id`, `id` | false | run_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_a030b61117bf6a124c_ix` | `data_space_id`, `previous_result_id`, `id` | false | previous_result_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_result_id |
| `p_ff6787979c9f28c48b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-report_versions"></a>

## `diagnostics.report_versions`

One issued lab/imaging report revision with exact evidence

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DRV`. **Typed context owner:** yes.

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
| `report_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `report_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authored_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verified_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `released_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amendment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_report_id` | `uuid` | O | `diagnostics.report_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.report_versions; immutable. |
| `report_kind_version_id` | `uuid` | R | Pinned code family diagnostics_report_versions_report_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `author_actor_id` | `uuid` | C | `iam.actors`; Required for local report author; source author label/evidence otherwise. |
| `verifier_actor_id` | `uuid` | C | `iam.actors`; Required for local release when configured verifier action is required; exact version and competence checked. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_488412edfc43a641c3_ck` — primary key: id
- `p_1bf26d930457b1d62d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d4e94c83620ac47824_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_27b53c45c54ca6a9db_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0f6e5343347e36ebf4_ck` — guard: CODE: report_kind belongs to diagnostics_report_versions_report_kind at report_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e01df9f9a06d413296_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_756a742ad8503eeb97_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_8460e2bd52a1e179a4_ck` — check: reference_kind_key = 'diagnostics.report_versions'
- `p_7970071dffd1749a2c_ck` — guard: Code report_kind and report_kind_version_id either both null or same published family diagnostics_report_versions_report_kind; no caller-controlled family.
- `p_8cb81f0dd333fdb441_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e54e491fefd0a45e4c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_06c1de45cb6633ddc4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_704277f00fce34ea09_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_692440a6819f834b38_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d917683400cd7461f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8dc61d64f6c81837c1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aba656688fe1b0ec4c_ck` — check: report_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6401d2de8ccd5513c_ck` — check: report_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c8a6d34b98996cd9e_ck` — check: authored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d99da07134911d82be_ck` — check: verified_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e423ed707082b654d3_ck` — check: released_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dbc870f142afb30cdd_ck` — check: amendment_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86066aea8548eec8e0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d8715e1b103f47eba_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b3f06c1b9fe5cf8755_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ae015a5693e9f5bc7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fcddf75056597a39c1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8a93dd836a8f12af6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34507d6db63521e073_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2525876221c5386b98_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9da7f6a50d2089c5b7_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_803c659d339eb6143e_fk` | `data_space_id`, `previous_report_id` | [diagnostics.report_versions](05-diagnostics.md#diagnostics-report_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dbac15f402b181dcaa_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e17ecc9902ceebe7f_fk` | `author_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_248dc8ad6807ee8152_fk` | `verifier_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_411301e8f8642c2c75_fk` | `report_kind_version_id`, `report_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5576b1b65bba65e006_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bea1f03494f1010bb4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1d96d672b970787e82_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_eb76304616f4642b1d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_36c8a400fd8ddb8a2e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d853334116302d2ba0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_280636f0ac9ed78351_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_33d9a5e8053641a9fa_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_31cf9e7254744ebe7a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_9b8be4f23e3d7ed956_ix` | `data_space_id`, `previous_report_id`, `id` | false | previous_report_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_report_id |
| `p_3ee79dd9e47f104774_ix` | `data_space_id`, `author_actor_id`, `id` | false | author_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_actor_id |
| `p_d49d12b3ff88b926ab_ix` | `data_space_id`, `verifier_actor_id`, `id` | false | verifier_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: verifier_actor_id |
| `p_94443237ff0b17a6d4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-report_result_links"></a>

## `diagnostics.report_result_links`

One result included in an exact report version

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DRRL`. **Typed context owner:** yes.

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
| `inclusion_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_section_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `report_version_id` | `uuid` | R | `diagnostics.report_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `result_item_id` | `uuid` | R | `diagnostics.lab_result_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.report_result_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_d991975224cc6b6b6a_ck` — primary key: id
- `p_260cff83947e663465_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2822b607b71548e2bb_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5e0bf3fd80e57a8956_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_32452c7cb14fd4ac7f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0816e51f30c1f3818d_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_444cc3400d01f92422_ck` — check: reference_kind_key = 'diagnostics.report_result_links'
- `p_814c9dee5a2d1af032_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ce944f8161e0c4a15f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_428ecf3bfa0ed495b3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_697dc425d8cca3964a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3258b48e1ee3c0059e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_921a3740c2a8162261_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_34ce512f813fecce99_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5cb7f70be9cee9f91e_ck` — check: inclusion_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e25009e6383a69390b_ck` — check: source_section_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53a40928e9ca57ab1b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6622e7b366d5135523_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1e691781aead70c39_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_91d671db4c2ca4f917_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9bbf7f8eebfebbdf1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1b29112ab9ae574f5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb2a444ae9818e03e4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_51419b428696389e71_fk` | `data_space_id`, `report_version_id` | [diagnostics.report_versions](05-diagnostics.md#diagnostics-report_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d68328e98b7a980601_fk` | `data_space_id`, `result_item_id` | [diagnostics.lab_result_items](05-diagnostics.md#diagnostics-lab_result_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_59b5d403d9207fcf92_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_30451646b21a039a96_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f86dfb32a2381ed114_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_18c5c14b63e8c8e49f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1f317fdb22f2c4069f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0a64502cb4a9b5bcf9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_719a50c91d57db3eaa_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e8545a939ad441fadf_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1ddd1b89eae4287181_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_93dd6fef59663e4350_ix` | `data_space_id`, `result_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: result_item_id |
| `p_243b40f11cdd46ed88_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_88796d9b5e76d92055_ix` | `data_space_id`, `report_version_id`, `result_item_id` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-result_notifications"></a>

## `diagnostics.result_notifications`

One attempted/delivered/acknowledged result communication

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DRN`. **Typed context owner:** yes.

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
| `notification_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `attempted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acknowledged_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `report_version_id` | `uuid` | R | `diagnostics.report_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `review_id` | `uuid` | O | `clinical.clinical_reviews`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.result_notifications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_06fa8ee7082eb84107_ck` — primary key: id
- `p_33a706d73609375e87_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b44cbef7f27d591c75_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_544540ceddf05a5cad_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b56155ebf278da933d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7e74300d5c120302d3_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_a42bca75004b771b6c_ck` — check: reference_kind_key = 'diagnostics.result_notifications'
- `p_2cd083a6e777af06cd_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8f28c24deb23497446_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2592e9d5a95db0cc5a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4157fc9414b5e84d7b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dac1ea25884355c9ec_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_efad8bda11fb5e2f47_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35fbf10b7d4024b902_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c739205d1eaf59a25_ck` — check: notification_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e78d9ef327f55a1799_ck` — check: attempted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0c5e807988c8cb9f28_ck` — check: delivered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4c609cb76d31530bb1_ck` — check: acknowledged_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3435f7ea646b927641_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3df6a38478e4bb6af1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a093e5f547b0c1ade_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9782b85d46d1273065_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d8c29a35c67cbcc5f5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_083debf51ee161ff4f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_460719adfc6c5ab9ee_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4dc8dda7a944b50364_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_22db5ddbb9080dc175_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_43a64bdb481bed9d68_fk` | `data_space_id`, `report_version_id` | [diagnostics.report_versions](05-diagnostics.md#diagnostics-report_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8d48c5461ef5fc2b21_fk` | `data_space_id`, `review_id` | [clinical.clinical_reviews](03-clinical.md#clinical-clinical_reviews) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a1f18bf0941dd15f98_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_70bd10cc8f085416e7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c0a7a85de55d77ea1c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2caab890b7b4a5f717_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_93a2a4f4ffd94f4087_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d8215f3a9c816a7e3f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c335380521f1972dfc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_09d47975b8d6779e8f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8654f302ab9101129d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_00b4a38833c9429330_ix` | `data_space_id`, `report_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: report_version_id |
| `p_edf15e5236df7b9234_ix` | `data_space_id`, `review_id`, `id` | false | review_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: review_id |
| `p_60d948f4e245c29371_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-imaging_studies"></a>

## `diagnostics.imaging_studies`

One source-scoped imaging/functional study

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `DIS`. **Typed context owner:** yes.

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
| `source_study_uid` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accession_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `modality_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acquired_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acquisition_site_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.imaging_studies; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_0f13247351132a4ed8_ck` — primary key: id
- `p_aba31162fd5b29f0ca_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_28773784ec1abd3545_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bde08e91ad2f884ef5_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_a0eed81477e776b171_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3e0a09deaa39173630_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7410ee0816de2b9355_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_dfffcc1e00dbb8a6a6_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_04927ca3b658d069b4_ck` — check: reference_kind_key = 'diagnostics.imaging_studies'
- `p_06a01444325adec9b0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_dc5b5bf118be231bd7_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_eec1a06bd9cd7cdb80_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4a29a5f14ca360e7a2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_26ce2b3c646682cd23_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a6015ae9cce8ee774_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e4f7679212c2f32da7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63cf507a9a761bd9d4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_769e4d11e3cd745eff_ck` — check: source_study_uid is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ada1b9b7c226ba119_ck` — check: accession_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_76427cb0bfc9c688be_ck` — check: modality_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c43066651314a6a465_ck` — check: acquired_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_00e21994d0f204c7f5_ck` — check: acquisition_site_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ad48fd79e5bf68bdd_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_988b4a7d4adbdbb19e_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbbd2b34caa1afee32_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aac84cf344dfa9f7db_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bc738824240c07d08_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_31658b205c8ff3df73_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_58071b9c1c48d30eb9_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d91c23de5e8c17409a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_80663472df732c202d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_75adbe79e21951fcb9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_58e92fd30642105a5b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_10ee0f961ad5e3d716_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2334766efe40baa28f_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f691109feaeeddddbf_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa501015e73455b888_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6807b5debc8693dc7c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c5f169a07b98bfee4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_929363bb159d6544f9_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4148cf71650406fba5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f7fc4c32585cfa30fb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_494a5667f8edbcb238_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f705b8f9b82e232e2c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b746acdcd5f80ff69d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b1f41fb16ed2c01091_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_927a384e63a7006591_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8005e95e72f5686fdb_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_686af032ab9e835854_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_3faab6992bc221da62_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_d263b6136987119e7e_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-study_objects"></a>

## `diagnostics.study_objects`

One archive series/object descriptor or external locator

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `DSO`. **Typed context owner:** yes.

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
| `object_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_series_uid` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_object_uid` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `media_type` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `archive_locator` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_integrity_hash` | `bytea` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `study_id` | `uuid` | R | `diagnostics.imaging_studies`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.study_objects; immutable. |
| `object_kind_version_id` | `uuid` | R | Pinned code family diagnostics_study_objects_object_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_89b45cafb6bca0de4d_ck` — primary key: id
- `p_6902f585872095aa14_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_484d21332c01ae7501_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_28d1c735cef48a412f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_228b4805421850ffac_ck` — guard: CODE: object_kind belongs to diagnostics_study_objects_object_kind at object_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d89f17f20e3d950e08_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b56881e4309972175_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_e74103971df8a7985c_ck` — guard: At least archive_locator or evidence_version_id plus original study/object context; source IDs unique only under the original archive/issuer, no automatic global uniqueness.
- `p_9885adb194fe59f519_ck` — check: reference_kind_key = 'diagnostics.study_objects'
- `p_f28a0d7fd2ffa848ad_ck` — guard: Code object_kind and object_kind_version_id either both null or same published family diagnostics_study_objects_object_kind; no caller-controlled family.
- `p_acc2c4fc1403ebb2a9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9f5bda5d8d3321199d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3714661168dbadd7d6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f1aba32c3fccef0838_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_806b4536d336ca7c5e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b0086e263305296e2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c321d41a0b7b0d9307_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_879e5192e46070a168_ck` — check: object_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e679d1e1cd2c1fdae_ck` — check: source_series_uid is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_758bb7c69c0fb52f46_ck` — check: source_object_uid is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f33eb9d0ac4ce69d1_ck` — check: media_type is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92644894ece5c0f345_ck` — check: archive_locator is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2397c3d450210433d2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c4daecfeba06ffb7b6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8d31c9b3d3b83144d4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea6b6574b6adcdff34_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d2490294a4157390e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0513f8c3efb77af0da_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_339afcb04f763926b5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_271dd58b68cd3cbf2c_fk` | `data_space_id`, `study_id` | [diagnostics.imaging_studies](05-diagnostics.md#diagnostics-imaging_studies) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f465a1f5e3d4f0979_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9d5ccfe2e742902b95_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a9085f7a1caeb3c61_fk` | `object_kind_version_id`, `object_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f7670f6d104aa30a34_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c90b36d093e390525c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3ab4940cf8c3b97497_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_74910febf289cdbb47_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_53c7a05af6a4d9cc87_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dd9ea67b7aef89597a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6858d4fda1338490ac_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0ad8458e61cabd7ca0_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4c06b36dd0f5e498e1_ix` | `data_space_id`, `study_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: study_id |
| `p_de7a40f801ec648561_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_397ef1538185a940f2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-study_report_links"></a>

## `diagnostics.study_report_links`

One report version describing an exact study

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `DSRL`. **Typed context owner:** yes.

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
| `reporting_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reading_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `study_id` | `uuid` | R | `diagnostics.imaging_studies`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `report_version_id` | `uuid` | R | `diagnostics.report_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.study_report_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_527c44ddcda3b83280_ck` — primary key: id
- `p_549594845ef58db0a4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8b067645dbf0b204a1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7be2a697b3af8c576f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d7bcffe9144b14bb3e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0f682bfb4dd56ad15e_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_e23718c8814b4282c4_ck` — check: reference_kind_key = 'diagnostics.study_report_links'
- `p_e7f139ffda68c27c31_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fb5905c9833eff3053_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_45d1b7ae97c144b605_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7fad9a7acdfc553029_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bda379f5bc15509d5d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e3493434eed073e3e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f6f471ce519c53b5b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca6f9adc6353875fe2_ck` — check: reporting_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4696f170fce4090f12_ck` — check: reading_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d9b781597f9b33ea0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1f569497d19fc042db_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_58655cd649af0ab248_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_75cfdbd645cd19d9c8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fbcd56f3c6a1bfac0f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_816d28ddd966088f3b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_96e20f0065225db23d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fc8c2725672733ff3a_fk` | `data_space_id`, `study_id` | [diagnostics.imaging_studies](05-diagnostics.md#diagnostics-imaging_studies) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7bc6d3fb65c4bf66cc_fk` | `data_space_id`, `report_version_id` | [diagnostics.report_versions](05-diagnostics.md#diagnostics-report_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1991b0d34084d77515_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d30e20b97e5879975b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3b6092380b2e60da98_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2bcb468021ce8e610a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_15dc7542ac89bc5f36_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_be0f5fc438ee8c4973_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5d63aa6aa4a7c4db12_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6203413f1def0c8913_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f11d14b73c1ba6a819_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_87f1311891776f905c_ix` | `data_space_id`, `report_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: report_version_id |
| `p_69dec1b575de99c04a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_2813a8dd51a3ebcace_ix` | `data_space_id`, `study_id`, `report_version_id` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-functional_recordings"></a>

## `diagnostics.functional_recordings`

One waveform/functional recording artifact with measurement context

**Ownership:** business. **Coverage:** C21. **Specification wave:** W4. **Registered public-ID kind:** `DFR`. **Typed context owner:** yes.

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
| `recording_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sample_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_method` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `channel_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `study_id` | `uuid` | R | `diagnostics.imaging_studies`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.functional_recordings; immutable. |
| `recording_kind_version_id` | `uuid` | R | Pinned code family diagnostics_functional_recordings_recording_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a2e3a8c74f375e48a3_ck` — primary key: id
- `p_9601491ee94bff1d8f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_74cb064291daec784e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_dbe482074724c027d5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9aeb52d87dd47bb983_ck` — guard: CODE: recording_kind belongs to diagnostics_functional_recordings_recording_kind at recording_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_986f21042bc9edd931_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5007235121eeb8aa88_ck` — guard: Study/source identifiers are unique only in their issuing archive/connection scope. Archive descriptor/media object is not a repeated acquisition. Unknown reported physical unit remains optional; actual use and custody are separate.
- `p_ac7b0e1c31afb1e31b_ck` — check: reference_kind_key = 'diagnostics.functional_recordings'
- `p_b2b965ced2bdf4c879_ck` — guard: Code recording_kind and recording_kind_version_id either both null or same published family diagnostics_functional_recordings_recording_kind; no caller-controlled family.
- `p_1ff35fa8eccf27aa90_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_55ce4ac09cb9c4f316_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bf85779288f5f31b68_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_52c104fcdebd608163_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bcc0a91fbc2be9e55_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9007ee25418486b2e1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43099df6d3f736f733_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_becbbabc436f3532fe_ck` — check: recording_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_543790af7539fa0a6d_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df13727fd1b4bd6622_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b3edc6b147b4924d9d_ck` — check: sample_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f6784795d77c614604_ck` — check: source_method is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8623ff7f984a534acf_ck` — check: channel_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87b4fe0d898db6c41b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1374a58fb68b6752f3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5be3678325619d0016_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f43886a20d83208d9b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a7f0dc88e21b6c5442_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8854f46dbaf0556e98_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9178d1ef6ea551e0d6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed5f418e8221c82ba7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5938ef1cf4b9ad3c46_fk` | `data_space_id`, `study_id` | [diagnostics.imaging_studies](05-diagnostics.md#diagnostics-imaging_studies) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f0051c4475569f0c54_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_469eb0a9657e9ce136_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7ca475adadc4eaf985_fk` | `recording_kind_version_id`, `recording_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_02bfaca5dc16aa762e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c071c31b44d0d5c636_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9658cc7e7b62acfe0d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0b13bc9a623a2f3039_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4f5ee9beb7fd39efe3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_365d7fc62e886ef9f7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9950a168dac313bc15_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b1dffba1e8e870ea3c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_18ea1a6e53ff1677ce_ix` | `data_space_id`, `study_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: study_id |
| `p_769c12f284ee779bcb_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_7f70b004683c76fd5b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-donor_records"></a>

## `blood.donor_records`

One blood-service-local donor registration, not a universal patient merge

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BDR`. **Typed context owner:** yes.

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
| `donor_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `registered_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_particulars_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `person_id` | `uuid` | R | `identity.persons`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.donor_records; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a550b8822b23490616_ck` — primary key: id
- `p_f4caa74ec4d73d50c0_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_61cdfbeb802073b338_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8ca23f39322ee66abc_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2b9a054dce4aaadd1d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_05b650698018808edb_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_8977e640499e483e49_ck` — check: reference_kind_key = 'blood.donor_records'
- `p_4f7110b1aedd0943c8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3ef0949080328d39d2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b9eb7f06632643c8d9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_587c150b28edb333f2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4825540437a8c4559d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b2936900f248f5314_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_684441926177b58ddc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ac9372ea363e9c256_ck` — check: donor_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5ad50e5fdd294bfc0_ck` — check: issuer_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2620127ef3b1e62dcc_ck` — check: registered_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3a29872d8705b9ed99_ck` — check: source_particulars_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ebf6e822c6e69abcb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bb5ea0b09ce5fc931_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_90ab303c28037df08f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d38fbcd73c308c781_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_540b4b51a553c88a36_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_df9864a599868e76f0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fae29af3d154ebd701_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5d94dd478a7a4b1c9c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_517b957be9c968aef9_fk` | `data_space_id`, `person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b79bd6c1f6cc7fe59c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fd5ff26c65fcd03931_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1c7fb44c1b4bca2ffd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5a7f17a832dc83f6a8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7483033d8fe0f36328_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_04c5ae054f5990ea9c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_02ac3dddcc6ed3e1ba_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_acb017a941208f126e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_be9c109530f1a833c1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_73bbe75caa9d924dce_ix` | `data_space_id`, `person_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: person_id |
| `p_1f9d080b7e3711462a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-donation_events"></a>

## `blood.donation_events`

One source-attributed donation occurrence

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BDE`. **Typed context owner:** yes.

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
| `donation_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_eligibility_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `donor_id` | `uuid` | R | `blood.donor_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.donation_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7e87db714642a25c46_ck` — primary key: id
- `p_a619bdc70ecb7f44ed_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3d3ad4b9047b8d5737_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8cb3f8fac5ce7ed941_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3b103b17a26777604f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bd27233ecc9247a07d_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_cd670116af0be11200_ck` — check: reference_kind_key = 'blood.donation_events'
- `p_d06f519aa492dbf893_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_41b1ff4989afa21b96_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5638ff7028c8036500_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6fbcdd2ad98b065f7f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8fbbd68d3e4cd99cd_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_38570b0c2337825139_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd158179df54eebdf5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e01e817edf1295b5df_ck` — check: donation_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac89e089012ac579c8_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_93c46b24c067f3d8b3_ck` — check: recorded_eligibility_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de429bbe3c919de686_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa92d3909ae643d85a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dccb76e0fedcbbffa4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_071db7c7fdf679a0fd_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7919532a44f8f1490f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_40f4a33fbb96171eea_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_78fac90d3cfb7665e6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_87b43020398a4dadbd_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a63949a5bce5856bfa_fk` | `data_space_id`, `donor_id` | [blood.donor_records](05-diagnostics.md#blood-donor_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_03193a5c96f9d5f8d5_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_440919f6694c8ce4ed_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7f7bd6864cd08ee7dd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9528a078f2cb296d17_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_46e5ec1f2ed07e40c5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4e880e37008914e1d7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4cb00b03feb0e089fe_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0b20760466e0f3f931_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_83db1bc3f233ce8df5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f6f4c84523d458b8cd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_122a5033fb241aa0f6_ix` | `data_space_id`, `donor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: donor_id |
| `p_21ecc28fb58e27b827_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_1e134517db784bf357_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-components"></a>

## `blood.components`

One traceable unit or derived component

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BCC`. **Typed context owner:** yes.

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
| `component_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `component_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `collected_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_expiry` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `storage_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `donation_id` | `uuid` | O | `blood.donation_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `parent_component_id` | `uuid` | O | `blood.components`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `specimen_id` | `uuid` | O | `diagnostics.specimens`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.components; immutable. |
| `component_kind_version_id` | `uuid` | R | Pinned code family blood_components_component_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_158a6c74ef258ca607_ck` — primary key: id
- `p_0e9514d3952a8c8e85_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_83dc962d8ca3343ec6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5afa416b744c7dc9ff_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d761bafb8882ece1e1_ck` — guard: CODE: component_kind belongs to blood_components_component_kind at component_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_00ef849098a04a4d55_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d483e214b15ac8acdf_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_e61e41f232430606db_ck` — check: reference_kind_key = 'blood.components'
- `p_5d11578835d7615f0d_ck` — guard: Code component_kind and component_kind_version_id either both null or same published family blood_components_component_kind; no caller-controlled family.
- `p_2954eb4b63321cbfb2_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f8378794eb96b9c10b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_76a752523695dc98f1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d53280bbd7b06a1f5a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a74ab266dfb94febdb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4b462c9d1593272252_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a9a78ca94602f90d7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4b22a6fe22f67d96f8_ck` — check: component_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf6649e171ab7d1ffa_ck` — check: component_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_911850da274ec14b63_ck` — check: collected_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6ffa34f512f84a765a_ck` — check: source_expiry is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_854d54f64d824226a8_ck` — check: storage_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a676c7b14fd75cca39_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db3e09e79f7d621160_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a3a56961fe37a8f77c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ccd4b6d831f8b1418_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e750e36f21995173b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1977ef7d5fff1c02b4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25a135f83d7f7f128f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_90e29932dee28d3599_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c90851ac4b71414f81_fk` | `data_space_id`, `donation_id` | [blood.donation_events](05-diagnostics.md#blood-donation_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ccccba8fdc9b996168_fk` | `data_space_id`, `parent_component_id` | [blood.components](05-diagnostics.md#blood-components) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_406a6c9d905778735c_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1159ca576fccc8822_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_433e63e44b780c538a_fk` | `component_kind_version_id`, `component_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_70a2301e5e18551ed6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a020c037c8dc90b025_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_53fc73987bcec36c25_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_574147b56bfcff741b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_097f278477b6ebe497_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_20ef743868a77148b1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8bad094f27bc5455b1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_dd111d18cec36514f9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1eb8329054e4e44dde_ix` | `data_space_id`, `donation_id`, `id` | false | donation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: donation_id |
| `p_ff04ef58734d07804a_ix` | `data_space_id`, `parent_component_id`, `id` | false | parent_component_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: parent_component_id |
| `p_d07f54aac8c16df1d8_ix` | `data_space_id`, `specimen_id`, `id` | false | specimen_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_5c413d66d6ba37ce29_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-screening_results"></a>

## `blood.screening_results`

One exact screening result/evidence for a donation/component

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BSR`. **Typed context owner:** yes.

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
| `screening_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `tested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `method_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `component_id` | `uuid` | R | `blood.components`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.screening_results; immutable. |
| `screening_kind_version_id` | `uuid` | R | Pinned code family blood_screening_results_screening_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9fb7e7a20bd94e1a8a_ck` — primary key: id
- `p_d23afe6b9cfb02c09f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bbf36804596e3ee207_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_be54982ab18c7b52f2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_678cdfceeb27ead955_ck` — guard: CODE: screening_kind belongs to blood_screening_results_screening_kind at screening_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9432647f0191d704e7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c9dca4a61bd926dfc8_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_dbf5c66b9b78312597_ck` — check: reference_kind_key = 'blood.screening_results'
- `p_21be550fee4fdd1074_ck` — guard: Code screening_kind and screening_kind_version_id either both null or same published family blood_screening_results_screening_kind; no caller-controlled family.
- `p_5e0ce48d0743084594_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c8d595a487402fd9b7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_21179461c3d25f62eb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dc662f91bae3a11b9d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab7a5d1eaf10ae90cf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f0570955376037462_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0767602070c651e2d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5e72cbd11364c2fd0_ck` — check: screening_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc5eaad3eaa0bc2cd1_ck` — check: tested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a73b72b2627c19b8cf_ck` — check: recorded_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a07591713344fbd87_ck` — check: method_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c779d678a62b08f11d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_548c94ab7dc825d5fe_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f97586b80724ca28cd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1af6c76461d3c45627_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eb401595a2987dd24c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b63f1d4ec0721a2788_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_76e6d8aa5a58145d3e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7c0bf9d690cff3cc6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c64c1fba148b5a439f_fk` | `data_space_id`, `component_id` | [blood.components](05-diagnostics.md#blood-components) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9c35bad6c5027c3191_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6bf87fa3943542cf32_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6451f504e2cdf28e84_fk` | `screening_kind_version_id`, `screening_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c23583e1a998b28c55_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0a3c77108e169cc046_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a09bc6588968c5a843_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_17fc8f14eed03caa7d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_29c66576bbe1a8312f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8bb39cac2a991e5efa_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8e71c5be9a2df7dd69_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5d85f514286c29bc62_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_606b69fa5207a3073d_ix` | `data_space_id`, `component_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: component_id |
| `p_8a6108a66e9d67957f_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_2b26d6cfa13fe5f559_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-compatibility_requests"></a>

## `blood.compatibility_requests`

One patient/order-specific requested component and compatibility context

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BCR`. **Typed context owner:** yes.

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
| `unit_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_requirements` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.compatibility_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2cf4bfb2548bd00215_ck` — primary key: id
- `p_ad84129e590f2cb3e9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2fdceb6cec108c331c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_03aa68e9504ce3a5c4_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_c5c94f6c99604814f4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d3ddfcc20ac98c2a2b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_94cdd81de40c90412b_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c36d1c76c556092afe_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_130ea3c0f823d0fad9_ck` — check: reference_kind_key = 'blood.compatibility_requests'
- `p_7a3da25afacfc6ad6b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7c4162339e1826ec37_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_4c8edb63121166c47a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad5f49a7dc290ee981_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_513704c0f29162fe35_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a96f7d088ac0b1b7b5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_47b332fe1ccf5b6043_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ecc39f9113f5a0c545_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bed7174277f5b8c68c_ck` — check: requested_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_289a8e2f84ab7d3ede_ck` — check: unit_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_984c19c7c4fb87fd9d_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d677fece0f9b89283b_ck` — check: source_requirements is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc06ab1502e356c65f_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5fadbf139c8b3d8f42_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77f62494e2729b9c08_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bd2f6129fb525538c7_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6433e3fd69b399a5c4_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cacf7d1ec319c28076_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_652f8ddcf8f7ed6a38_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_63c9d460c75917fffa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_766dd4633c04916c19_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6fca4b5180ac8f2859_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_73a381ea3f1575621b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d541517c9cf879aecf_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1a5715421a7600519_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7e3d86902be79858b_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_436b0c895cd06f9aff_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db93292087bdcf82a0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_03225cec0be9cf0b28_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8f7b6bba8e74833384_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d5c5e6c717db48c00e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a88895a537f821e3cb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b86d97614a9184e60c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_be2a900262c055e4e9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a175211335bd27da9d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ef24f9707528957965_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5b0dbdf63b611741c9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eb3df4e512e12db3f3_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_213be99071f06f2576_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_38ed6cb14284bdcf3e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_b90f2f8658de3baef1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-compatibility_results"></a>

## `blood.compatibility_results`

One source-described compatibility result for a requested unit

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BCR1`. **Typed context owner:** yes.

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
| `tested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `method_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `blood.compatibility_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `component_id` | `uuid` | R | `blood.components`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.compatibility_results; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_cab2701e0611450c04_ck` — primary key: id
- `p_09900f66ccb58e12f9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_866cba4ebe2cb29410_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ebf6017d3d7e69d445_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_734e7e6c3715a869dc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1f10f4d1a141ab39c9_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_6715c7ef8c659b3236_ck` — check: reference_kind_key = 'blood.compatibility_results'
- `p_11fa3d7ac59576d5dc_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a94ad212f0f9c89143_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b7eefd31504b726c90_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_29f6c9251a428e5e76_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3b023c83e377bed0c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_594ef79729b5fdb907_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_38debab1ee0d40c46d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84c3b3bb76925c9c95_ck` — check: tested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b3a7db4266b829a1c1_ck` — check: recorded_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_91c7bce35f99965c97_ck` — check: method_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9409ce6632d41760b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b86bb85753ecde0f8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d9661ddbba23d9a8c2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fc258cd8eb9f16a523_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_05ab158d48972381bb_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_51957db0267cb17b9d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3b57c9ce726c9b28c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c60d3ddffe4be7141d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d88859f982311ef286_fk` | `data_space_id`, `request_id` | [blood.compatibility_requests](05-diagnostics.md#blood-compatibility_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1bd702842e5763bbf4_fk` | `data_space_id`, `component_id` | [blood.components](05-diagnostics.md#blood-components) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d49631bcb2d30a214f_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_635699c4b42aee6fce_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46d46114777c760856_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8a0aa35546c4a153e1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7ce7bca2f23d9fcb2d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1a3d899b57df4baa70_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_13033c7e15c7275f66_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f30668ee1baaf90f8a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_be5579d2225141cda5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d5a76a3a5d798d3a8c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a0e9fd0450d5f6e307_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_f698373cbeb628587d_ix` | `data_space_id`, `component_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: component_id |
| `p_b7f532653cde866c6a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_17d20167f2c5e231c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-component_events"></a>

## `blood.component_events`

One reservation, release, issue, return or disposal event

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BCE`. **Typed context owner:** yes.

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
| `condition_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `component_id` | `uuid` | R | `blood.components`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `request_id` | `uuid` | O | `blood.compatibility_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.component_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family blood_component_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4f251a498ea19d2d6f_ck` — primary key: id
- `p_bbd7dbc35822a297b6_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b440a1995d04be4ef4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c51accd84097bb3498_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_411802d98f8df1b162_ck` — guard: CODE: event_kind belongs to blood_component_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_26bc5757c09c4173d5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6279781a510c04c895_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_a502bd6bd6e5868446_ck` — check: reference_kind_key = 'blood.component_events'
- `p_c3da65f185e6289a22_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family blood_component_events_event_kind; no caller-controlled family.
- `p_7015c5976fd7f6d91f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7b9236409b2f1f1f75_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0372cdd2fbd46e58c3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c23e96b0246b9dd15d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c22ddbea55eb3f055_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da155a7a27c059dc80_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90102c7c5e1ae5b403_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69537a73a3a7e3a8f7_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30103873dcd2f3891e_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_69bfc789f4a443475b_ck` — check: condition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd08963ba7a9f2b72b_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4864944b82a1640d80_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78deb1cb356b640c33_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0c44c3cc6d14e4ef2e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44d5ea201eeafa6c7d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_78c01dfbc1da89b8f4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4a8a06e433e39c9ba8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dfff95f4b74298f8c2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9ce33c8e0416724fca_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00dcf54dbc6be043b8_fk` | `data_space_id`, `component_id` | [blood.components](05-diagnostics.md#blood-components) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e9c2b138257470e07e_fk` | `data_space_id`, `request_id` | [blood.compatibility_requests](05-diagnostics.md#blood-compatibility_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0446886d3d16d26da3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d96558378bbcbeb26f_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9a82336623f25ea25f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d3f98fa1153a3a7dc6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f8d28c58061c3fe71d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9a00a8ccd2bca94c04_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7a6e22f44e39de8ea2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_58323c4046b25ce8d5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d1cb24180bc674e643_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_276947ab36e74cf3ec_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a9c9ed49d8916ae6f7_ix` | `data_space_id`, `component_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: component_id |
| `p_f1685c96c946d00d22_ix` | `data_space_id`, `request_id`, `id` | false | request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_abea82e0f74baa8649_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="blood-transfusion_events"></a>

## `blood.transfusion_events`

One recorded actual administration/reaction event

**Ownership:** business. **Coverage:** C22. **Specification wave:** W4. **Registered public-ID kind:** `BTE`. **Typed context owner:** yes.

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
| `actual_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_reaction_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `component_id` | `uuid` | R | `blood.components`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals blood.transfusion_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family blood_transfusion_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_21242d49b27dca175f_ck` — primary key: id
- `p_08ca65ecb960b8a59c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ce9bb8f366d2ff3e79_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5491c7a76a4ad7a908_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_49a32b98e7b9544626_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_04c96bf8b05020230a_ck` — guard: CODE: event_kind belongs to blood_transfusion_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6033e0ecba42be2950_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0497ce4c3fde23c6e8_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_72b381e56261dfad6f_ck` — guard: Donation/component lineage and custody are traceable without inferring patient/donor equivalence. Compatibility decision refers to exact requested patient and component. Issue/return/admin/reaction/disposal remain distinct; no clinical compatibility rule is invented.
- `p_5a8a3a608c6b474eb9_ck` — check: reference_kind_key = 'blood.transfusion_events'
- `p_689ce4906cac8b28e2_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family blood_transfusion_events_event_kind; no caller-controlled family.
- `p_9e6a6fe0ba09310dde_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f7bf174c61958647ca_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_d50ce34821943864f7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2ab81279c61a3fc911_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4fba2d56c97b08875e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94dcd593d314752d60_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0165123b4629c4bba4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3009f94c1607dec9bb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72c01b69755932c476_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b741b61348b2666083_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_625a5329268deae722_ck` — check: actual_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_08ae259cb6a6077bc1_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ee5c1554a43636fd8_ck` — check: recorded_reaction_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ef7fe31885aaf885c_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c73e11715f27cd4b6e_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_31a759350b4cb7e7c0_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_96abfbe24ea88c628c_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a61695edf66b2a7701_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb3e48a612a59b8727_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5b6fdef9950f47dd3e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9aaf8f26e491206de_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8fbb4a38d77fbd53f9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16a846538fb08f5e0d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_04d9fe72df76283f20_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1a8adf1772630354cc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e590ffe4e852fcdb76_fk` | `data_space_id`, `component_id` | [blood.components](05-diagnostics.md#blood-components) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_089f02306af0d5d467_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_417adcb8beba3657da_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d20dee35739d7cda7a_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a516f64dd7a842cec2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_69621ec3fd8791fcd7_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_62f1b4f320cafe71ab_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ea9a67714cfd36e4b1_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bcd2fe738d6d73027d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0705a224485eca695a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6adbdad41f98e0af36_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_62b26e3986a7e9bfd0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_577f72260c52e1fe97_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ce3f9486d84e26ca69_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_544df621ae612a07b6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eabcdd8dd7fd9fc0e8_ix` | `data_space_id`, `component_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: component_id |
| `p_f13891eaa6fb6deade_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_11a31c43d845c1a7fa_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_a66daefdb41c0aebee_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_bde1432e0fcbeac04a_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="diagnostics-microbiology_result_components"></a>

## `diagnostics.microbiology_result_components`

One source organism/susceptibility result component, not a clinical interpretation

**Ownership:** business. **Coverage:** C20. **Specification wave:** W4. **Registered public-ID kind:** `DMRC`. **Typed context owner:** yes.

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
| `component_kind_code` | `text` | R | Source component meaning. |
| `organism_text` | `text` | O | Exact source identification. |
| `agent_text` | `text` | O | Source tested agent. |
| `result_text` | `text` | R | Original source result. |
| `method_context` | `text` | O | Source method/version. |
| `source_unit` | `text` | O | Original source unit. |
| `result_item_id` | `uuid` | R | `diagnostics.lab_result_items`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals diagnostics.microbiology_result_components; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `component_kind_code_version_id` | `uuid` | R | Pinned code family diagnostics_microbiology_result_components_component_kind_code; code and version either both present or both null. |

### Constraints and transactional guards

- `p_970515afe88c6c30ae_ck` — primary key: id
- `p_1a9e6d6237dfbb0768_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cb937b0581413cfe71_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_478e8ec2acd898fdb2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_aeef870dced0d37a38_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9d121f3e2b8f962944_ck` — guard: CODE: component_kind_code belongs to diagnostics_microbiology_result_components_component_kind_code at component_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_24253e9c30372ae66d_ck` — guard: Result belongs to exact accepted test/run and unit/method/source. Report includes exact result version. Released amendment preserves old report and creates separate notification/review obligations; quality result is not automatically a patient finding.
- `p_c4901abcc59dafd6b5_ck` — check: reference_kind_key = 'diagnostics.microbiology_result_components'
- `p_ef648f4fd3b2a1c86e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fdaed1b97e8fa27e8d_ck` — guard: Code component_kind_code and component_kind_code_version_id either both null or same published family diagnostics_microbiology_result_components_component_kind_code; no caller-controlled family.
- `p_bae2848e89ec5fb9c4_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_575212668764cef1c0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_61c9d7267ddee78a3c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_613eac0594b360da45_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_15cb9fce09024d2641_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48a42b4a78c17e08b6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63b229cd839e950df0_ck` — check: component_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6124fdc5c277d46042_ck` — check: organism_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4618b50d6dea1d413_ck` — check: agent_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f707f871c83a066a6_ck` — check: result_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_996dccf92c261526cc_ck` — check: method_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c6277aee0973bf4ebd_ck` — check: source_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06ce5d88adc011c921_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dee93e102ae7e34dd0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a928f4157806971b3b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea5e4b310b2aecd001_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5b78df55fda3f384d3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e63b9ebea900db8b74_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d476a98fc7b82defe4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8d56e8be92a05dc6aa_fk` | `data_space_id`, `result_item_id` | [diagnostics.lab_result_items](05-diagnostics.md#diagnostics-lab_result_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f36e26f1ae6c9ff27_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_982d24d49b1dd08fa2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d22c505d262137d03b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1bed13b32a30d2566b_fk` | `component_kind_code_version_id`, `component_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4c4da374184a4cfd6a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b2c0c6bfa7cc3e16c2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f71d2b289f9dbaa378_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_78ee03e7d2f9b4e1de_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8e799357f3eba55b57_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_954da7c161a3ca7d98_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_bc31bf1721bc6924be_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6b69e10d7dabbe1925_ix` | `data_space_id`, `result_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: result_item_id |
| `p_af4273dda4ad2ea7c2_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_af074a59f677260f9e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
