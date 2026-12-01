# Platform — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [records.evidence_versions](#records-evidence_versions) — One particular source note/image/report version and provenance, not the real event.
- [platform.logical_operations](#platform-logical_operations) — Durable same-operation retry identity and safe result references, not an external-send attempt queue.
- [reference.code_sets](#reference-code_sets) — Purpose-specific controlled vocabulary family
- [reference.code_set_versions](#reference-code_set_versions) — Pinned vocabulary revision; publication and retirement do not rewrite saved values
- [reference.code_values](#reference-code_values) — Code/display/chip metadata within one vocabulary version
- [records.evidence_revision_links](#records-evidence_revision_links) — Physical mapping of evidence_revision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [records.disclosure_requests](#records-disclosure_requests) — Physical mapping of disclosure_request; canonical business meaning remains in docs/platform/access/dictionary.md
- [records.disclosure_selection_items](#records-disclosure_selection_items) — Physical mapping of disclosure_selection_item; canonical business meaning remains in docs/platform/access/dictionary.md
- [records.disclosure_delivery_events](#records-disclosure_delivery_events) — Physical mapping of disclosure_delivery_event; canonical business meaning remains in docs/platform/access/dictionary.md
- [records.upload_sessions](#records-upload_sessions) — One bounded intended upload and its result
- [records.file_objects](#records-file_objects) — One managed object descriptor outside managed storage DDL
- [records.file_checks](#records-file_checks) — One integrity/security check of an exact object version
- [records.evidence_file_links](#records-evidence_file_links) — One exact evidence version backed by a checked object
- [records.rendition_links](#records-rendition_links) — One derived representation of a source object/version
- [records.retention_rules](#records-retention_rules) — One sourced purpose/jurisdiction-scoped retention rule revision
- [records.record_holds](#records-record_holds) — One effective retention/disposition hold
- [records.disposition_events](#records-disposition_events) — One proposed/approved/executed disposal scope and evidence
- [records.consent_decisions](#records-consent_decisions) — One source-attributed purpose/scope decision or refusal revision
- [records.redaction_versions](#records-redaction_versions) — One reviewed redacted derivative and selection basis
- [records.external_receipts](#records-external_receipts) — One received record packet/version from an independent issuer
- [integration.connections](#integration-connections) — One configured partner/source channel and allowed scope
- [integration.operation_attempts](#integration-operation_attempts) — One actual local/external execution attempt
- [integration.outbox_items](#integration-outbox_items) — One durable intended side effect for an exact payload/version
- [integration.inbox_receipts](#integration-inbox_receipts) — One received partner message with replay identity
- [integration.reconciliation_cases](#integration-reconciliation_cases) — One unresolved external/local effect comparison
- [integration.mapping_versions](#integration-mapping_versions) — One source-field/identifier mapping revision
- [integration.intake_batches](#integration-intake_batches) — One bounded external intake/re-entry batch
- [integration.intake_items](#integration-intake_items) — One source record/row processing outcome and accountable correction
- [workflow.definition_versions](#workflow-definition_versions) — One domain/action lifecycle configuration revision
- [workflow.transition_rules](#workflow-transition_rules) — One reviewed allowed transition and required condition contract
- [workflow.state_events](#workflow-state_events) — One actual internal domain state/reason/outcome/owner change
- [workflow.external_status_observations](#workflow-external_status_observations) — One dated source-reported external status fact
- [reference.terminology_releases](#reference-terminology_releases) — One source terminology/classification release and allowed usage basis
- [reference.terminology_concepts](#reference-terminology_concepts) — One system/release-scoped concept
- [reference.concept_designations](#reference-concept_designations) — One sourced language/synonym designation
- [reference.concept_relations](#reference-concept_relations) — One release-specific hierarchy/mapping relation with provenance
- [applications.channel_memberships](#applications-channel_memberships) — One accepted actor/channel operating context
- [applications.preference_versions](#applications-preference_versions) — One actor/page/scope preference revision
- [applications.saved_views](#applications-saved_views) — One authorised saved queue/report view definition
- [applications.public_content_versions](#applications-public_content_versions) — One published/revised business website content item
- [applications.public_enquiries](#applications-public_enquiries) — One received public enquiry with optional accepted conversion
- [applications.support_cases](#applications-support_cases) — One customer/company support request with bounded access basis
- [applications.software_adoption_records](#applications-software_adoption_records) — One installation/training/migration/downtime reconciliation observation
- [communication.template_versions](#communication-template_versions) — One purpose/channel/language-specific communication template revision
- [communication.notification_intents](#communication-notification_intents) — One authorised intended communication
- [communication.delivery_attempts](#communication-delivery_attempts) — One attempted/failed/delivered/acknowledged channel action
- [analytics.metric_definition_versions](#analytics-metric_definition_versions) — One effective metric calculation contract
- [analytics.report_definition_versions](#analytics-report_definition_versions) — One versioned report/dashboard layout and scope contract
- [analytics.report_runs](#analytics-report_runs) — One evaluated definition/parameters/authority snapshot
- [analytics.metric_observations](#analytics-metric_observations) — One metric result for exact run/dimension/window
- [analytics.export_deliveries](#analytics-export_deliveries) — One exact report export selection and recipient release
- [analytics.insight_reviews](#analytics-insight_reviews) — One human interpretation/hypothesis and accepted action, not measured truth
- [automation.definition_versions](#automation-definition_versions) — One reviewed manual/automation workflow version
- [automation.runs](#automation-runs) — One scoped automation execution with actual actor/context
- [automation.step_attempts](#automation-step_attempts) — One recorded tool/model/manual step attempt
- [automation.knowledge_versions](#automation-knowledge_versions) — One sourced maintained knowledge item/revision
- [automation.knowledge_source_links](#automation-knowledge_source_links) — One exact source anchor supporting a knowledge claim
- [automation.input_selections](#automation-input_selections) — One authorised evidence/knowledge portion supplied to an exact run
- [automation.model_invocations](#automation-model_invocations) — One model/prompt configuration and exact invocation metadata
- [automation.evaluations](#automation-evaluations) — One measured task-level evaluation against a baseline and review
- [automation.proposal_reviews](#automation-proposal_reviews) — One human acceptance/rejection of an exact proposed effect
- [records.disclosure_proposal_versions](#records-disclosure_proposal_versions) — Immutable proposed disclosure material before authority decision, avoiding selection/approval circularity
- [records.disclosure_proposal_items](#records-disclosure_proposal_items) — One exact proposed source selection without requiring a not-yet-made approval
- [applications.option_presentation_versions](#applications-option_presentation_versions) — Business-scoped label/chip/icon override for an exact governed option; not workflow semantics
- [applications.page_configuration_versions](#applications-page_configuration_versions) — Business/page defaults below user preferences, never overriding current authority

<a id="records-evidence_versions"></a>

## `records.evidence_versions`

One particular source note/image/report version and provenance, not the real event.

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `DOC`. **Typed context owner:** yes.

**Canonical input:** [evidence-and-review.md](../../../../domains/clinical-care/dictionary/evidence-and-review.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Required for business target; null only for explicitly platform-owned record |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `text` | R | Draft values: local_linked, source_only, association_pending, unidentified. |
| `subject_basis_code_version_id` | `uuid` | R | Version of subject_basis vocabulary; paired nullability, published or pinned valid historic version |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `evidence_kind_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `evidence_kind_code_version_id` | `uuid` | R | Version of evidence_kind vocabulary; paired nullability, published or pinned valid historic version |
| `source_reference` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_issuer` | `text` | C | Required with source_reference. |
| `version_label` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_issued_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_issued_on` | `date` | C | No additional requiredness condition; preserve actual source meaning. |
| `received_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `storage_object_id` | `uuid` | C | `records.file_objects`; No additional requiredness condition; preserve actual source meaning. First-slice CHECK: storage_object_id IS NULL; managed-object activation requires P1.7 contract, no managed-table FK. Optional checked application file-object descriptor; text/source evidence may have no file. Must agree with evidence_file_links if present. Released evidence requires clean immutable exact object. |
| `narrative_text` | `text` | C | Require storage object, meaningful source locator, or narrative; not an empty fake file. |
| `source_locator` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_person_id` | `uuid` | C | `identity.persons`; No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.evidence_versions; immutable. |

### Constraints and transactional guards

- `p_b93237f15a8731156a_ck` — primary key: id
- `p_ffee6db296e85b41ef_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e9a3eb6ebb70d18a8e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_53d2c480d6d9c1e5dc_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_1ad86779ae66a24b91_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_82e31deaefc4264924_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_ad2cf6901292075175_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_d90fab737669a8c897_ck` — check: (evidence_kind_code IS NULL) = (evidence_kind_code_version_id IS NULL)
- `p_c8accaae12d9e86aad_ck` — check: btrim(public_id) <> empty string
- `p_0b74ee59be1c1da895_ck` — check: btrim(subject_basis_code) <> empty string
- `p_98fac5c0fa93e39cd3_ck` — check: btrim(evidence_kind_code) <> empty string
- `p_5f352ce7371371e417_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_7a2313f90eadf2b3f1_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_12a999a4e582e4092f_ck` — check: source_issued_at IS NULL OR isfinite(source_issued_at); unknown/open uses null, not infinity
- `p_8b08bbc2844c414fa4_ck` — check: source_issued_on IS NULL OR isfinite(source_issued_on); unknown/open uses null, not infinity
- `p_13120b85cd4ad0bf64_ck` — check: received_at IS NULL OR isfinite(received_at); unknown/open uses null, not infinity
- `p_45cdd0899e45dc08de_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a5fe1750b1068a1a9b_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7475cee2770336d1bb_ck` — guard: CODE: evidence_kind_code belongs to evidence_kind at evidence_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b04b1052a79986c5a_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_070deddafede8d4aa0_ck` — check: reference_kind_key = 'records.evidence_versions'
- `p_ca57a42f00946cd415_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_2807cdcbfc39db6840_ck` — guard: Code evidence_kind_code and evidence_kind_code_version_id either both null or same published family evidence_kind; no caller-controlled family.
- `p_8db327795c16a7dff6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_28d0d1efaa0339b475_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_60d312ece490996535_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec62759a735605a532_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_759d39718fcbbfe6ae_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a463fa3c80266415f_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b950abf49402e7b29_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eac40e1f7d7e9c61d4_ck` — check: evidence_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_96a75d51867aff4b65_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb181e1a5b9839ecda_ck` — check: source_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_622ad48b6ecc2b1cbc_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_573ba783164ae0c428_ck` — check: source_issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3b7985cc0cff45734c_ck` — check: source_issued_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d1260f891f8fc0f8bd_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4558911dc1ee7223bb_ck` — check: narrative_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52b4b4d9f682a9947d_ck` — check: source_locator is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d65a711e9f831f78a_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7caf225b6065d44a23_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e54b50be5d93986e6c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d40f51737ed6a68405_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b1f5ca9478bdd6c8bf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_193e822b279d76deb5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6b773abee52a526ebb_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff3bf2ac60850694ce_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0c18ce5adcf3cfcd5e_fk` | `data_space_id`, `storage_object_id` | [records.file_objects](10-platform.md#records-file_objects) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_01b0c613d59dd2dd37_fk` | `data_space_id`, `source_author_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_91683ac5b64c89919f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3e1b5adcc4afdcbeb3_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f642854bb91eafa565_fk` | `evidence_kind_code_version_id`, `evidence_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_765c8b60600ef67b78_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ef8a0eb97a76ffda99_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_738d550b1f92e9a326_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_064ad0a07e1f3fb541_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ee1182bc45ee74c54d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_393a8fc883b4758c86_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_49dedb3e19cef471d6_ix` | `data_space_id`, `storage_object_id`, `id` | false | storage_object_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: storage_object_id |
| `p_fb973823412939d74f_ix` | `data_space_id`, `source_author_person_id`, `id` | false | source_author_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_author_person_id |
| `p_87ca93f139c24af41a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_7f5d3d51f977cf8db0_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="platform-logical_operations"></a>

## `platform.logical_operations`

Durable same-operation retry identity and safe result references, not an external-send attempt queue.

**Ownership:** mixed. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `OPN`. **Typed context owner:** yes.

**Canonical input:** [specification.json](../../../../architecture/database/specification.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `data_space_id` | `uuid` | C | `platform.data_spaces`; Required for business target; null only for explicitly platform-owned record |
| `acting_actor_id` | `uuid` | R | `iam.actors`; Actual operation writer |
| `initiating_actor_id` | `uuid` | C | `iam.actors`; Actual human initiator when a service acts for them |
| `command_key` | `text` | R | Implemented typed command contract |
| `idempotency_key` | `text` | R | 1–128 chars, no patient/credential content |
| `input_contract_revision` | `text` | R | Canonicalisation contract version |
| `input_digest` | `bytea` | R | 32-byte canonical input digest; private, never a public lookup key |
| `target_reference_id` | `uuid` | C | `platform.record_references`; Known actual target; no fake ID for denied/unknown source |
| `result_reference_id` | `uuid` | C | `platform.record_references`; Committed result target; exact same result on replay |
| `completed_at` | `timestamptz(6)` | C | Set only with committed intended local effect |
| `safe_outcome_key` | `text` | C | Finite non-sensitive success/conflict/outcome code |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals platform.logical_operations; immutable. |

### Constraints and transactional guards

- `p_d883d1aa4c073150f9_ck` — primary key: id
- `p_7614212df09650940a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ed38a4201c641c749e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_76f306ba3fc106a028_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_98f3423d38e67586ba_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_afd197cc4fd3eb0509_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_a9d4a99e0723ee3077_ck` — check: btrim(public_id) <> empty string
- `p_559ddb07a205e35e9b_ck` — check: btrim(command_key) <> empty string
- `p_9b29354f637cdee8dc_ck` — check: btrim(idempotency_key) <> empty string
- `p_4d18f97198fa8fc0ee_ck` — check: btrim(input_contract_revision) <> empty string
- `p_eaf6b59eabe5cbfb2a_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_565b19cd2f14d4760e_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_39579bfa83824f5c2e_ck` — check: completed_at IS NULL OR isfinite(completed_at); unknown/open uses null, not infinity
- `p_1d40a7f5287f9be4e0_ck` — check: octet_length(input_digest) = 32 AND char_length(idempotency_key) BETWEEN 1 AND 128
- `p_7a48dded3e6245c5f8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a9c5036ed918035f15_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_21534dc7acda6b9828_ck` — check: reference_kind_key = 'platform.logical_operations'
- `p_47055e5082acc533e0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9eee145a6cc646bedc_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9b363df537f9787462_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d12a25748822b17438_ck` — check: command_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c79b63c19ea967819_ck` — check: idempotency_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00adcdd2366b88ee27_ck` — check: input_contract_revision is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69369175114bb02690_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_137d92ae5e957fbd78_ck` — check: safe_outcome_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_daabc96bdee12089b0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ebabdf333858e3c40f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e5eb1fec8c8ba48f3_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_996d525bd8819134f3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_23501fcb379cd800f4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_82f6a613de0a1652b9_fk` | `acting_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f36e0ca268edc7ec1c_fk` | `initiating_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0437c6bb3bb5a53c88_fk` | `target_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c61c96cbb1bc8031f4_fk` | `result_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18269f98173ef87c3f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_38367616b5892244bf_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4dbd91eb4b2f9d1259_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_cf6c049fa9596e1ec8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_80cdcc16d576643b74_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e93a7baf4a5d20c882_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3e0ea6745b6a6a58d9_ix` | `acting_actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: acting_actor_id |
| `p_b6ef026bab590c2bd5_ix` | `initiating_actor_id`, `id` | false | initiating_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: initiating_actor_id |
| `p_2194e540641b64904a_ix` | `target_reference_id`, `id` | false | target_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: target_reference_id |
| `p_7b78517402adfed087_ix` | `result_reference_id`, `id` | false | result_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: result_reference_id |
| `p_13b8f797a4f7e6fddc_ix` | `identifier_namespace_id`, `acting_actor_id`, `command_key`, `idempotency_key` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-code_sets"></a>

## `reference.code_sets`

Purpose-specific controlled vocabulary family

**Ownership:** global. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `CST`. **Typed context owner:** no; infrastructure exemption.

**Canonical input:** [specification.json](../../../../architecture/database/specification.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `set_key` | `text` | R | Finite family key used by typed guards |
| `display_name` | `text` | R | Readable family name |
| `purpose` | `text` | R | Source/domain boundary |

### Constraints and transactional guards

- `p_f70b56dc59c47e8d25_ck` — primary key: id
- `p_4743dab0910312c369_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_235edc09aa88abeac0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_dabbd198dd7ca111a8_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_d3bb94d245cdfb1431_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_ff7d714439e513581d_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_48e956a9e1ff61fddf_ck` — check: btrim(public_id) <> empty string
- `p_9cfd670a10c49ec491_ck` — check: btrim(set_key) <> empty string
- `p_20e6ef085096713d02_ck` — check: btrim(display_name) <> empty string
- `p_8fc8d3b24cc84bfdff_ck` — check: btrim(purpose) <> empty string
- `p_3506b3e43924efd98e_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_5eb93601667dd26f73_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_f6d7d38f8ed0761d9d_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_159f8d253ebe9dfd1b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3ba6238cc629048a91_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2ab99430da5c3f0eb3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fa4bb8f4e72fc35ee_ck` — check: set_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a3968ea11662bae43f_ck` — check: display_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_660538edbc5ffe8927_ck` — check: purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_113e871090909815a7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9bc4bf08107da7a22a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b83562a261b8bfbb75_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d829fbfa37a45ee485_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ba21cf8050cd1fcf4f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_935f0508468bf25eee_ix` | `set_key` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-code_set_versions"></a>

## `reference.code_set_versions`

Pinned vocabulary revision; publication and retirement do not rewrite saved values

**Ownership:** global. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `CSV`. **Typed context owner:** no; infrastructure exemption.

**Canonical input:** [specification.json](../../../../architecture/database/specification.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `code_set_id` | `uuid` | R | `reference.code_sets`; Owning family |
| `version_number` | `integer` | R | Positive immutable revision number |
| `published_at` | `timestamptz(6)` | C | Reviewed publication time; never from a client flag |
| `retired_at` | `timestamptz(6)` | C | Prevents new use without invalidating old assertions |
| `source_description` | `text` | R | Local reviewed vocabulary or exact external source/revision |

### Constraints and transactional guards

- `p_c3994e01aa486a470f_ck` — primary key: id
- `p_251fa4a8de77958609_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7f31054d9807c39a65_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c62b83df76b85b6340_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_8087684b762563d559_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_5bb8ecd10b4c1bad15_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_de70922ff7fd33b1f2_ck` — check: btrim(public_id) <> empty string
- `p_711facf8bc1f8a7132_ck` — check: btrim(source_description) <> empty string
- `p_0607e8718f418e521b_ck` — check: version_number > 0
- `p_4cae43283245ae41d7_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_d9f0c745ea34470979_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_c35f5aebdbe3c8f51d_ck` — check: published_at IS NULL OR isfinite(published_at); unknown/open uses null, not infinity
- `p_90582aa9bc4462da62_ck` — check: retired_at IS NULL OR isfinite(retired_at); unknown/open uses null, not infinity
- `p_021bbeebe8faaf7a1c_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_659dfd3aee684e8723_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e47957017342b8858a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2ba41a01de435a6ff8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce1ea3255a36984f83_ck` — check: published_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_de2f2d8d63af070a38_ck` — check: retired_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ce72bc5e5ce16f8ae2_ck` — check: source_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a56403bad10cfeb438_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_930354524961e182f4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c61539e8884a5c907a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_98d7b2eaff8e3b9369_fk` | `code_set_id` | [reference.code_sets](10-platform.md#reference-code_sets) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d9fe9a059536766a54_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b4b88336cfa19ffb05_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9f51797d3946569ca7_ix` | `code_set_id`, `version_number` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-code_values"></a>

## `reference.code_values`

Code/display/chip metadata within one vocabulary version

**Ownership:** global. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `CDV`. **Typed context owner:** no; infrastructure exemption.

**Canonical input:** [specification.json](../../../../architecture/database/specification.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `code_set_version_id` | `uuid` | R | `reference.code_set_versions`; Pinned family version |
| `code` | `text` | R | Machine meaning; publishing an unknown local state does not implement it |
| `display_label` | `text` | R | Human-readable label |
| `description` | `text` | C | Source/meaning limits |
| `chip_color_key` | `text` | C | Reviewed theme token, never arbitrary CSS |
| `sort_order` | `integer` | R | Presentation order, initially 0 |

### Constraints and transactional guards

- `p_e8d6ec252094528c50_ck` — primary key: id
- `p_b7c8d60220e759e182_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4d0d7eb8f490d480a9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2454aba6fa693403c5_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_2a4af6ef5ee96e9c7e_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_626438825cc7bd6aea_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_84fc540173c8c44167_ck` — check: btrim(public_id) <> empty string
- `p_abdda91a5ff07a91c6_ck` — check: btrim(code) <> empty string
- `p_971ac8d72a5c0efbba_ck` — check: btrim(display_label) <> empty string
- `p_9142684c22e415e09f_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_c3a0e36f0e77315354_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_f62b6bb94e8b0af2cf_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_99135b57252e7c4a45_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_743629aae29e5a11be_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_872181c2903bcfd68e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56e2c2e7090b498bd3_ck` — check: code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_baf398dc949139f404_ck` — check: display_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4a67aab3329d66c253_ck` — check: description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ce213f5f105d14454_ck` — check: chip_color_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0bdee46e283da3ae1f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e37558fbaac674f53a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b86869b45fed9f5d95_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f35156c82f4ba99284_fk` | `code_set_version_id` | [reference.code_set_versions](10-platform.md#reference-code_set_versions) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_81646c42af448ecc65_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9a97e3df4dba759cc7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8057c866ace6edae2f_ix` | `code_set_version_id`, `code` | true | none | Pinned value/version FK endpoint. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-evidence_revision_links"></a>

## `records.evidence_revision_links`

Physical mapping of evidence_revision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RERL`. **Typed context owner:** yes.

**Canonical input:** [evidence-and-review.md](../../../../domains/clinical-care/dictionary/evidence-and-review.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `new_evidence_version_id` | `uuid` | R | `records.evidence_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `prior_evidence_version_id` | `uuid` | R | `records.evidence_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `change_scope_note` | `text` | R | What the source states changed. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.evidence_revision_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a6c6a8a92285414f04_ck` — primary key: id
- `p_33e1382ccc5841ef9e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b48c336e73bf6a0174_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a9ed1e0077a939e81c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_03f04d1678274a50b1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_01f58a98db005cc168_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_589bb151e26d9af943_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_1ebe519139768c7200_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_09480158372c223015_ck` — check: reference_kind_key = 'records.evidence_revision_links'
- `p_921c79da82ba3bb322_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c0f087848bfc5f9450_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4284e03a09cc5e971f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_43b8167fadf403d720_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_201b35ca7b9ca5af2d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82d6b7001c6e9c4087_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7918a7f2d416458c10_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71258b4c776b021c2a_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4e471b29ba7935bfe0_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb8d7cb195a0326851_ck` — check: change_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ebab8e3d877d0c4446_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d0b57f05fe9c0c9716_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_37859d9d6980d373ff_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c600832a6c5170e45a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0dcce746821c7b0cd_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9c1a54581a7819c7d5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_274b27396dbcaf5ead_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e808b5fed6502dd243_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a941de4b74c7f3275_fk` | `data_space_id`, `new_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_996e2d9ad3df65006f_fk` | `data_space_id`, `prior_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bab1114a3b6e0d3e9_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_812cb68ca17593cd0d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b671295bf9b4768027_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_16657e3fd500f82ba8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_02f3b7fe6bbcc04317_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7d14c573c51eff44c3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8865a7d64b6a510703_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_75b464f1be97604eac_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6f2fd28db73946be1e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_feb76fe0adb192af5a_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_a349f52a33a099b307_ix` | `data_space_id`, `new_evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: new_evidence_version_id |
| `p_33e46ed06bbad55ea3_ix` | `data_space_id`, `prior_evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prior_evidence_version_id |
| `p_8337331eb2fef4a8a2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disclosure_requests"></a>

## `records.disclosure_requests`

Physical mapping of disclosure_request; canonical business meaning remains in docs/platform/access/dictionary.md

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RDR`. **Typed context owner:** yes.

**Canonical input:** [dictionary.md](../../../../platform/access/dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `requestor_actor_id` | `uuid` | O | `iam.actors`; Known logged-in requestor. No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_requestor_label` | `text` | C | Actual outside requestor if not linked. Known actor or meaningful source label required. |
| `patient_record_id` | `uuid` | O | `patient.patient_records`; Known local subject. No extra condition; preserve actual source/uncertainty and record rule below. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact subject source when local association absent. Local subject or meaningful exact source context required; no fake patient. |
| `request_purpose` | `text` | R | Actual requested use. No extra condition; preserve actual source/uncertainty and record rule below. |
| `intended_recipient_label` | `text` | R | Actual recipient context. No extra condition; preserve actual source/uncertainty and record rule below. |
| `recipient_contact_use_id` | `uuid` | O | `identity.contact_uses`; Particular delivery contact purpose. No extra condition; preserve actual source/uncertainty and record rule below. |
| `claimed_authority_basis` | `text` | R | Actual stated basis/uncertainty; not accepted grant. No extra condition; preserve actual source/uncertainty and record rule below. |
| `authority_request_id` | `uuid` | O | `iam.authority_requests`; Local reviewed decision request. No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disclosure_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ecf2d45d44bca82d3c_ck` — primary key: id
- `p_7f04b7caf32a65f9b2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_50d4841e72b0772da9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_125cb0c3a47ffed177_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f0df55c2d4148ab67a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_79d144e5a14cb0c426_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_ba31f6ab2d2d57ceda_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_40721ed5c9619f467d_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_8df240f7b77c0a8df4_ck` — check: reference_kind_key = 'records.disclosure_requests'
- `p_f68f18a49e2a80a476_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_89d664b525e09e1027_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3430a5d6cb4566ff69_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8386de1af3a0cc5e70_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9a954117c222c99ff_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_577acad1db081ae9ef_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1fc1df5e92766ae172_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce0e9b68f671e934da_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4e7f5ecbbf55aab5a_ck` — check: source_requestor_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c0cbe4ecf19d7816e_ck` — check: request_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f720958393cff582ac_ck` — check: intended_recipient_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de426dca669ed6b804_ck` — check: claimed_authority_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cfab882db697901445_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cfa8000414acf46f44_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ae0ab1c1fe32a12ca2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed7d0973c03ff042d2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cec07bb661ce71a969_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_219e177d853746ba82_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9db2b1243c0eac56ff_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e3a7ac9009afc622b2_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_06c493c5736c93a36f_fk` | `requestor_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6847cb6cfb5c29ecd2_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_184f6f890f7929f569_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_11ae6f784de46ec3ef_fk` | `data_space_id`, `recipient_contact_use_id` | [identity.contact_uses](01-foundation.md#identity-contact_uses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0825011a765c84b0b0_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9479a00a1a4933570c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6370c4e0c0fbd9eea2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_785109822747b3514b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e30c1470675a10eb64_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_717bc35831749c1dee_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_527526243f202679f4_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_eb5148e52965d51a17_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2e42ef29488790e06e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a0882783fb631dc543_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3cc9b4ab5d3248b8df_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_513e42278c342a93a6_ix` | `data_space_id`, `requestor_actor_id`, `id` | false | requestor_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: requestor_actor_id |
| `p_37aba965f72f3a82b3_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_9a0393ed479bc53fda_ix` | `data_space_id`, `recipient_contact_use_id`, `id` | false | recipient_contact_use_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: recipient_contact_use_id |
| `p_96633df988031c7db6_ix` | `data_space_id`, `authority_request_id`, `id` | false | authority_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_974ce2761fffe0e628_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_50439c9b093bff7b69_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disclosure_selection_items"></a>

## `records.disclosure_selection_items`

Physical mapping of disclosure_selection_item; canonical business meaning remains in docs/platform/access/dictionary.md

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RDSI`. **Typed context owner:** yes.

**Canonical input:** [dictionary.md](../../../../platform/access/dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `disclosure_request_id` | `uuid` | R | `records.disclosure_requests`; Actual request. No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_ref` | `uuid` | R | `platform.record_references`; Exact allowed record/evidence version selection. No extra condition; preserve actual source/uncertainty and record rule below. |
| `field_projection_version_id` | `uuid` | C | `iam.field_projection_versions`; Allowed structured selection/masking definition. Required for structured/field projection; exact document-page/derivative selection can be separately described. |
| `document_selection_note` | `text` | C | Exact relevant pages/parts/version if document selection. Required where no structured projection; vague whole-chart intent not enough. |
| `derivative_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Separate redacted/released derivative if used. No extra condition; preserve actual source/uncertainty and record rule below. |
| `authority_decision_id` | `uuid` | R | `iam.authority_decisions`; Exact permitted selection decision. No extra condition; preserve actual source/uncertainty and record rule below. |
| `recipient_purpose_scope` | `text` | R | Actual approved recipient/use/limits. No extra condition; preserve actual source/uncertainty and record rule below. |
| `future_access_until_at` | `timestamptz(6)` | O | Applicable future-access expiry. No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disclosure_selection_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `proposal_item_id` | `uuid` | C | `records.disclosure_proposal_items`; Required for local approved release; selected item must equal the sealed approved proposal. Historical outside disclosures preserve evidence without invented proposal. |

### Constraints and transactional guards

- `p_7821186a8770451f85_ck` — primary key: id
- `p_3695730ba43f09c488_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c8c9215ca8f957bd63_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c314b973aa789cf14e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_fb37209e423b92461f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_84ff82236c1664bac5_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_a952798e7c0867228d_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3afe53dd194ae07361_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_89a39c9ab714459dfd_ck` — check: reference_kind_key = 'records.disclosure_selection_items'
- `p_49509e1d82b3b80c56_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_51071ec4d6e11e26a8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8322381aa8a76db31f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_027ca27cd2c1ed5a0d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4187089ca873f11f85_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d18e5a178612ca9750_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de96d89fedb0f75fd3_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ea4ed2ab070938039_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_417ce484c646242983_ck` — check: document_selection_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06caf3dce65a22d78b_ck` — check: recipient_purpose_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5cc7356f43fef3d2df_ck` — check: future_access_until_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a343d0b330e20afb54_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4bf0296d7ec5a92d3a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_662a113dd841ff5722_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea94e98aed6f752c99_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c59279066516c2544_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_43f56e44dc2f05626d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_be3ba6d1145e0d5d46_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df112379d55cba772b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5d4ab6c6f6cbd62f50_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f2e6d75e1b1f46ef7_fk` | `data_space_id`, `disclosure_request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c046455769d307749b_fk` | `source_ref` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b99c46ed9bbacb69ec_fk` | `data_space_id`, `field_projection_version_id` | [iam.field_projection_versions](01-foundation.md#iam-field_projection_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_59fc42f472bbe9ac29_fk` | `data_space_id`, `derivative_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f3c5ea94dc59c7a99e_fk` | `data_space_id`, `authority_decision_id` | [iam.authority_decisions](01-foundation.md#iam-authority_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4259428102f44f3512_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_990496d1e6dae70239_fk` | `data_space_id`, `proposal_item_id` | [records.disclosure_proposal_items](10-platform.md#records-disclosure_proposal_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ac9ea4383ac1a29b13_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_63d0e475f1f0c0afb8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_99b7c997ee7462da10_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3e6e76de8908131f9d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c23e5b7da1b08d8ba0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1d823050e0b6bd8e09_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c7d0257fb484681e8c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5aac724e867fca776f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ff8ceedc48e9e6b48e_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_85caeef0724886951f_ix` | `data_space_id`, `disclosure_request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_request_id |
| `p_2688ef84de035aa2d5_ix` | `data_space_id`, `source_ref`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_ref |
| `p_1bb3c56bcbadbbd48b_ix` | `data_space_id`, `field_projection_version_id`, `id` | false | field_projection_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: field_projection_version_id |
| `p_30bc09e199200622b3_ix` | `data_space_id`, `derivative_evidence_version_id`, `id` | false | derivative_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: derivative_evidence_version_id |
| `p_778cae332cb33a5aa9_ix` | `data_space_id`, `authority_decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_decision_id |
| `p_64049c981e07f38a7c_ix` | `data_space_id`, `proposal_item_id`, `id` | false | proposal_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: proposal_item_id |
| `p_4608f811b5b2ff8125_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disclosure_delivery_events"></a>

## `records.disclosure_delivery_events`

Physical mapping of disclosure_delivery_event; canonical business meaning remains in docs/platform/access/dictionary.md

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RDDE`. **Typed context owner:** yes.

**Canonical input:** [dictionary.md](../../../../platform/access/dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `disclosure_selection_item_id` | `uuid` | R | `records.disclosure_selection_items`; Exact permitted item. No extra condition; preserve actual source/uncertainty and record rule below. |
| `issuing_actor_id` | `uuid` | R | `iam.actors`; Actual issuer/service. No extra condition; preserve actual source/uncertainty and record rule below. |
| `recipient_contact_use_id` | `uuid` | O | `identity.contact_uses`; Actual recipient channel/use. No extra condition; preserve actual source/uncertainty and record rule below. |
| `recipient_source_label` | `text` | C | Actual delivery recipient when no local contact link. Actual linked recipient or meaningful source label; differs from intended if evidenced and reauthorised. |
| `logical_operation_key` | `text` | R | Actual scoped delivery operation identity. No extra condition; preserve actual source/uncertainty and record rule below. |
| `issued_at` | `timestamptz(6)` | R | Known actual issue. No extra condition; preserve actual source/uncertainty and record rule below. |
| `transport_result_code` | `text` | R | Known accepted/failed/uncertain transport context. No extra condition; preserve actual source/uncertainty and record rule below. |
| `acknowledged_at` | `timestamptz(6)` | O | Known actual acknowledgement. No extra condition; preserve actual source/uncertainty and record rule below. |
| `acknowledgement_evidence` | `text` | O | Actual kind/source and uncertainty. No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disclosure_delivery_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `transport_result_code_version_id` | `uuid` | R | Pinned code family delivery_transport_result; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_37907d649f5b44e62e_ck` — primary key: id
- `p_b3077e0f44e47095d6_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_aafee1af96de00e23c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b11c5affde1ac5f1b4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d1d104335c85d574a4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f57080820d25fd3018_ck` — guard: CODE: transport_result_code belongs to delivery_transport_result at transport_result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1310f9313b3e337a8f_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_3c1f739e5f43d7df98_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_4df6ac8abe08114749_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_0c45b5ea0b12fe7fe5_ck` — check: reference_kind_key = 'records.disclosure_delivery_events'
- `p_4d3c8e30d666e9756d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2354580c22bb70f9d2_ck` — guard: Code transport_result_code and transport_result_code_version_id either both null or same published family delivery_transport_result; no caller-controlled family.
- `p_b72265c3787f56863c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a072a5301dd8ac3328_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_35bf15cc66135d007e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_457826cd354ea9df9e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8bfdc440c463037704_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58f89737a054c8d89e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f4ea6aa4c521f7a7c5_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e816f65dddea4c366d_ck` — check: recipient_source_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_333f0f23a06bbaba69_ck` — check: logical_operation_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c260083c5cb473b236_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9783e1347d099ae74e_ck` — check: transport_result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90b96c399dea789368_ck` — check: acknowledged_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_de816aa316912f4208_ck` — check: acknowledgement_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52a99a050ec8cfa31d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6376fe334d904dbb3c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_26e8cf8868e1bc6c45_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0eace1785c90e14887_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ab15edaff09b7f4e0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0b246929726f150b91_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e9bbd80007cd78b5a3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3adf4e2602b2117d32_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_435096d4f46567de6d_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7c4d94388cf88614af_fk` | `data_space_id`, `disclosure_selection_item_id` | [records.disclosure_selection_items](10-platform.md#records-disclosure_selection_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4303aa967d53f1f070_fk` | `issuing_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f345efff9bfd72856_fk` | `data_space_id`, `recipient_contact_use_id` | [identity.contact_uses](01-foundation.md#identity-contact_uses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8b2f1eec3dc27218db_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48f169a72aec1bbb07_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_233704679be955c6ef_fk` | `transport_result_code_version_id`, `transport_result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_18ac1748748158ea16_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c5a69d00cb2eb6c346_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_679b446a7164dce319_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ef0095c199eee964e9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7fbe7e526b2ff19a78_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1d5dcf083e66426aaf_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_30d07d5c2d099896a6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_daa15f5a523144f4e9_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_7cea4ad5c57d764d5f_ix` | `data_space_id`, `disclosure_selection_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_selection_item_id |
| `p_6d2b6f6e3cf3eb0d19_ix` | `data_space_id`, `issuing_actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: issuing_actor_id |
| `p_3bdd6852cc8c1ef871_ix` | `data_space_id`, `recipient_contact_use_id`, `id` | false | recipient_contact_use_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: recipient_contact_use_id |
| `p_30b700090d7d621d83_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-upload_sessions"></a>

## `records.upload_sessions`

One bounded intended upload and its result

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RUS`. **Typed context owner:** yes.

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
| `initiated_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `expires_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `declared_media_type` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `declared_size` | `bigint` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `upload_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.upload_sessions; immutable. |
| `upload_state_version_id` | `uuid` | R | Pinned code family records_upload_sessions_upload_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `upload_policy_revision` | `text` | R | Immutable digest/revision of the approved typed upload allowance used for this session; never a client-selected policy bypass. |
| `upload_policy_version_id` | `uuid` | R | `iam.authority_policy_versions`; Published applicable file policy material; current authority checked at initiation and completion. |
| `purpose_code` | `text` | R | Governed allowed file/evidence purpose within the permitted context. |
| `purpose_code_version_id` | `uuid` | R | Pinned file_purpose option version, resolved from a public option reference server-side. |
| `display_filename` | `text` | R | Safe display basename up to 180 characters; sensitive metadata, not storage path/log text. |
| `max_byte_length` | `bigint` | R | Frozen server-authorised ceiling, positive and at most the reviewed technical/provider cap. |
| `allowed_media_types` | `text[]` | R | Frozen approved allowlist; only parser-supported media types, no executable types. |
| `received_byte_length` | `bigint` | R | Confirmed owned byte progress >=0 and <=max_byte_length; initial local progress zero, not browser-trusted completion. |
| `last_activity_at` | `timestamptz(6)` | R | Actual progress/lease activity; not source clinical time. |
| `provider_upload_reference` | `text` | C | Server/broker-only opaque multipart/transport identity when resumable mode is active; not an API input/output. |
| `completion_digest` | `bytea` | C | Server-computed complete SHA-256, exactly 32 bytes; required before a selected final object can be clean. |

### Constraints and transactional guards

- `p_0edfabb786c6190f95_ck` — primary key: id
- `p_810324bcf71efc74f1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0c89f0fec08410b93d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_da4804b283fb320629_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c94f489c18ec754e7b_ck` — guard: CODE: upload_state belongs to records_upload_sessions_upload_state at upload_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f735db332fb003526a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2ec21e9f49305de2fb_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_bad906daafdbbcbde2_ck` — guard: expires_at > initiated_at; declared_size positive within versioned allowed limit; actor/context cannot be reassigned; storage key generated server-side, not path supplied by browser.
- `p_65064ef26d8b0139cc_ck` — check: reference_kind_key = 'records.upload_sessions'
- `p_5fbdb7cceb1e0751e1_ck` — guard: Code upload_state and upload_state_version_id either both null or same published family records_upload_sessions_upload_state; no caller-controlled family.
- `p_88a4f2d4ee3be082a0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_17fa93617018da3c48_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0734889b42f894bd64_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f19ab3c3f9c18fba53_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69bed32846a7962489_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7b97ec421eaef21a5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4828a35a5a95aff351_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04573cc14cf96b0469_ck` — check: initiated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc8aafdb34032ab9cf_ck` — check: expires_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b17c2671caea062c9e_ck` — check: declared_media_type is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_010071989cc6437ce4_ck` — check: upload_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78480e743c9650e045_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e711972e3b0deadb6b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `e_1c304339460a505d6f_ck` — check: max_byte_length > 0; 0 <= received_byte_length <= max_byte_length; frozen policy revision/cap validated by trusted writer.
- `e_afbb8ad22a8187c1a5_ck` — guard: If present exactly 32 bytes; clean/final completion requires full server hash, matching actual provider-owned object/size/current lease. Unknown/lost provider result stays uncertain.
- `e_7ba5ffbaa3081ed0d7_ck` — guard: Lock session for progress/finalisation. At most one selected final file object for this session. Replayed same material returns original; changed material or wrong expected offset/hash fails. No network while holding DB transaction.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6281e8b9bac0ac315f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a2951eb8bfb1ecf02d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d104595e90b77116b0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5fd9b73f54138ef382_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_922817da8edca87c3a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6e24289284ebefdf04_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_294cb2fa7575a3a429_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0fb35c25e04c65b23_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_932644410a8c42e8c7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_638357682569134c93_fk` | `upload_state_version_id`, `upload_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ed1059b7820bdbc0aa_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `e_7fdc8a2eca821e9717_fk` | `data_space_id`, `upload_policy_version_id` | [iam.authority_policy_versions](01-foundation.md#iam-authority_policy_versions) (`data_space_id`, `id`) | Immutable published policy is not deleted; session/public-ID index serves lookup, no extra low-selectivity child index. |
| `e_af4c248839fef14ea4_fk` | `purpose_code_version_id`, `purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no extra per-session code index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f5863246f4a4ab7f4a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e80fa4f625c30bd48e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_959bbea82c60438550_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_cf2f451d8ec1e1fda3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a67a4985ab3b084d09_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_199a741721c67f268c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_92e61ecba876fcc002_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a68a5af83eb61df25c_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_ed08842a1797112e6f_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_1b98efbf2c36f6bc4c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `e_589021a15fc76c1534_ix` | `data_space_id`, `upload_state`, `expires_at`, `id` | false | none | Bounded expired/abandoned-upload cleanup and lease recovery, with evidence/hold/link checks before any provider deletion. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-file_objects"></a>

## `records.file_objects`

One managed object descriptor outside managed storage DDL

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RFO`. **Typed context owner:** yes.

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
| `storage_bucket` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `storage_object_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `byte_length` | `bigint` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `media_type` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `content_hash` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stored_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `lifecycle_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `upload_session_id` | `uuid` | R | `records.upload_sessions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `storage_version_reference` | `text` | R | Immutable storage object/version identity; prevent overwrite/upsert of released content. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.file_objects; immutable. |
| `lifecycle_state_version_id` | `uuid` | R | Pinned code family records_file_objects_lifecycle_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `display_filename` | `text` | R | Approved sensitive display basename; inherited from checked session, never provider key. |

### Constraints and transactional guards

- `p_85206512a2fe22e07d_ck` — primary key: id
- `p_889dc74cd8c339c622_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b54627495508c9fe07_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8ac50f2b1af07d861a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_68b1aebee7c889d8a9_ck` — guard: CODE: lifecycle_state belongs to records_file_objects_lifecycle_state at lifecycle_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6f045f900b1ef92e31_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f59a34f3ed68b8b200_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_37b59ac0396870591c_ck` — guard: Unique (storage_bucket,storage_object_key,storage_version_reference); digest algorithm SHA-256 with 32-byte content_hash, byte_length >= 0 and checked media type. A clean state is required before evidence release.
- `p_45d0b9713033963bc4_ck` — check: reference_kind_key = 'records.file_objects'
- `p_361151dfb9f6091601_ck` — guard: Code lifecycle_state and lifecycle_state_version_id either both null or same published family records_file_objects_lifecycle_state; no caller-controlled family.
- `p_17a5a1c3deed7ec6de_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4c6c6469d4e3c4072f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0b71ac74e51175507d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_edcc5dce994baa7c28_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b934e3e5a785b450ca_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22c37e7970bcfa98d0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c62518bd239aa4e60_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_45ca2b3ca6b9431683_ck` — check: storage_bucket is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67dc9882c664997472_ck` — check: storage_object_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78a3d37cad956f1526_ck` — check: media_type is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_325c5c951b682d8483_ck` — check: stored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_28416f15d1c1a7d712_ck` — check: lifecycle_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70dc353b7e1079e86a_ck` — check: storage_version_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04675efca0f84243b6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d01b15af8e0fbfc8e9_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9d9ad4c0c80f7f8919_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dba2fe513e45becb8e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ca284667bf376fc061_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c602593e91e5d7b335_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_451765ee0f753ee58c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9e53f775af6bb72552_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5e9cc8717e08fa872c_fk` | `data_space_id`, `upload_session_id` | [records.upload_sessions](10-platform.md#records-upload_sessions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b122f06be6cfb2aaea_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6dd719206301be94ec_fk` | `lifecycle_state_version_id`, `lifecycle_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e9dae835174d386b6c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9f7041782e765bee60_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c40e90c70057643a9d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bd99b452e22f9818fa_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2eab4e54432a359957_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_85a0317ef304251ceb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3fd8dd2c90d32b3bc8_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_924aa5604f6a8e7019_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6c243f197565873ef1_ix` | `data_space_id`, `upload_session_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: upload_session_id |
| `p_71c66b548f458c8516_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_85dd658cf68075f7a6_ix` | `storage_bucket`, `storage_object_key`, `storage_version_reference` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |
| `e_2fd1d0103b5c76a0f6_ix` | `data_space_id`, `upload_session_id` | true | none | One selected immutable object per real byte/materialisation session; derived rendition uses its own attributable materialisation session. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-file_checks"></a>

## `records.file_checks`

One integrity/security check of an exact object version

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RFC`. **Typed context owner:** yes.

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
| `check_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `checked_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `engine_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `failure_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `file_object_id` | `uuid` | R | `records.file_objects`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.file_checks; immutable. |
| `check_kind_version_id` | `uuid` | R | Pinned code family records_file_checks_check_kind; code and version either both present or both null. |
| `result_code_version_id` | `uuid` | R | Pinned code family records_file_checks_result_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `check_policy_revision` | `text` | R | Exact required scanner/type/integrity policy revision. |
| `completed_at` | `timestamptz(6)` | C | Required for actual completed local check; source-only timing never invented. |
| `safe_failure_code` | `text` | O | Registered safe failure category only, no raw parser/body/credential diagnostics. |

### Constraints and transactional guards

- `p_21acb465ccb72920a2_ck` — primary key: id
- `p_7d001d26e307021c48_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_32f2944157f9bb0b18_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_df69055ee0c8dddc86_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ef7bb9c0b4d7204220_ck` — guard: CODE: check_kind belongs to records_file_checks_check_kind at check_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_04f092959741e94f15_ck` — guard: CODE: result_code belongs to records_file_checks_result_code at result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e970c665f872acafae_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8aa21ab1bc6212d587_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_598ff9017e98995844_ck` — check: reference_kind_key = 'records.file_checks'
- `p_4dee0e0d4d830546df_ck` — guard: Code check_kind and check_kind_version_id either both null or same published family records_file_checks_check_kind; no caller-controlled family.
- `p_f329260776aa449862_ck` — guard: Code result_code and result_code_version_id either both null or same published family records_file_checks_result_code; no caller-controlled family.
- `p_b35d9b990c25c3d871_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3aada8ca678780a080_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5381a0b318eaf8e459_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dc2c9adfe00251e58f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37d7a94fad5401163d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b0dfc770f97ff6130_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4aa5bcfd4bb43bb1e3_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88bdbbdbcf2e7426ba_ck` — check: check_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d3da82f7c37a16dc0_ck` — check: checked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5c1073a6e9ff87f121_ck` — check: result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e0b79220343e5e5c25_ck` — check: engine_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d4354d2f8b1b0798dc_ck` — check: failure_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88f8537fee4326d046_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d64064081bfdf8e885_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_92e83019617d1670aa_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3b842d4f56ee1b1b8e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_17cf9e0a9857c926d5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7c274b5d0bc8f17c7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b2363150373b401a25_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f3d04e4a7a1fa86745_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c0c3fbf6bd2ca40331_fk` | `data_space_id`, `file_object_id` | [records.file_objects](10-platform.md#records-file_objects) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7d602d4d9e1e1a0367_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_018eb4e573d1425733_fk` | `check_kind_version_id`, `check_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_33648986676979373b_fk` | `result_code_version_id`, `result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a871a644cb8bc644e1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bc2b5d2814b938b9ad_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b7f81687f43c127f6b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a937f123fc840622b4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c253526b87c5728010_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_45c35fb051bbb1d2fb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4dc2745ee9c9407cbd_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2169822525aa7caccd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d186d1964c80288280_ix` | `data_space_id`, `file_object_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: file_object_id |
| `p_4e520fc4cd6bc36835_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-evidence_file_links"></a>

## `records.evidence_file_links`

One exact evidence version backed by a checked object

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `REFL`. **Typed context owner:** yes.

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
| `representation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `linked_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `file_object_id` | `uuid` | R | `records.file_objects`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.evidence_file_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7c4efc75f3b35ac292_ck` — primary key: id
- `p_c4b4d33fcc91c452cc_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_929d205c52b290b8e4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c3e52ba83727aec4a5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_655621827ad2189767_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e4ff9afd31fbc9f76d_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_8e6ffd93833c70df02_ck` — check: reference_kind_key = 'records.evidence_file_links'
- `p_4fe842750ed555587e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_847a07a4980459a09b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c7725b1aa7420195c0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ee87b9ec6c702813f5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6198110705b9edbbd7_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d28446b6c47b748b11_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72daea06eb2f387c2f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_900147c7c50af5489b_ck` — check: representation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1d5e051be682108ee_ck` — check: linked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b318f0ff624c10752_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b51417b35c761ae2f3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6bfa9bc6f49cb5cd41_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a194d92a3ae8288cc9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_947c415c9d10b7a173_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_feb47116d5d0725992_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_09c123844f99fe8dbe_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_51befd201734a39a9d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bb023d8d2041bfdd7_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_86dc0b9f091de06888_fk` | `data_space_id`, `file_object_id` | [records.file_objects](10-platform.md#records-file_objects) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a7af06948307c4c4ce_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dd1f90d239fa4d8067_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_27893d31011bd921af_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_418e64a897725c4093_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bd7a4001efbc2e417a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_aeb8778989de252623_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6f3eb383f361bdaa40_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_84cc0b1be3f73abdf4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a8127f56cf077677dc_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4f2a84801973e359fc_ix` | `data_space_id`, `file_object_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: file_object_id |
| `p_c5de496cf1bc57da28_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_ba11644edd19256be2_ix` | `data_space_id`, `evidence_version_id`, `file_object_id`, `representation_purpose` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-rendition_links"></a>

## `records.rendition_links`

One derived representation of a source object/version

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RRL`. **Typed context owner:** yes.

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
| `transform_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `generated_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `generator_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `derivation_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_file_id` | `uuid` | R | `records.file_objects`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `derived_file_id` | `uuid` | R | `records.file_objects`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.rendition_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_be7c9ccec3c4ff9c42_ck` — primary key: id
- `p_3e6f60a53a95d711ab_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f58d3ae2f6647bc154_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3c480b38f5f3f47086_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_03c9a20cf3e55b98da_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_99e782baf086f9c7e3_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_dd69a09db3dbbed891_ck` — check: reference_kind_key = 'records.rendition_links'
- `p_5c65e4490cae85ae03_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_6686ae7b701601d0f6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_927d6f70da7b699671_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_526af8cf333e0bfeab_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67036922515c514a7c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81014d79bd80109f56_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff6ddc2415560b037d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab337652d0e64ca810_ck` — check: transform_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e78cbf1c747c66e98e_ck` — check: generated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_33a92f1248aa53b717_ck` — check: generator_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cee99259abf9349946_ck` — check: derivation_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7275d9158a3410232d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2121e7827c86129737_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_42ceacc78f908aeb4b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_280054419dc172e9aa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16940be46b6e2214bc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_06cbe85c82661b8a80_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_765ace8accb0912c49_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02c166fbad74b5ae43_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_645f4d46b8bccc32f8_fk` | `data_space_id`, `source_file_id` | [records.file_objects](10-platform.md#records-file_objects) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_57964a487e68c7a1c7_fk` | `data_space_id`, `derived_file_id` | [records.file_objects](10-platform.md#records-file_objects) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82c618715939036238_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ec81ab25ba71ec0178_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f24e671cbf4e6c0c27_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_abcb247cbc5674685d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d0e173a1f8f34884a8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_11f136888e23a6a33a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5369c7de709ec316b3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9a398767894a454e31_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2df6e612143bc6bcd4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_478e04f435f0d9e838_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_82c1f61126a8989707_ix` | `data_space_id`, `source_file_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_file_id |
| `p_1f496eaec52b110836_ix` | `data_space_id`, `derived_file_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: derived_file_id |
| `p_0019160fbf96489e6c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_d61e64310e49ad8830_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-retention_rules"></a>

## `records.retention_rules`

One sourced purpose/jurisdiction-scoped retention rule revision

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RRR`. **Typed context owner:** yes.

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
| `rule_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `timing_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_duration_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.retention_rules; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b6c21fb07dddc90d28_ck` — primary key: id
- `p_32a483d308b01e5a35_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8debcebe825fc205b0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_351c6bdebc81c55717_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_76fb2061f07aca8866_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_eb9c14ffea37af6b7d_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_b5260ba045ab347b46_ck` — check: reference_kind_key = 'records.retention_rules'
- `p_672a5913032dea9162_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_be98090ac6e92a07a8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1a46eaae4cf3f23dfe_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_576fd8576f18c13bea_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e32005c160e5d50ec9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbb160f2ab2c81f215_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_23e1e469a79f1af505_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04b487320a3dc80636_ck` — check: rule_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3d93652423b7bbedd_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_42a2aab2e6c0fbee8e_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7499480677d40d9ac6_ck` — check: timing_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4bc1e4babedecff324_ck` — check: source_duration_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97e0a7cbf894a5fc23_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fad9a8a94f1f1e3baa_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cfdbbc1b96d214f745_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e803174fb59c8915b1_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f98468b6343f0270e7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c3ecfbb3391b943bb1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e264f123a19a4069b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c330e1c446564c5c71_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7d9d6ba291b90ee3e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_923ade9337bbc94bda_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0bb315ccee1b4e2b70_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8a44f74c09aa621148_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_29aaeaae066b6949bf_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ed6d4f89b4d7a64044_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b243ed76ce572fd5e6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0a21b767dedcfdd3c6_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a8395e411e3652bb1b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5e0f8ab0a2648544c6_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c074899550313371c4_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_15748cf284a5cd7d78_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_663935c163b37a5e9b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-record_holds"></a>

## `records.record_holds`

One effective retention/disposition hold

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RRH`. **Typed context owner:** yes.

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
| `hold_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `imposed_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `released_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `basis_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.record_holds; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_0e170a577a42f155a9_ck` — primary key: id
- `p_c9753174bee1caddb9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ede41bd040f3010250_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_aa53dc272b5a732bc4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_799c2e96c291030538_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_43b9d4bd057f1bc156_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_3c0e81a1ae34119ee4_ck` — check: reference_kind_key = 'records.record_holds'
- `p_4ce071940e1a742313_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_813e7f64cd09af3473_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f1a17c7ca04f7772b7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0dfc5f1174e13c39c3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a50c9e4541ce375fdf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b49d17c7c2a563962_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a8a3638e2e9a04491_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48864e6681983b7c68_ck` — check: hold_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_004d2a9a37244ef4a3_ck` — check: imposed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7b4bda8d88feca2fb3_ck` — check: released_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fa9bfd08495bdc7890_ck` — check: basis_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a8ddff62831955fec5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffd2a678199acc0b74_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6d66f02cf1f5fb286e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_55b00a6bdfc7ce0cad_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_32034e2698322cb807_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ddcd7bce00aa9d551_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7c5e98da25594c4df5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_463cda5236a62e6bc7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_44f313ca90b5a76a51_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff71b37ed424601787_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_43bd35a2c80b270919_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ecae0e30249455c6b3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_cfa3d40c3939b59c0d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_bf7efa83e13beacdcd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_821c85eaa963b031c7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ab5ca0edfd6d154abb_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d0fe252120e634b4df_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1730b94c9151bf78af_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1d5c6191d19a5f5ece_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_88ec8b0b11e525fbf9_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_037ab36033225c269c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_51c9277dd9c5f58051_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disposition_events"></a>

## `records.disposition_events`

One proposed/approved/executed disposal scope and evidence

**Ownership:** business. **Coverage:** C42. **Specification wave:** W1. **Registered public-ID kind:** `RDE`. **Typed context owner:** yes.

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
| `disposition_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `proposed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `approved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `executed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `rule_id` | `uuid` | O | `records.retention_rules`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_request_id` | `uuid` | O | `iam.authority_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disposition_events; immutable. |
| `disposition_kind_version_id` | `uuid` | R | Pinned code family records_disposition_events_disposition_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_fa08f13aeee6689951_ck` — primary key: id
- `p_a30fb9b39400405f50_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3b40b42196144544f4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7dec719635bd3c6797_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ab8526391a4d5fee06_ck` — guard: CODE: disposition_kind belongs to records_disposition_events_disposition_kind at disposition_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cdc621e14994288efd_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_703f351565d49f92dc_ck` — guard: File object identity is immutable; release requires passed exact-object checks. No overwrite/upsert of released evidence. Rendition links no self/cycle. Retention/hold/disposition checked before any destructive action; narrative evidence needs no fake object.
- `p_b3dfe9389a1a4a4918_ck` — check: reference_kind_key = 'records.disposition_events'
- `p_faed93743be474c23c_ck` — guard: Code disposition_kind and disposition_kind_version_id either both null or same published family records_disposition_events_disposition_kind; no caller-controlled family.
- `p_8d8e455cf25ec9770d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3189729b22ba0816bc_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_703b8f703209873cd8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b1a007c191d208e78e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0afe0782ae0574fd7d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_722ebd93f8e40a40c3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a0ed5e28a68e4e1b9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4270348bee9dcdce86_ck` — check: disposition_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce983c7189417b8a96_ck` — check: proposed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6978df9bef3b7e6928_ck` — check: approved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f12dd8e7aebe376213_ck` — check: executed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7c7c49af8a825590b9_ck` — check: result_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59cd3f060c68cb3daf_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a78e257f2a476e8e3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0e5a8f5b0c11f33e75_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_51f80395151cee4ae7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_672b3ca039815c4521_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_290c3ee52ac5c121a4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c1f27723c352e2553_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3dcf29e1274b0ed666_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f0bd80138baa7285ab_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_63f082b5d08e547e3f_fk` | `data_space_id`, `rule_id` | [records.retention_rules](10-platform.md#records-retention_rules) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0d5031d2e6cdfd143_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1c71a92689e613da6a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb3ccc5b8285ca2efe_fk` | `disposition_kind_version_id`, `disposition_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7d8072189b8b5ccbef_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_711b2ffb8ac91a1340_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_18a5da7ee7704bd104_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_06012d632a4ed58a5d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1fd79245507cc5b6f8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_708956af91197d8c8b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1ba146b88e7b730706_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_371848a5cfc604410b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_baaca8deaa7eaf77d4_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_bc0bfd6b98a9d6daa0_ix` | `data_space_id`, `rule_id`, `id` | false | rule_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: rule_id |
| `p_9050cb923e2a644229_ix` | `data_space_id`, `authority_request_id`, `id` | false | authority_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_f67a7e167e29dc76e4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-consent_decisions"></a>

## `records.consent_decisions`

One source-attributed purpose/scope decision or refusal revision

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RCD`. **Typed context owner:** yes.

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
| `consent_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `subject_capacity_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `care_decision_id` | `uuid` | O | `clinical.scoped_care_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.consent_decisions; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family records_consent_decisions_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7e7f8e8498be00c85c_ck` — primary key: id
- `p_30ddc55e4f49c6cb39_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3b5a0ab65a6ceef348_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3e30c1939acef8c3b1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3d1d9c288eb1feb7b2_ck` — guard: CODE: decision_kind belongs to records_consent_decisions_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bbfa8e9794add13fc7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bf62a2788fab7e4a8b_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_415136752a0ce76647_ck` — check: reference_kind_key = 'records.consent_decisions'
- `p_52c935bd81ff07991c_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family records_consent_decisions_decision_kind; no caller-controlled family.
- `p_ae9026802b279d22f0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1fefcd746b3c315b84_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ab01859a1d0210ca89_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5fe47206b56546696c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_073dca931ec3f7c963_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae407f71ebdb3da7a1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_adef0eb6c417798cbb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e579441d49e4290387_ck` — check: consent_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de365568e5b3fe2ac6_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a6dde88aee04e4927_ck` — check: recorded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e9b3fcdd8188b1cab6_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_33568f4876f2d9efd7_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_21e0f07010a3d5c795_ck` — check: subject_capacity_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_af9677eaf984628a8e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c686cbb79dd12a0f79_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a065d06a7945f7ad2_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_14c0ec42bfa1e75573_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dbcff733ab82132a6f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e706752b694de4794f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ce829df59dbe05eb76_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3733e26e4264fbc9d7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9ecb0cf9dfc7b3096f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5f50f9df8cf71e71b_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_72f0109645784e1f8d_fk` | `data_space_id`, `care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d74c35abd4be98e44e_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cce39dc088bbfa99da_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a7f1a908e5eff9acaf_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a2a6ecc6d93cca1f53_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8150a25c22e929aa04_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ad531af5631da01930_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9cadb83aa229cc8c74_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e12a319386d5b17442_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9c8ef446e83dfc92d6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9d2ec0e020b500cb55_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9a4686104e40b62f65_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6676df8f076fba0f7b_ix` | `data_space_id`, `care_decision_id`, `id` | false | care_decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: care_decision_id |
| `p_e8fb7ab64543b80220_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_481cf1a74f6c55ce7b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_9509f4d3146fd69e5d_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-redaction_versions"></a>

## `records.redaction_versions`

One reviewed redacted derivative and selection basis

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RRV`. **Typed context owner:** yes.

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
| `redaction_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prepared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `excluded_portions_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_evidence_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `redacted_evidence_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `disclosure_request_id` | `uuid` | O | `records.disclosure_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.redaction_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7bd30cae290c8ad75c_ck` — primary key: id
- `p_a0d51513141d1e3ad9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b12cb169fa9f078512_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_084174ac5f1acdd981_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c9d7ad42d53a1960c6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d28a3b64af334002f5_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_a92d5b8ffc81caa130_ck` — check: reference_kind_key = 'records.redaction_versions'
- `p_16aa83364d08eb21fa_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7ffde68e3b069a4d78_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_53e5c8befa05ef8e88_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dc61b4fc9c8307ca8b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d68f81b59200bdb72_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c9ce46732eb275ee6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a4381dff19132761b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b604087750930853e_ck` — check: redaction_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d4ced8a3a61a8db5d_ck` — check: prepared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f3220da6ccdbe578c_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_63e5840c3ad1ffe50f_ck` — check: excluded_portions_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6d07294532fa67693_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5957ef1310b321acd_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_250e408aec85384fe4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_14581122f22f7b1ac5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19c6b13e078ab43887_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2206de77038ce2653d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f19e7e5f0aa2eee37_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c9afe2d1fd310b0c6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f4527eeffbf18349a_fk` | `data_space_id`, `source_evidence_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b642cc58809301c0ef_fk` | `data_space_id`, `redacted_evidence_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7e57124d63c3f43515_fk` | `data_space_id`, `disclosure_request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9b1c40591b0a7e6d61_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3c1ba23412a90ece14_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3a763a14d0ccf96b51_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4f10d2fd49504f192e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_000b75a2010c0318a0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ce351dad0b63527c0d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_920fa2b2682e6b9c91_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9b355c4a7852070d27_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_971c3bf9cae627c72a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_49a0fadb25d2899b68_ix` | `data_space_id`, `source_evidence_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_id |
| `p_ff5502609cab9b3859_ix` | `data_space_id`, `redacted_evidence_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: redacted_evidence_id |
| `p_5918733386540bd5da_ix` | `data_space_id`, `disclosure_request_id`, `id` | false | disclosure_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_request_id |
| `p_cbb0c2daef22c89f85_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-external_receipts"></a>

## `records.external_receipts`

One received record packet/version from an independent issuer

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RER`. **Typed context owner:** yes.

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
| `sender_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receipt_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | O | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `source_association_id` | `uuid` | O | `identity.source_associations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.external_receipts; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_5dea038a47e3fd1d5b_ck` — primary key: id
- `p_2ddd7fc336a7bd82bd_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7aec85fde9bec060bd_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_fed55167d977d817c2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_63c258d8c985a27613_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d77c6ce7194bbd886b_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_d0e3279e8a85377944_ck` — check: reference_kind_key = 'records.external_receipts'
- `p_1ab83ca8a65c2a3ea5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9cac97d5f172090cf7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc262ef338ed5c186d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_281fe7304dd3eb2ca8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f3bad49e780dd4036_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d3ccb6075d353bdc59_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9f245838e6db89f7b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d83dc00a8cc395ffe6_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2925364af9ca319a04_ck` — check: sender_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4202cee2eed566a740_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22e7ef787dd1d6d458_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d9fc4a56f4d488255_ck` — check: receipt_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4b8fc184011b44486e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f58333aae93193f08e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e613a622a2dfa6fe5c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_47603c17396d24da5e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_79077fe8504dc6dab5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8ce77e216fe6ad68b1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_76080f0c3759ecc085_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_731efddea0e59540a0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f2b618d8e1bb16aafd_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62299dc9376f221294_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_199ae8f67c42573af4_fk` | `data_space_id`, `source_association_id` | [identity.source_associations](02-patient-access.md#identity-source_associations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a4c51924615f96edd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b2111b6c6ee177e629_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b1493b5eec00ee1e56_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_dd2fad93911b2b43f4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_cf713ae1640c1575e7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_166b5dd67df8b54687_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_cdb9e77a53c44be94f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_16c56b9c21c5d9cd22_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2e59e0e91d15852716_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d1af591eb448a69c0a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_b4443fba4b95d057ca_ix` | `data_space_id`, `source_association_id`, `id` | false | source_association_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_association_id |
| `p_c0aad85b7ab09551b3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_670b74d7cbc5afad8b_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-connections"></a>

## `integration.connections`

One configured partner/source channel and allowed scope

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `ICC`. **Typed context owner:** yes.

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
| `connection_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `external_issuer` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `environment_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `secret_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `agreement_version_id` | `uuid` | O | `commercial.partner_agreement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.connections; immutable. |
| `connection_kind_version_id` | `uuid` | R | Pinned code family integration_connections_connection_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6385f54a85d2f4c10b_ck` — primary key: id
- `p_b3dcf24fac71ed8214_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_df370d2aa11bbdf349_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bfa97d60551d964bd4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8d92124ac757a62d3c_ck` — guard: CODE: connection_kind belongs to integration_connections_connection_kind at connection_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8d811f5f93ac32d330_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d3597e9957a368c0cb_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_e1fd260cf4d96a3d3b_ck` — check: reference_kind_key = 'integration.connections'
- `p_a9f65d7ef141766b07_ck` — guard: Code connection_kind and connection_kind_version_id either both null or same published family integration_connections_connection_kind; no caller-controlled family.
- `p_1a66e53419d7b1d8fc_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_34f9472b09dd1028e9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_100ff027b95ca14d0d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e013ba278b12b9c19e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6541b9c4ca0b506e15_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c4a76cdf8b002a2eb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f95bc1d0881b095eb8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e58e925a41daee43a_ck` — check: connection_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8baf54957c653603b_ck` — check: external_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca1f4d8d38caf87398_ck` — check: environment_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ffaaccede324b8b72_ck` — check: secret_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9b0ca4254ea1a3d1fe_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e5841b01a8cebc3be4_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0959d98284aa5c5094_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_39d435832fc9ed8977_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c1fbdb15562651200_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f30e0cb0e199d87e89_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0f1e4b945acb4e9ea0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e686c4720dce21683f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f5d5f51cb7b41f5b9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe4dbee43afb407efb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ad3be2919420418191_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7c8537c061ef6d6fa0_fk` | `data_space_id`, `party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6ef48298b7d82657c8_fk` | `data_space_id`, `agreement_version_id` | [commercial.partner_agreement_versions](01-foundation.md#commercial-partner_agreement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0377d93b4ceab0265e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_323a79b37ee3c05ac1_fk` | `connection_kind_version_id`, `connection_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8723a24d57f76cdf04_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b7900e307fb917fecf_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_bc8009734782434054_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_12d49fb6891588858e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_648d726b7a0ef0b7c8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ced607e07815ec7b88_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2ac8928bae6f096573_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3c004fedfa4f78338a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3560972059b8848554_ix` | `data_space_id`, `party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: party_id |
| `p_9b631561b4c0fcb58f_ix` | `data_space_id`, `agreement_version_id`, `id` | false | agreement_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_version_id |
| `p_65580599b5eafd1394_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-operation_attempts"></a>

## `integration.operation_attempts`

One actual local/external execution attempt

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IOA`. **Typed context owner:** yes.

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
| `attempt_number` | `bigint` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_digest` | `bytea` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `uncertainty_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `operation_id` | `uuid` | R | `platform.logical_operations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `connection_id` | `uuid` | O | `integration.connections`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `lease_owner` | `uuid` | C | `iam.actors`; Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `lease_token` | `uuid` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `lease_expires_at` | `timestamptz(6)` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `next_attempt_at` | `timestamptz(6)` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.operation_attempts; immutable. |
| `delivery_state_version_id` | `uuid` | R | Pinned code family integration_operation_attempts_delivery_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `provider_request_reference` | `text` | O | Broker-only source request/transport reference; no secret/value in operational logs. |
| `acknowledged_byte_length` | `bigint` | C | Known confirmed transport byte count, never inferred from a lost response. |

### Constraints and transactional guards

- `p_6ab84fc32fbc30e451_ck` — primary key: id
- `p_6524fcadd7066a32ad_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f731be67f6002a84a3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_62e95201952e1ec15b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c3496a223ea617a120_ck` — guard: CODE: delivery_state belongs to integration_operation_attempts_delivery_state at delivery_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_53a74313935c4afdab_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0ba1fca66650f11fc9_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_1dcc6daeadd07825cc_ck` — check: reference_kind_key = 'integration.operation_attempts'
- `p_9b1c2b8a51038b928d_ck` — guard: Code delivery_state and delivery_state_version_id either both null or same published family integration_operation_attempts_delivery_state; no caller-controlled family.
- `p_ae81214870eda42182_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_99462006a3e2585f69_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4212436a98b71b9499_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c34b6850a895c31558_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d348f1dab93b1e41c8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_341b40460c24a09eb4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_31eeb653578ed91565_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50775c38d16aded835_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_171d338ed3134c17fc_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_484303fab8c7827131_ck` — check: delivery_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da2e896eaaf6e33247_ck` — check: uncertainty_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a144e993510c3e54ef_ck` — check: lease_expires_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_39d8f10f4dd9cc2455_ck` — check: next_attempt_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0b0b5a10216165f31d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_029c174991911faff8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9e475b1dbc5f0b68a0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1c79d22133369c1e12_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_929c286b3555c1c2c3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5bdd017220b25934ee_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f53a9262159733e776_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bf345158678f16914b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b9ea130a3eb4253fca_fk` | `operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_480b535ef16c32bf8a_fk` | `data_space_id`, `connection_id` | [integration.connections](10-platform.md#integration-connections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6d817f43b17d150f22_fk` | `lease_owner` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_293555ca95ff66668b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa30f221263307787e_fk` | `delivery_state_version_id`, `delivery_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2320f57194b6ce2ab9_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_7332f048b441a8189e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_457c8534092bcbc6d9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c87b7d0503be9159a9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_76b8e262d6980c5d58_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e1e4572df5af189d15_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f9a3deda815f0b0d0d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5566ee0024b6f8c4ae_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_916b19c6c38894af00_ix` | `data_space_id`, `connection_id`, `id` | false | connection_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: connection_id |
| `p_47e3d98c4b339280fa_ix` | `data_space_id`, `lease_owner`, `id` | false | lease_owner IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: lease_owner |
| `p_ef342471af280315cd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_48bf7ac1d4c43dfee0_ix` | `data_space_id`, `delivery_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |
| `p_71d985ebd172888e56_ix` | `data_space_id`, `operation_id`, `attempt_number` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-outbox_items"></a>

## `integration.outbox_items`

One durable intended side effect for an exact payload/version

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IOI`. **Typed context owner:** yes.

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
| `payload_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payload_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `queued_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `not_before_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `operation_id` | `uuid` | R | `platform.logical_operations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `context_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `connection_id` | `uuid` | R | `integration.connections`; Declared intended partner/receiver. |
| `lease_owner` | `uuid` | C | `iam.actors`; Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `lease_token` | `uuid` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `lease_expires_at` | `timestamptz(6)` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `next_attempt_at` | `timestamptz(6)` | C | Lease tuple all set while owned; expiry/token checked before effect; owner is the actual local actor. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.outbox_items; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family integration_outbox_items_event_kind; code and version either both present or both null. |
| `delivery_state_version_id` | `uuid` | R | Pinned code family integration_outbox_items_delivery_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_89bea41ad93e50cb53_ck` — primary key: id
- `p_a7966fdc94e778cf2c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0c0e405a29e7a349b1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b26ed31b04254d3064_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_171e36322991982291_ck` — guard: CODE: event_kind belongs to integration_outbox_items_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_420db80761dc6f6ae4_ck` — guard: CODE: delivery_state belongs to integration_outbox_items_delivery_state at delivery_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2de6c01441e0bd49d8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d914077e00bacb35a9_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_e11e694f670f70ce93_ck` — check: reference_kind_key = 'integration.outbox_items'
- `p_2da0805d6e9dfd7b00_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family integration_outbox_items_event_kind; no caller-controlled family.
- `p_e08b6961f3c79b7fe6_ck` — guard: Code delivery_state and delivery_state_version_id either both null or same published family integration_outbox_items_delivery_state; no caller-controlled family.
- `p_184428396847957c4d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bb03279386d2bc747c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9ff2084a80067f53d2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_48cf8cb895187151a0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c6002b8cda4c36c45f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b720b9c610bccefdf5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29c61ab92ff16690bd_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_774ecd20f5fbdfa23e_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d7e23050f16d57c46_ck` — check: payload_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef7550e897a773f512_ck` — check: queued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c442e42eff8cb19f55_ck` — check: not_before_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5cf952c76401275941_ck` — check: delivery_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7df5c11947dea8bd25_ck` — check: lease_expires_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_674e09330fe2d4b463_ck` — check: next_attempt_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c39825d21ab4635af3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a3e2e8b74a3e93eebe_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c77927c587b1f7c66a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c6f65f20b1c7ed2aee_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_313a9f344dd2d1585d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_04689aad32982a9ef1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_206f6b9d367e4620c5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8d7bc78f208494adcb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c0212e67c49977bcf_fk` | `operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c0b9fd7ae5b690e2b3_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c1b3c35571010ca42e_fk` | `data_space_id`, `connection_id` | [integration.connections](10-platform.md#integration-connections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6dcff8d7b09d420232_fk` | `lease_owner` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_088fb4ffbf6d9c2ddf_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12120adc6b9dea6637_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_04597811f6608fa428_fk` | `delivery_state_version_id`, `delivery_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_40fae180317859a7a6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_857f0a1707d61c0700_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_78947e725a1de5ef65_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8fa87b4a615b3ef3df_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b6df96aff39574f360_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c9684a33c594678e41_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cf7460d4504c84aca3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8f8738178a08e416d5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_066782dcd9cdaa4c51_ix` | `data_space_id`, `operation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: operation_id |
| `p_5931d713325b9e728c_ix` | `data_space_id`, `context_reference_id`, `id` | false | context_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_007cc8d636550a3a23_ix` | `data_space_id`, `connection_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: connection_id |
| `p_d18a9abbac00872108_ix` | `data_space_id`, `lease_owner`, `id` | false | lease_owner IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: lease_owner |
| `p_ee858cd48be56eaa34_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_b40b213977df17df9f_ix` | `data_space_id`, `delivery_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |
| `p_383dd81a19fe46613e_ix` | `data_space_id`, `delivery_state`, `not_before_at`, `id` | false | none | Bounded worker claim order |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-inbox_receipts"></a>

## `integration.inbox_receipts`

One received partner message with replay identity

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IIR`. **Typed context owner:** yes.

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
| `external_message_id` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `received_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payload_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `processing_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `connection_id` | `uuid` | R | `integration.connections`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `replay_key` | `text` | R | Canonical source-specific message identity, not universally payload hash. |
| `replay_basis` | `text` | R | Explains supplied message ID or reviewed source-specific identity. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.inbox_receipts; immutable. |
| `processing_state_version_id` | `uuid` | R | Pinned code family integration_inbox_receipts_processing_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_cdabc63d3d6ca645bd_ck` — primary key: id
- `p_73a2d033d7f574e735_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_259008e86a551bcaf6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6ed14b4c07a12cc19c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c6bd55b56c8e5ba98c_ck` — guard: CODE: processing_state belongs to integration_inbox_receipts_processing_state at processing_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_791931a4db3dbc51fe_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_88d85cf0f6b479eebe_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_044186a2d03c8ccebe_ck` — guard: Unique (data_space_id,connection_id,replay_key). If external_message_id supplied the replay basis must record its issuer identity; equal payload can be distinct legitimate messages.
- `p_fd5c61a54163866cec_ck` — check: reference_kind_key = 'integration.inbox_receipts'
- `p_c4d2337e441f60d601_ck` — guard: Code processing_state and processing_state_version_id either both null or same published family integration_inbox_receipts_processing_state; no caller-controlled family.
- `p_1735ef489095b54c09_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_72ade62ddb5a33e888_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b4f5afed67784c8c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a8998ae2686d292d03_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc8d9ddc04f689dc0b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd87e5bd20b2136236_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a8782b01f43d9d143_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51359c471f67e33a9c_ck` — check: external_message_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e4e8732794b594030d_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2c3530fe234c9096ab_ck` — check: processing_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_054cde72b68e8150f4_ck` — check: replay_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef92ebc190468371c1_ck` — check: replay_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0269f80aed35a54e4a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b658be4662823e2c6a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2cc0951e2d21b066ec_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2557ab50f76cc569ac_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2da62d01d4eb160df7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_73a644ac9fde1404f3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c47c00e19129623d4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bd35259009dd5fd1c4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33d8c3fda0a09c4d36_fk` | `data_space_id`, `connection_id` | [integration.connections](10-platform.md#integration-connections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_53a39f4361e22b1ceb_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_864a64d6106710ff0f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b2a169e1d29039766d_fk` | `processing_state_version_id`, `processing_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_376f5ace31b237bfd8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d32f69d04f9a526aee_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fcef9240e6ce489e44_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a012fc8bb893dd5d0e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_10e673555ddc19f4a0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_31d614fabca86b9825_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f5fdb84547d928a683_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_fb4d4757d23d569045_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2ec09321149a8b6b05_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e301134619002dd4b9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_e50a6998a1be6e9662_ix` | `data_space_id`, `processing_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |
| `p_0078ef0cccc885109c_ix` | `data_space_id`, `connection_id`, `replay_key` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-reconciliation_cases"></a>

## `integration.reconciliation_cases`

One unresolved external/local effect comparison

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IRC`. **Typed context owner:** yes.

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
| `reconciliation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `external_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `finding_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `attempt_id` | `uuid` | R | `integration.operation_attempts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.reconciliation_cases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b8f63ded22430d503c_ck` — primary key: id
- `p_f62a66b84f0749f0ba_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_aee60c34fa0d8fa0be_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_776176c565633a4fa7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d233d50915891a14b4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9cd860b82cea1b5dc1_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_95261090f934e0cb9c_ck` — check: reference_kind_key = 'integration.reconciliation_cases'
- `p_ac4a6627b6810038a2_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4334ebee39f156e7dd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd27d92674c52c006c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cd6f9579a6f03ce32e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e38012facc7ee1165_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f73f6e7c870fcde3c4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8f611d378bb94b7ab9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5115d0c26b4c8b70a3_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_120578b8662f5928d7_ck` — check: reconciliation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b2b89a7e651412fbe6_ck` — check: external_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72b82c70d241d88791_ck` — check: finding_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f8c851f9be79bd1ad5_ck` — check: resolution_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7653b904ae93113cd_ck` — check: resolved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f92131106f4f2b2821_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0acc44ae617489fd3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3e987153f31a7603e8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de9c1790aa195ea6c8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e140cb3b0818bd1b36_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f4b88fcedf0e38b166_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bca98bf82d79c9c7f2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d88a4cc77c5a5bfee_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5c9ccebc13f38eee3d_fk` | `data_space_id`, `attempt_id` | [integration.operation_attempts](10-platform.md#integration-operation_attempts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_13973baab1b00d324c_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c8f29688fcb097fba8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44ef071f00a0d76ef4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_80f400eb04195874d1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a8006c8095a2bf1639_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2377f0a28d0ee6e5c1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3596c897ff92ac49bf_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6f0edd739105181243_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1505bcb6d6d5042105_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_739961c992ddf9af7e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_773c74ea2739d98945_ix` | `data_space_id`, `attempt_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: attempt_id |
| `p_f329d93544f20fb5e5_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_09b6a160bd2f8da146_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-mapping_versions"></a>

## `integration.mapping_versions`

One source-field/identifier mapping revision

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IMV`. **Typed context owner:** yes.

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
| `source_format` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `mapping_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `connection_id` | `uuid` | R | `integration.connections`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.mapping_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_74fa66cb15e950c9bf_ck` — primary key: id
- `p_b00fce92acac9dcb64_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_594d3d66761e0a5860_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2bd4d34fcec7d70ff1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ea8f70f93e4925d7a1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_508d4e8378016fb87b_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_39be2d5827b47a71e2_ck` — check: reference_kind_key = 'integration.mapping_versions'
- `p_7d3698693d5c686a73_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3f3a61882ac8ad2ed3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eb29536547abfc0268_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_51ad2a9149565ebe60_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad9ce3a9ccc1895358_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbd19bd62d01b5b1f8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9017d66460ed8fc779_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b330ac0621e0f0eb2_ck` — check: source_format is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f3f9e06a62882f887c_ck` — check: source_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1da559b6ecc226960_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8eb110d56612b5e4f1_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b0e6de4dcb22c39817_ck` — check: mapping_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce07ea99b6f72819b0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bd35e6837c94db212d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c3866f5aad3098c15_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f2225c241278a85133_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5bc356cecd44b32a17_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d08dc225ead7facb92_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6284f61693ecd3b2a9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4fb4d65294fd39bbeb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1832dda3fb04457d73_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a4c77211f40487c52e_fk` | `data_space_id`, `connection_id` | [integration.connections](10-platform.md#integration-connections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e8cc59c16c5915109b_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_74d430e556e3eb23d8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ba89a5eadba5c8825_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_dcef7e372f3e17da62_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_398e27eb9357ec040f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5b6075a13b05642e2a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_40e2a93f7343373201_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0ad975b6b48401ae4f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1cc3b8017fbb88aa88_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_012275c1bce71927ff_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6cf8c44381fa488252_ix` | `data_space_id`, `connection_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: connection_id |
| `p_0bfcb2d3054877ada2_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_def3e6feee25887453_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-intake_batches"></a>

## `integration.intake_batches`

One bounded external intake/re-entry batch

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `IIB`. **Typed context owner:** yes.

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
| `received_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_batch_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `processing_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_control_total` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `mapping_version_id` | `uuid` | R | `integration.mapping_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.intake_batches; immutable. |
| `processing_state_version_id` | `uuid` | R | Pinned code family integration_intake_batches_processing_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f5bb2d0ee319fbd936_ck` — primary key: id
- `p_54442da00fea3db32c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9ef20559eb54eef3d8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a146f0a94863de17c8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_44dd067203e74c7bf0_ck` — guard: CODE: processing_state belongs to integration_intake_batches_processing_state at processing_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c2c51d089185b934bc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0be3bee0e35056d045_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_9615c2b30c039d297e_ck` — check: reference_kind_key = 'integration.intake_batches'
- `p_c3a8b9479bd8042bc7_ck` — guard: Code processing_state and processing_state_version_id either both null or same published family integration_intake_batches_processing_state; no caller-controlled family.
- `p_d91d0fd339c96f48ed_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5c2e6513efbfc3cbc6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c27cbd0cbe56a0de02_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_049460dfb51fd2ef8c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29787252612448a2b0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40b7bfd0a22ceac859_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51efca509b99a37fcc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_890f2b0550219ca7bf_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_71daafcf0bb4c79eb5_ck` — check: source_batch_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c698df3940be8588d2_ck` — check: processing_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_788fb27b4ceeeb8f1d_ck` — check: source_control_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_b1d7372cfe8ef5f4ef_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a19329c132928f91da_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2a1fda15cdb97603b7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_07421a095898c9413a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ae23bd6c44cc78cfba_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0934f410141ff5dd8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eeb31044b93eb3abcb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_79deceadaac9d67a45_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5295b89b18e48ed902_fk` | `data_space_id`, `mapping_version_id` | [integration.mapping_versions](10-platform.md#integration-mapping_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_19d07315be2a4d763f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee49be59c063b76ae9_fk` | `processing_state_version_id`, `processing_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_02296af068deb03eb7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0f6ffc64bbb94e79bd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0b626e2fe731379fd8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a0b02b1e17be124cc6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3f97c8b2c6b18e6599_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_cb031c6d31bf280040_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4f10fca348d2867459_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2123547afa728ad250_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_00e2381776e900c121_ix` | `data_space_id`, `mapping_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: mapping_version_id |
| `p_220bcb57ff2651e771_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_4ff8d66bd4dd69824d_ix` | `data_space_id`, `processing_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="integration-intake_items"></a>

## `integration.intake_items`

One source record/row processing outcome and accountable correction

**Ownership:** business. **Coverage:** C44. **Specification wave:** W1. **Registered public-ID kind:** `III`. **Typed context owner:** yes.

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
| `source_row_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `validation_result` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `error_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `batch_id` | `uuid` | R | `integration.intake_batches`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `context_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals integration.intake_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2a31df591ede1e6035_ck` — primary key: id
- `p_8172e5a98a8029a1b3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7b3c2d55e287c428b3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ac2bada99cff6b8a6f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f768cf9d480fd11db6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5eb795f29f06ea8a60_ck` — guard: Logical operation/digest reuse is consistent; attempt number unique per operation. Lease token/current owner/expiry required before worker completion. Inbox dedup identity source-specific, not universal digest. Uncertain remote acceptance reconciles before retry without partner idempotency. Intake replay compares exact source identity/control totals.
- `p_4165195bbf931d7c6a_ck` — check: reference_kind_key = 'integration.intake_items'
- `p_ec5cbacc123a8fd58e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2faa39bc7cdf72436f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8145a74d19910c239c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ceb218669731bbab51_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db8768a682e2bc689f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6609bf3d8513312129_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4edf3f2bf0a02a90f6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb66801bf6f7f204c7_ck` — check: source_row_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aeabbe9c0907c22a42_ck` — check: validation_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d1bff07aecacc09ac_ck` — check: error_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_314a7c36e091e9d04d_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e1a88acdc845bf49b1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e9529fec1692a72250_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cc7e39c6571a647061_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_863566fdf66e43d9fa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d17cbe0536b5d33a4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3a60f0af7e475c35e0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9c98d4fdf6d800a42f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_55e563a97c9733ad86_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab51271142b4c1992a_fk` | `data_space_id`, `batch_id` | [integration.intake_batches](10-platform.md#integration-intake_batches) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f8b16c46da06d5f14_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4fb18cb2c2d12dd82b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34b7b352081f16e375_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e29045631b8110d70f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_bb78c2022f514ff5c4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5f51d8db72b616777c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_691fcdcd867e575e7a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4768fd00e23a3b488b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_66818f058fd2be82d5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e188753fbdcbb29d32_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_32ca8dd8e9aea451db_ix` | `data_space_id`, `batch_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: batch_id |
| `p_796ca9ca3d9b9d5867_ix` | `data_space_id`, `context_reference_id`, `id` | false | context_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_a24fbe44a9feebcf05_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workflow-definition_versions"></a>

## `workflow.definition_versions`

One domain/action lifecycle configuration revision

**Ownership:** business. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `WDV`. **Typed context owner:** yes.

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
| `domain_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `configuration_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `published_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `code_set_version_id` | `uuid` | O | `reference.code_set_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workflow.definition_versions; immutable. |
| `domain_kind_version_id` | `uuid` | R | Pinned code family workflow_definition_versions_domain_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4cdaa85be913adde26_ck` — primary key: id
- `p_55cfb2f5890ea1c4d4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c39b386d0e0a4c2d65_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1836ea95449506f36e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0c04b2bedd1d0165f8_ck` — guard: CODE: domain_kind belongs to workflow_definition_versions_domain_kind at domain_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7ea3a973503ff6bfac_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0509eda708e19cc12c_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_6bb55b594913dd03d8_ck` — check: reference_kind_key = 'workflow.definition_versions'
- `p_59144a0d66f45ecc6e_ck` — guard: Code domain_kind and domain_kind_version_id either both null or same published family workflow_definition_versions_domain_kind; no caller-controlled family.
- `p_0210c04f5d789d66d8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d8fc421926878ae389_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7461509c33f5ac1526_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d8bbd7c998885c7762_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c99e03fcdf1a43a77_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f26bb4e5d2b3faf09e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b7f116f3df6d6805f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22d03ddcbe0419e1e9_ck` — check: domain_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c7281b3a06a5ee7257_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2b05c5b592f5efd2fd_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1429bbe9743ff4717e_ck` — check: configuration_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_542a3c9b1e7eaf3542_ck` — check: published_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_391a217f749d3fb57a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7afb6ea88e85ebd292_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b406f357c09334f185_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_147649758382c5742b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6ca2e6d28006efd2ac_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_06b5ff491a843b7ab6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d1162a44389de27543_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b579682a98ec6e8137_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_07ced7e96d17bb7e64_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4becfc75003fb95095_fk` | `code_set_version_id` | [reference.code_set_versions](10-platform.md#reference-code_set_versions) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_566308210224ea6944_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8cf2854be22113e54d_fk` | `domain_kind_version_id`, `domain_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_524cf2f57674ce8fc6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0a21a30ad8236b295d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2d3aeb95fa3b265cf6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_910e2f94a2b181a08a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_03107f9e3b652e0f6f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d8c0b876a2e99d1fdb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2920ee61dfeed95b49_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_981c17aa98c0596798_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9934a55e6404351b68_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workflow-transition_rules"></a>

## `workflow.transition_rules`

One reviewed allowed transition and required condition contract

**Ownership:** business. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `WTR1`. **Typed context owner:** yes.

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
| `action_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_state_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_state_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_requirement` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_requirement` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `guard_contract` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `definition_version_id` | `uuid` | R | `workflow.definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `capability_id` | `uuid` | O | `iam.capability_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workflow.transition_rules; immutable. |
| `action_code_version_id` | `uuid` | R | Pinned code family workflow_transition_rules_action_code; code and version either both present or both null. |
| `from_state_code_version_id` | `uuid` | R | Pinned code family workflow_transition_rules_from_state_code; code and version either both present or both null. |
| `to_state_code_version_id` | `uuid` | R | Pinned code family workflow_transition_rules_to_state_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_fab9ea5e4a7177e2b4_ck` — primary key: id
- `p_71e460d51c6ef8834f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c9ede5dd81c19a3091_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_99e1686a53131df68b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_08d2358cd2c794c2c1_ck` — guard: CODE: action_code belongs to workflow_transition_rules_action_code at action_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ab4da22b076c90d844_ck` — guard: CODE: from_state_code belongs to workflow_transition_rules_from_state_code at from_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_69e93f16a56a36e015_ck` — guard: CODE: to_state_code belongs to workflow_transition_rules_to_state_code at to_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bf46184c144335ef69_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8fcedf9003a2bca04a_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_a2050c02aeaac5a4d4_ck` — check: reference_kind_key = 'workflow.transition_rules'
- `p_5bbcc3f9aa613123c5_ck` — guard: Code action_code and action_code_version_id either both null or same published family workflow_transition_rules_action_code; no caller-controlled family.
- `p_2d94af7210fbed8f97_ck` — guard: Code from_state_code and from_state_code_version_id either both null or same published family workflow_transition_rules_from_state_code; no caller-controlled family.
- `p_a0fe16a671b363eb78_ck` — guard: Code to_state_code and to_state_code_version_id either both null or same published family workflow_transition_rules_to_state_code; no caller-controlled family.
- `p_4c648f41c77345c3ef_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_609d0944b24897604f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_70a1de124674cb55eb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_17ef7f2ba5e2167b1d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f78906608194dcb459_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4236689da5f62d7d63_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de5601a52d12afdcb0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87014e2900267d0300_ck` — check: action_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d2a65ce5f797a1871_ck` — check: from_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8daee8495320c91691_ck` — check: to_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f7d417d61e355bb5e9_ck` — check: reason_requirement is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e687cb33b9560840d_ck` — check: outcome_requirement is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_617b9cd0a48fa6f262_ck` — check: guard_contract is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e22e8769a23ae8731_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_43c54766f1d4f24ba0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_031453865eb3cc0b23_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2b71b7b8dca555fbc9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f7a6d52bcc52d74d76_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_98a74a139da0cdc7f1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7e5d7eda04194297b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9039cfda2857287a6a_fk` | `data_space_id`, `definition_version_id` | [workflow.definition_versions](10-platform.md#workflow-definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2f5329cf211e5b7342_fk` | `capability_id` | [iam.capability_definitions](01-foundation.md#iam-capability_definitions) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aa70e795164bc5d1b3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_932b9405537e3a2ed6_fk` | `action_code_version_id`, `action_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6ed1da7aa42f7af295_fk` | `from_state_code_version_id`, `from_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d4860d7b3b3e923839_fk` | `to_state_code_version_id`, `to_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ac4b9660f42134f880_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ed3b8fe02c929de564_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_31f5752f3d2a3790fe_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f83108e0762c8c405d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5c9e4a92183a1b5986_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_932926dcb7698ee5ad_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_bad03a90f03be8bd70_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f7db9dc6720e1a1a66_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cb66d7d8935add6c0c_ix` | `data_space_id`, `definition_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_9f0fb108013595c3c5_ix` | `data_space_id`, `capability_id`, `id` | false | capability_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: capability_id |
| `p_1b2e357dcd79218fba_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workflow-state_events"></a>

## `workflow.state_events`

One actual internal domain state/reason/outcome/owner change

**Ownership:** business. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `WSE`. **Typed context owner:** yes.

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
| `occurred_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prior_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `next_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `owner_queue_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `action_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `definition_version_id` | `uuid` | R | `workflow.definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workflow.state_events; immutable. |
| `prior_state_version_id` | `uuid` | C | Pinned code family workflow_state_events_prior_state; code and version either both present or both null. |
| `next_state_version_id` | `uuid` | R | Pinned code family workflow_state_events_next_state; code and version either both present or both null. |
| `reason_code_version_id` | `uuid` | C | Pinned code family workflow_state_events_reason_code; code and version either both present or both null. |
| `outcome_code_version_id` | `uuid` | C | Pinned code family workflow_state_events_outcome_code; code and version either both present or both null. |
| `owner_queue_code_version_id` | `uuid` | C | Pinned code family work_queue_role; code and version either both present or both null. |
| `action_code_version_id` | `uuid` | R | Pinned code family workflow_state_events_action_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_51b7e75e1b37116ea4_ck` — primary key: id
- `p_f4476002e463c27cc2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d50871ad8885f36638_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_35cf9ce41aa147bc1e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8d696d613d268f7818_ck` — guard: CODE: prior_state belongs to workflow_state_events_prior_state at prior_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_652a9c1776fa6947d5_ck` — guard: CODE: next_state belongs to workflow_state_events_next_state at next_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c7a5cf7182761b9f7a_ck` — guard: CODE: reason_code belongs to workflow_state_events_reason_code at reason_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e1e5f6bc805e02a092_ck` — guard: CODE: outcome_code belongs to workflow_state_events_outcome_code at outcome_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d300668c9da684adeb_ck` — guard: CODE: owner_queue_code belongs to work_queue_role at owner_queue_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_260042677e8c3fc687_ck` — guard: CODE: action_code belongs to workflow_state_events_action_code at action_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7d3509a46df838e7b1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_779a86db84ad9b644a_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_ac96c01de26f62b2a4_ck` — check: reference_kind_key = 'workflow.state_events'
- `p_ef53b385e660380f55_ck` — guard: Code prior_state and prior_state_version_id either both null or same published family workflow_state_events_prior_state; no caller-controlled family.
- `p_429ee2ab28174e2ce7_ck` — guard: Code next_state and next_state_version_id either both null or same published family workflow_state_events_next_state; no caller-controlled family.
- `p_857171a691ecf1abcb_ck` — guard: Code reason_code and reason_code_version_id either both null or same published family workflow_state_events_reason_code; no caller-controlled family.
- `p_c0c45f2d6da9010243_ck` — guard: Code outcome_code and outcome_code_version_id either both null or same published family workflow_state_events_outcome_code; no caller-controlled family.
- `p_ac16e1ccaaee1b4def_ck` — guard: Code owner_queue_code and owner_queue_code_version_id either both null or same published family work_queue_role; no caller-controlled family.
- `p_9750acf579da523511_ck` — guard: Code action_code and action_code_version_id either both null or same published family workflow_state_events_action_code; no caller-controlled family.
- `p_cbf515f25b9f686471_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_431fe9f29c77d8e6d6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e7af80e0466c78bfb0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d6ad107c2e2088944_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c62b9c949b371b3a0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_98e07e48db2f116fbc_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc540af372a32c93a5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62d561aa7e5872d5f9_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2dfa464e2a9863111_ck` — check: prior_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f405052334cf0c8499_ck` — check: next_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2dd2849a16e0252c2_ck` — check: reason_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6cdc7d3dad45acde3_ck` — check: outcome_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_026a2a087ea553345d_ck` — check: owner_queue_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ed9b9644fcce67939_ck` — check: action_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac4750dbb4711bb5bb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8f493b759792a591b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_49a4d68a60d0955732_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0eeabcc4e3247d8208_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c83e07d0a01ed8368d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_99dada1fe8f6d9518c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9f65601980febc47e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_95f1c6629b997a14b4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2ba0aa53adcbad639d_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d114a80fef3d1baa71_fk` | `data_space_id`, `definition_version_id` | [workflow.definition_versions](10-platform.md#workflow-definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df38730286058f6245_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6d4f0414c82ccf44ea_fk` | `prior_state_version_id`, `prior_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_965c4cc8e68ae46128_fk` | `next_state_version_id`, `next_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fd1fc22b00c9c7d264_fk` | `reason_code_version_id`, `reason_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_bb55ccad191524e8d4_fk` | `outcome_code_version_id`, `outcome_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_535ac3432d6a8ded59_fk` | `owner_queue_code_version_id`, `owner_queue_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5cd423258f260926fc_fk` | `action_code_version_id`, `action_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9a72be2143ddd5c280_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9b7b23c346cda14f23_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f6ae1c542b62ad5374_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a61716598db4df4295_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1588cab14ff856a4c9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7d0790d6e130c02115_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9285d6e1e77e0b68f5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a4d1a2092c643bb3ad_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b80c7c3c2dadfa45a9_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_c3f7405a90a1646451_ix` | `data_space_id`, `definition_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_dea519245b67091eec_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="workflow-external_status_observations"></a>

## `workflow.external_status_observations`

One dated source-reported external status fact

**Ownership:** business. **Coverage:** C45. **Specification wave:** W1. **Registered public-ID kind:** `WESO`. **Typed context owner:** yes.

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
| `source_status_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_description` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals workflow.external_status_observations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b3aa5e088d5e044ce3_ck` — primary key: id
- `p_99114a49ee6c3c8611_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2432c2db2b16e8b581_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_38685718f37a5d905c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_66c6baf11db5fb7de1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_30eb163168394f4c52_ck` — guard: Published version/action/from-state/to-state guard contract controls transition; display option colour is not executable authority. State events append, current projection derived; source status observations do not overwrite internal status.
- `p_d90f66e6e6318f88c8_ck` — check: reference_kind_key = 'workflow.external_status_observations'
- `p_5376490c37dabf9f43_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_135ca2e6a9311622ca_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dddc867ca301ee50b7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7fbf07e47b0e99008b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e058ca39703d89c2cd_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_912da220a8fbdcf1eb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6ba077adcde45a867_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cba1e50757d0eb0864_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fe3d6716e0e692e645_ck` — check: source_status_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c87312a2e68818ae46_ck` — check: source_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d31b8e77e74da01e9_ck` — check: source_reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_da7a203b3073f0d8c6_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec8e1163eef45b7362_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_65e555bf5088e2adeb_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_62febb9836565caa3c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1f9f2de8c986f2e6ea_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5ab3528d3763e8ae4f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_853672589dd3eaa331_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f56515f418e7c80a97_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5fb61d438524c4f8ae_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_38bd3021847739ac81_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f8af97111ab63aa9c0_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f64dafe26acd4eb3cd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0b26187fa2b2afd08_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4d95c3dccbb51212f3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1876b6f5c5b56330fe_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_cca3bb23c8261f2a2d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_dea5a50d03ca124123_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e4c790915a3d8acb6b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e819c0751fd99fbb6e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b72cb2f7582c7a8440_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1b9ea0a197b07f56d9_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_cb9efda20d72d28524_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_3a9675575b13406e3d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-terminology_releases"></a>

## `reference.terminology_releases`

One source terminology/classification release and allowed usage basis

**Ownership:** business. **Coverage:** C46. **Specification wave:** W1. **Registered public-ID kind:** `RTR`. **Typed context owner:** yes.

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
| `system_uri` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `publisher` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `release_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `released_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `licence_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `import_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals reference.terminology_releases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_02ffece792d031be43_ck` — primary key: id
- `p_b930ce6203589260c3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_93a4f810601fc8f663_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_419fce49768342d825_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b89cc314dd44ccb4eb_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_265058f55085924a08_ck` — guard: System/release/code identify a concept; designation is language/source scoped. Relation endpoints retain exact release/equivalence/provenance. Versioned source entitlement required before activating restricted datasets; no imported licence entitlement assumed.
- `p_0caa7063536270d3df_ck` — check: reference_kind_key = 'reference.terminology_releases'
- `p_0c2f8ed461fabd8333_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_22b311113c0f1e6601_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_460bb390dd48720efd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_562b2ec77d08aa3679_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9f66b304ae6af98ce_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e004ff33bc94ba57c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2967b595947c322807_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_385954d83c60c327d5_ck` — check: system_uri is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_141614b778b9ecd25d_ck` — check: publisher is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7af79c74d3d370f7d6_ck` — check: release_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4da311980cf437b97_ck` — check: released_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a174f5187cc867627d_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ebbddef3473e81d1b5_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2d82e53294dab612a8_ck` — check: licence_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a8fa4a5c53551eb954_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ddb67f5a24cdc781a7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d2811fd11357b17e6_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_caa38eca1b5062679c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3c999966fd38e63700_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0b91fe9a69c7c0539_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7dbd1bea6171abc654_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ceb3467f4d4cecb256_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_53962cd88a61a0faad_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dfb74779088125c44d_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e5e594418c05305107_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a877b56d75c73ce08a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_88bded67fc824d6130_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d4f3a2763894004c7c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_828d8e8f46aaa28e0d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_adcc304ba6107f7b58_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_803e632af1edf12d0e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_652a9a53690dddc5c3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4782b6bf78b907e3e4_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ef9721ba3d3bc66eae_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_5a0202663c0713b021_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_c235745bf2c3041396_ix` | `data_space_id`, `system_uri`, `release_label` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-terminology_concepts"></a>

## `reference.terminology_concepts`

One system/release-scoped concept

**Ownership:** business. **Coverage:** C46. **Specification wave:** W1. **Registered public-ID kind:** `RTC`. **Typed context owner:** yes.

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
| `source_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `concept_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `preferred_display` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_status` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `release_id` | `uuid` | R | `reference.terminology_releases`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals reference.terminology_concepts; immutable. |
| `concept_kind_version_id` | `uuid` | R | Pinned code family reference_terminology_concepts_concept_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_194beb78626ceb55e1_ck` — primary key: id
- `p_98385f542af8b27156_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4d5f48ad0bc55ca834_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_0e3f6dfc32b7f1aa01_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_574f6f3ffe38c30dd4_ck` — guard: CODE: concept_kind belongs to reference_terminology_concepts_concept_kind at concept_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9db99ca4dd2d8ceb65_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_09f5765821ac305d66_ck` — guard: System/release/code identify a concept; designation is language/source scoped. Relation endpoints retain exact release/equivalence/provenance. Versioned source entitlement required before activating restricted datasets; no imported licence entitlement assumed.
- `p_f14425836291f45edc_ck` — check: reference_kind_key = 'reference.terminology_concepts'
- `p_9f7ddc1b3c0f60bffc_ck` — guard: Code concept_kind and concept_kind_version_id either both null or same published family reference_terminology_concepts_concept_kind; no caller-controlled family.
- `p_73b8fdb6c4c007a293_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_18b2d842ae16b4dba4_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fcf2fa87de08709b4f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e32422b9756bdf753_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0934744604bea1bdcf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea6415ad0ab361f82b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c117cd59e8ed0f412_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6377fb8526096b475_ck` — check: source_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a726f1662f3998899_ck` — check: concept_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_622687f4c097bd8647_ck` — check: preferred_display is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48076f7fe83187de54_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e24f885fdb7f021e73_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_25db1df697b8795a9b_ck` — check: source_status is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f07a7d4de0d5db76d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_76ab030efefe120bb3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82290a006df84a0810_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dadfadbfaf9aaef119_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f09164f8f4681a74bc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12269bef5859c6c0e0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cc6e73cf2e6f8a9bc6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a90ec9b8e1ff7d49b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6958f1d0e841153cdc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_777ec559299304de5b_fk` | `data_space_id`, `release_id` | [reference.terminology_releases](10-platform.md#reference-terminology_releases) (`data_space_id`, `id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ff47a0a3c2f085dba0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_440389e182dee3857c_fk` | `concept_kind_version_id`, `concept_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3a06529c345c045b9a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_64caa00be8f5ab9792_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d8da5a298573f502a8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_479997e3d3c4510ae5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1b09b2aaed3d564b0f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5ccd85bff679f7b660_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_99d90437ee5ac8695d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_aec225bbd4a6fb284d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_00a39840806022f4d9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_17731ae24578c26005_ix` | `data_space_id`, `release_id`, `source_code` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-concept_designations"></a>

## `reference.concept_designations`

One sourced language/synonym designation

**Ownership:** business. **Coverage:** C46. **Specification wave:** W1. **Registered public-ID kind:** `RCD1`. **Typed context owner:** yes.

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
| `language_tag` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `designation_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `display_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `concept_id` | `uuid` | R | `reference.terminology_concepts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals reference.concept_designations; immutable. |
| `designation_kind_version_id` | `uuid` | R | Pinned code family reference_concept_designations_designation_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_dfd1632f1d086db56f_ck` — primary key: id
- `p_01a05ea4904a5b2f09_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6104fb83795c6b547e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_fcf62473bd8f4cbe22_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_23a80b59f606972bf0_ck` — guard: CODE: designation_kind belongs to reference_concept_designations_designation_kind at designation_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_39bafd3936fa24b740_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_17996963a0fd2491a1_ck` — guard: System/release/code identify a concept; designation is language/source scoped. Relation endpoints retain exact release/equivalence/provenance. Versioned source entitlement required before activating restricted datasets; no imported licence entitlement assumed.
- `p_b1e52186e0c2c63fec_ck` — check: reference_kind_key = 'reference.concept_designations'
- `p_279fe8171d05d19796_ck` — guard: Code designation_kind and designation_kind_version_id either both null or same published family reference_concept_designations_designation_kind; no caller-controlled family.
- `p_5452c60b92f54a0553_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f8e5acb7924005b3a5_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cbee34cd2b41159d3b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6af151e5814ba93035_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e336de32b426db093_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_619d59444aa91e7c7e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_327c10a53ca8ec2bbc_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4861be4ed86d59dee3_ck` — check: language_tag is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_248e0d819f025c60d1_ck` — check: designation_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e46294a200e381ea3_ck` — check: display_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aae85dbe610c6472b8_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d4cba367f4629b4b0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a1ad1f1587567504f0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9081a894db455a2410_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_87b542c79107079213_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1f30196e8b7164f4a2_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b1c2fd00c720de79f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_609a049f339c94c1a0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e95f73b5807a1b519d_fk` | `data_space_id`, `concept_id` | [reference.terminology_concepts](10-platform.md#reference-terminology_concepts) (`data_space_id`, `id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5cd47969f96caa2a38_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8f93f35cdda8a9ed4_fk` | `designation_kind_version_id`, `designation_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_96eb6de1bc16afec63_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0f39198b6b8b7c4b5e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_58ad0472e046d90672_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b2403ee658659054d7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a471476b2243237460_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_61e0a63ac0e52580f0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9829df0ad711fe048d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_250df64acb71304284_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_17f6cdca6de8564e84_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="reference-concept_relations"></a>

## `reference.concept_relations`

One release-specific hierarchy/mapping relation with provenance

**Ownership:** business. **Coverage:** C46. **Specification wave:** W1. **Registered public-ID kind:** `RCR`. **Typed context owner:** yes.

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
| `relation_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_equivalence` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `mapping_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_concept_id` | `uuid` | R | `reference.terminology_concepts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `target_concept_id` | `uuid` | R | `reference.terminology_concepts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals reference.concept_relations; immutable. |
| `relation_kind_version_id` | `uuid` | R | Pinned code family reference_concept_relations_relation_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c535a55f3d9c3eb167_ck` — primary key: id
- `p_edb374611245100682_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_72d005ba8024103ec9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7f5217ef08d94172f1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9ebf6d3125fcb63fc4_ck` — guard: CODE: relation_kind belongs to reference_concept_relations_relation_kind at relation_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e8e0b14db336837659_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7b06a4c39f4fcf67fc_ck` — guard: System/release/code identify a concept; designation is language/source scoped. Relation endpoints retain exact release/equivalence/provenance. Versioned source entitlement required before activating restricted datasets; no imported licence entitlement assumed.
- `p_61d2d529c01a509950_ck` — check: reference_kind_key = 'reference.concept_relations'
- `p_a27a191c219b9bec84_ck` — guard: Code relation_kind and relation_kind_version_id either both null or same published family reference_concept_relations_relation_kind; no caller-controlled family.
- `p_7f659c53f564a33a75_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_567433662423ca30af_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e1082c75ab3422b993_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_adde42f24e65b1695c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b7d279a7116f181310_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d715b1c0bd9c6b129_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa24ad3b2c3b27b9ad_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c11f2b51d3cc2dd2f1_ck` — check: relation_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e48f5a6f3eab98806_ck` — check: source_equivalence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_253877077432a60949_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c8b6374f538cde48c7_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_feb6aac5c47601d3f9_ck` — check: mapping_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3b5497fd31b6cfc33_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a2cf7d12b3a118e39_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e4295efd9ec4fd3c0_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_824cf7081c3578c069_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f59642482ab1444e69_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a5f68cf91cb9a2b14_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22c1d7ea6d86e25b36_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e292515e7e99a9b89e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7be8036fb58eaa69f1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6f1cb9cd0f865772e0_fk` | `data_space_id`, `source_concept_id` | [reference.terminology_concepts](10-platform.md#reference-terminology_concepts) (`data_space_id`, `id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e6b3f350c8114dd1fd_fk` | `data_space_id`, `target_concept_id` | [reference.terminology_concepts](10-platform.md#reference-terminology_concepts) (`data_space_id`, `id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_37fe05e14a26604549_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d011ae84f47da3947_fk` | `relation_kind_version_id`, `relation_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f166567e85e46c4ca7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ab0054b669ed0a2785_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_811b5c5c891d8d8ffa_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0a5091da677e4848c4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4c54df6d0962a3a2f3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8a7ed047ce77da7c07_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6481e7c80206b1da14_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_75385ed5b5ec6dd89d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4ad6480ceb9853793d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-channel_memberships"></a>

## `applications.channel_memberships`

One accepted actor/channel operating context

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `ACM`. **Typed context owner:** yes.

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
| `channel_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `joined_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `account_id` | `uuid` | O | `commercial.customer_accounts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `representation_id` | `uuid` | O | `iam.subject_representation_grants`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.channel_memberships; immutable. |
| `channel_kind_version_id` | `uuid` | R | Pinned code family applications_channel_memberships_channel_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6c96f97e8af9098977_ck` — primary key: id
- `p_740c36dc96c8294fa2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b84aea9a6f741c6023_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_fa4b6cccbe61288f31_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f64ce39b49fcbdb85e_ck` — guard: CODE: channel_kind belongs to applications_channel_memberships_channel_kind at channel_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_78b7c12df5607842ac_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_41284e77a6733641ea_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_158f1b071c99c237c8_ck` — check: reference_kind_key = 'applications.channel_memberships'
- `p_81d754450bd71f87f6_ck` — guard: Code channel_kind and channel_kind_version_id either both null or same published family applications_channel_memberships_channel_kind; no caller-controlled family.
- `p_e0b95e92a8181483af_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_052e7ece03fd789bae_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_24e1c28faa3b5a6698_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4dce73fc249006e9a4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be016d965e6365a60a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41beae3321cba5a914_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffad55ec874cea6282_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_669818c60a11059a68_ck` — check: channel_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8cad17e80d5635bd92_ck` — check: joined_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c09763a71cdd2e9c0_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7ad10ef09abd231ba0_ck` — check: accepted_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d2dba57f95fe9d3c3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8bd34b4f577fa4f5a6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b5b43046ed2792c61a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0fd8f5e0166f7d4395_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7da910e517ddcfa388_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_685fad46b55f53e417_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7fcb038551143fe23b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9cb5911fe337ddbe84_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_31d52799b33b198ec0_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bd83031e08872d124d_fk` | `data_space_id`, `account_id` | [commercial.customer_accounts](01-foundation.md#commercial-customer_accounts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e3a5b9c980348de16c_fk` | `data_space_id`, `representation_id` | [iam.subject_representation_grants](01-foundation.md#iam-subject_representation_grants) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3f94726a979131c5b1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3243e07690d0fb8f45_fk` | `channel_kind_version_id`, `channel_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fd84dad40c088945b6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_331596cb9de126ba62_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ff18533aab12a87c38_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_77fa76bb7f70639faf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_cecc3ac01358ff3e0e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1f6b19ce25da1dc149_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_01c79aecad7fa02758_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_276854ce58a1f2cbec_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6a01b1a41168ca86fe_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_8bda9f81cfb67c97e4_ix` | `data_space_id`, `account_id`, `id` | false | account_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: account_id |
| `p_45d796d50635a36551_ix` | `data_space_id`, `representation_id`, `id` | false | representation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: representation_id |
| `p_79328c72a5869fda88_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-preference_versions"></a>

## `applications.preference_versions`

One actor/page/scope preference revision

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `APV1`. **Typed context owner:** yes.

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
| `page_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `preference_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `page_size` | `bigint` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sort_context` | `jsonb` | O | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `column_visibility` | `jsonb` | O | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `grouping_context` | `jsonb` | O | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `filter_context` | `jsonb` | O | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `updated_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.preference_versions; immutable. |
| `preference_kind_version_id` | `uuid` | R | Pinned code family applications_preference_versions_preference_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a362564207b94cef7c_ck` — primary key: id
- `p_493cb08b9e02229bf7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_de8a96b8eff9f74c77_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bb48d7961022d31168_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6e4335b8ae15987501_ck` — guard: CODE: preference_kind belongs to applications_preference_versions_preference_kind at preference_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_80f98c3daf5e6e5db8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c01ab6eaf9839d8497_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_c55ef75935667c86ae_ck` — guard: page_size if supplied is integer 1..200; registered sort/filter/group/column keys only and versioned typed operands. At most one current selected preference per actor/page/scope/kind; old versions preserved.
- `p_ec5480dc77a8d3f7ab_ck` — check: reference_kind_key = 'applications.preference_versions'
- `p_915aa6623399c88165_ck` — guard: Code preference_kind and preference_kind_version_id either both null or same published family applications_preference_versions_preference_kind; no caller-controlled family.
- `p_d33b9d81fe274cb7d3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_6f8f9bfccf521b93a8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9fbbdd532e770ec01e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ff566c314a6396a882_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24fb9854badf47367c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a34fd370096d3bc070_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c756ee5fc08d83d26_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_16dda585f300c0ad4b_ck` — check: page_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94d6299ad4182c4516_ck` — check: preference_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6193b14d7ca345ebb_ck` — check: updated_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b1a3c9deebf15e3b2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f985a9e97dee73496b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7d91b1add7991af267_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_29dedd331f7a450173_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_660c1f646ec97ddcaa_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_233fa293978fbb706e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c4a4473f29024ab43e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d3150d98e9660a22d5_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb08ffbf771e244cff_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_40d00cca9bcfe6efb0_fk` | `preference_kind_version_id`, `preference_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_acf31757c7859c91cc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2e1c5ccfb5adf82e31_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_128e96888040170c29_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_656ff11c2643b05e48_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a32c8985c76b07311b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5946c1627adfd3e8f5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e66361c21647ad6aa3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5f7b0eea2c4dd3d6c4_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_de3023b565f6e89c7c_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_5de3e7a5421510cd03_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-saved_views"></a>

## `applications.saved_views`

One authorised saved queue/report view definition

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `ASV`. **Typed context owner:** yes.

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
| `view_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `page_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `filter_definition` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `owner_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sharing_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `version_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.saved_views; immutable. |
| `owner_kind_version_id` | `uuid` | R | Pinned code family applications_saved_views_owner_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_de5fa0540849c6f7ec_ck` — primary key: id
- `p_ff01ac0076136ef27f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bf81e107e442ca1b07_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ce64f85d2f8fe56e6e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e54b48ad85eb12fb08_ck` — guard: CODE: owner_kind belongs to applications_saved_views_owner_kind at owner_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_dbdb537b05f45f66fa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_487f9d6695f6ee4fd7_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_3b8258f4f265884f56_ck` — check: reference_kind_key = 'applications.saved_views'
- `p_78a80165f7353503e5_ck` — guard: Code owner_kind and owner_kind_version_id either both null or same published family applications_saved_views_owner_kind; no caller-controlled family.
- `p_9417461c511373c54c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c3aa9d94e858f82500_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dca20e2f2e5bd8c1a2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad52d8bb770fbfc28d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_55eb73f7dce61493bf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35a7911d4e16d77ab0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a594ea21a0121bb330_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de9d186ffa28c4c1b0_ck` — check: view_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbb78567642d713d2c_ck` — check: page_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56ffa55505b0b3bc96_ck` — check: owner_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc2e2702fe07993056_ck` — check: sharing_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0627d70890decdbdef_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff47aa36170ecea91d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f6d45a95dfc0d304d4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a24edc316f5c08cc15_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ba497a4770fc7854c6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c2f41477a688d91759_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ebfa872a9909dc9551_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_500d4c8ebb5b3cad0b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fb770544ed577d692f_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bac3f048fa9513579d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_71c2d95a26b0cf2ba4_fk` | `owner_kind_version_id`, `owner_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3fb589be75a5976c82_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_02140f6d626ae22c1b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d6c108433b3692c084_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ee7cf997e141094950_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bc5810ce64528acabd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7e4c4fee685ccfac7d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b6475ca2315760ab2d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a1cca3db4994734bf7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1ac6b42b05a4078b4f_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_4fad5c974ceaaa0328_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-public_content_versions"></a>

## `applications.public_content_versions`

One published/revised business website content item

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `APCV`. **Typed context owner:** yes.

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
| `content_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `title` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `body_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `language_tag` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `published_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `withdrawn_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `facility_id` | `uuid` | R | `organisation.facilities`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `applications.public_content_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.public_content_versions; immutable. |
| `content_kind_version_id` | `uuid` | R | Pinned code family applications_public_content_versions_content_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_58b1696e9afc92529c_ck` — primary key: id
- `p_8df29647b0be4d0476_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_eb72867673a7809cdb_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3a0464c7b9e138c95b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_237e84ebac1db1d369_ck` — guard: CODE: content_kind belongs to applications_public_content_versions_content_kind at content_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_de9b87905549d9b4d0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8c1dcae67a0a5c3b18_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_c0787a34b9c5606045_ck` — check: reference_kind_key = 'applications.public_content_versions'
- `p_a0c5cb40193901ce56_ck` — guard: Code content_kind and content_kind_version_id either both null or same published family applications_public_content_versions_content_kind; no caller-controlled family.
- `p_74abd0578fb195f524_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a1b03da86f90794a3d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eae9588f4551f5dc3a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c5b710910b4ef1563_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e6eecc5dc8f85ccf5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_05a0c2ca2f52f093ff_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a30530248750ebc31f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dee83caec6324b8bdb_ck` — check: content_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2fd31de0ede94ad755_ck` — check: title is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac31b588ffdfe8a16f_ck` — check: body_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c4483a2c2f6a82278_ck` — check: language_tag is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9696143b5ffc879cb_ck` — check: published_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c03a51418ea5060bc5_ck` — check: withdrawn_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5cb2fd37e93188534f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e39e37768bf276afba_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e4b9d53f53513ef1fb_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_45006d756ac5031240_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a14778813d6b4ef3d3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f28aba9ce8b2190648_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b293d3da06bad5b589_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ae65602bcedd965b5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2a1da14561fc6ff597_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80a4253c58b605cb06_fk` | `data_space_id`, `previous_version_id` | [applications.public_content_versions](10-platform.md#applications-public_content_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8581da4d77bd0b7e24_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b136aa9d2dd169c2ef_fk` | `content_kind_version_id`, `content_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5975282b6741628d69_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d2f5959d1ac8935b08_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a961cbd915cab12a7b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c0ddea14dd831707a0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7e0b4326f939950839_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8d5e668cbbaa232441_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_75cca59b431bb2c982_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_cdf812e19a12913f9a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_76ce15ea04b1156770_ix` | `data_space_id`, `facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_012006d401bb0a652c_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_c310feab6703b79a4a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-public_enquiries"></a>

## `applications.public_enquiries`

One received public enquiry with optional accepted conversion

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `APE`. **Typed context owner:** yes.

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
| `enquiry_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sender_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_preference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `facility_id` | `uuid` | R | `organisation.facilities`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `conversation_id` | `uuid` | O | `coordination.conversations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `appointment_request_id` | `uuid` | O | `scheduling.appointment_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.public_enquiries; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_96c2d679499e78f1c3_ck` — primary key: id
- `p_a83659c6fb7ace0c79_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f0aade2a5588e01ff1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3dc999e518c1bb18c7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9e04ee1bbea7e13c73_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7fad1cdc32a691fb0a_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_7a9a2f35b04c5a6fa7_ck` — check: reference_kind_key = 'applications.public_enquiries'
- `p_28054ef7a327823d3e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_75518bf1567d0af81d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fcf1b91cf8feae7376_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_423e69abef1e5a98b3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6015e46cafc9791ae9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f218df9b6617f5c3a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f9c7a86def765f9827_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_16fe2750858a335301_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c067215d5f148fdb39_ck` — check: enquiry_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7abc049ba44a2e53f4_ck` — check: sender_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52ce7663e00bec989c_ck` — check: contact_preference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f86c82a2d47227701f_ck` — check: response_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a45e94de1d9caaeedf_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4b94cea9db55eeab31_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_26a21efa8c78b1e055_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eba1565b4dd3986d3c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_42819b0401840d0fe8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e55eff607ba1fe0ef_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5a91aaf8a3db59f77b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7e0e445907cb04ff6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33810da0e334be1b72_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a104828742167f0572_fk` | `data_space_id`, `conversation_id` | [coordination.conversations](02-patient-access.md#coordination-conversations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cf0cd86ea7df4782ab_fk` | `data_space_id`, `appointment_request_id` | [scheduling.appointment_requests](02-patient-access.md#scheduling-appointment_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3944d195479d3f1407_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_542b18aad39ab7d89a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6f385161963b2866f4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c17e8c8f1f60a26eed_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_435aab221afbdf0462_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8ca84827753309a550_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_462608aa28b99996b6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_83971f3e3e502a0e15_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_bd8eb0c156a9c52049_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ab1aa0e2c28ae672f9_ix` | `data_space_id`, `facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_29fddba8d9bb063845_ix` | `data_space_id`, `conversation_id`, `id` | false | conversation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: conversation_id |
| `p_af36157d0ccc9ab90b_ix` | `data_space_id`, `appointment_request_id`, `id` | false | appointment_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: appointment_request_id |
| `p_5ae129d6ca3c9914af_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-support_cases"></a>

## `applications.support_cases`

One customer/company support request with bounded access basis

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `ASC1`. **Typed context owner:** yes.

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
| `support_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `diagnostic_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `account_id` | `uuid` | R | `commercial.customer_accounts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `support_session_id` | `uuid` | O | `iam.support_access_sessions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.support_cases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1da7d3f1d2990dbd0e_ck` — primary key: id
- `p_14edbb396568e655eb_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d372a443edc7ce3a12_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_88f8f1e557f443b56d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a5464ba17096b4ec56_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_311bb426ddfd2a7181_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_2ddfb88ab9293d5710_ck` — check: reference_kind_key = 'applications.support_cases'
- `p_63df0efafd94eed78e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_dc24f8873e9412949e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b2169cef9864d63a26_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_530c46ca97f53d8c4d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bce43a0e0ee8931047_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82860313da6cebc915_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b736b3b2ca34176acd_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ed28ccbf8f87a1ebc_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a4b48cfd2fbf9c2146_ck` — check: support_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_864e4de09667477037_ck` — check: diagnostic_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_680cb037ae50bfa62c_ck` — check: closed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e39eb1b34ecfd3ab71_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f4549755b619b922b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4ed4c29ec89c9dd08f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33187e9b3fae6fad75_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8d975aed969e51454b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ec4c8d77b44aaf670_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a899ae8437d423c475_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ac403b3e384f9e56c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_61824c7652896d0c39_fk` | `data_space_id`, `account_id` | [commercial.customer_accounts](01-foundation.md#commercial-customer_accounts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b13c67d03f8b1de426_fk` | `data_space_id`, `support_session_id` | [iam.support_access_sessions](01-foundation.md#iam-support_access_sessions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_95e0ca5135d34287c9_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_49e1de284220af1fa4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cfa957252f35e13421_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b58e84fea9afccbe4b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8e1525a1d0c8e0810f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1738e2008b0f6442c6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9286f9bf849333dc00_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8593df3e7f97ac217a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_08b344546e2d757846_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a93ee7a0bf046bc636_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_025d34be44f3844bd8_ix` | `data_space_id`, `account_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: account_id |
| `p_f16dad50894a2f869b_ix` | `data_space_id`, `support_session_id`, `id` | false | support_session_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: support_session_id |
| `p_b44bcd1dd6687068a2_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_e070aa6f0902bbc137_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-software_adoption_records"></a>

## `applications.software_adoption_records`

One installation/training/migration/downtime reconciliation observation

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `ASAR`. **Typed context owner:** yes.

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
| `record_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `observed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scope_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `expected_control_total` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_control_total` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unresolved_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `account_id` | `uuid` | R | `commercial.customer_accounts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.software_adoption_records; immutable. |
| `record_kind_version_id` | `uuid` | R | Pinned code family applications_software_adoption_records_record_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_68894d4fb48f4dfae0_ck` — primary key: id
- `p_fcf919d46e88d12770_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2c101ccec00e01e394_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a6d78a978a86f257ab_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ec138f09b076d3ffea_ck` — guard: CODE: record_kind belongs to applications_software_adoption_records_record_kind at record_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6b6978eb66a9232130_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_af0256e17f92203d2e_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_f16f54837721b21e0e_ck` — check: reference_kind_key = 'applications.software_adoption_records'
- `p_208b6207394cdc63d3_ck` — guard: Code record_kind and record_kind_version_id either both null or same published family applications_software_adoption_records_record_kind; no caller-controlled family.
- `p_389c4be7fcbe0ff2a6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_389853d94d94191b49_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f1a4a9dff9c6690d52_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_005b0c8b160e1747e5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f404f80b763ea71dcc_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e66387a0a241194b14_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fefa9e821712e7e6fe_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c036db363a7ebc92e_ck` — check: record_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e4c655c48d5ae86c89_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ebc7a810c620a2a6b4_ck` — check: scope_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89145417c0024e4acc_ck` — check: expected_control_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f7fa465877245bdfae_ck` — check: actual_control_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_918c8f8338a584168c_ck` — check: unresolved_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b54caf815ec2edfed_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29823dcb80c7aeb7bd_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_85edda5a825d8d804a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_77b139ebea43de132c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ca6a3a5275db3cc86_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dfc23c27d5ca276bf1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0774f1b550a1a96898_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b027b0fa8412006c58_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_abb3753edb22fbeddb_fk` | `data_space_id`, `account_id` | [commercial.customer_accounts](01-foundation.md#commercial-customer_accounts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e8e21afa5ad161d53a_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db111a72da6b327930_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd1ab09f41ed7f2be3_fk` | `record_kind_version_id`, `record_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b9ceb0c928a31a5d35_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6870eeb6a13a4d8de0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_55d82ba719cba4da84_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4d6a765b9eda316baf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a43672175e9e959cce_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3d363e42b9e44bc588_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c1e10b5a9bd88ec660_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b68eba5e19ea69602c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_404f09b382f5888730_ix` | `data_space_id`, `account_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: account_id |
| `p_efbb285af0bd218060_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_9616342fb141db2f99_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="communication-template_versions"></a>

## `communication.template_versions`

One purpose/channel/language-specific communication template revision

**Ownership:** business. **Coverage:** C48. **Specification wave:** W1. **Registered public-ID kind:** `CTV`. **Typed context owner:** yes.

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
| `purpose_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `channel_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `language_tag` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `subject_template` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `body_template` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `previous_version_id` | `uuid` | O | `communication.template_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals communication.template_versions; immutable. |
| `purpose_code_version_id` | `uuid` | R | Pinned code family communication_template_versions_purpose_code; code and version either both present or both null. |
| `channel_kind_version_id` | `uuid` | R | Pinned code family communication_template_versions_channel_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8a1e2b0ac4e1460266_ck` — primary key: id
- `p_c956e6b80c84497628_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_265cb8665fb0982082_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_accdd586f8e9e7b4ae_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_21f3f2fc8053889c71_ck` — guard: CODE: purpose_code belongs to communication_template_versions_purpose_code at purpose_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_324bba57d01cb827f6_ck` — guard: CODE: channel_kind belongs to communication_template_versions_channel_kind at channel_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_25e84b8eacd4aa4a92_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8b4552e6c341879616_ck` — guard: Template version/input selection/recipient/purpose checked before dispatch; attempt refers to durable operation and exact payload. Delivered/acknowledged does not imply read/comprehended or reviewed care; no phone-number-based authority.
- `p_b4efedc520f82c6ee3_ck` — check: reference_kind_key = 'communication.template_versions'
- `p_6fb5d8ae99f2ba41b1_ck` — guard: Code purpose_code and purpose_code_version_id either both null or same published family communication_template_versions_purpose_code; no caller-controlled family.
- `p_4d98dc678d777ecc49_ck` — guard: Code channel_kind and channel_kind_version_id either both null or same published family communication_template_versions_channel_kind; no caller-controlled family.
- `p_6a1293520d489b933b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ae7b62087495556b6d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_08127a8415c8d1dc25_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9c6becec831f53c5bc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29be2b00753af73e4b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_071bb8fa22a6b49b0b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f21fb0fc15222f52b6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5afbeefe21ad562c50_ck` — check: purpose_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d92656f044f8004a83_ck` — check: channel_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11e5dc85362b6f6b40_ck` — check: language_tag is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b0edebacb7e6f14ee0_ck` — check: subject_template is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81534939055c6eb96c_ck` — check: body_template is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_208a627c6d122b121c_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_27ed69291ecbc80cee_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_62fdc074c940a32890_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9b039bf16dee8f747_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f0e5b14095b124d5b_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_01c2045be31b515aa5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d62cb8003756ab91d5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a237c8fb5fedb5705d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e708e3a924064d2996_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1c177d592d62051bce_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_07ebe953ea626882c0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_21f5f530b17efbc41d_fk` | `data_space_id`, `previous_version_id` | [communication.template_versions](10-platform.md#communication-template_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2dde7e7ffbf70cda29_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_363a6a0b58b1796e55_fk` | `purpose_code_version_id`, `purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_42f42b77f2dc7fb412_fk` | `channel_kind_version_id`, `channel_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_111b62f024a0921352_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5e4c9507e9472dcae4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_02923868e7cc8dadd3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d5f250f3a52044c743_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4d6d873eb731b268ea_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2ac4524dbd268ede50_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d7d4805a1648e3b7d5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7b7d8e5a36d6fa1874_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_99b7183b3c6766e75f_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_54c14d64c86989614a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="communication-notification_intents"></a>

## `communication.notification_intents`

One authorised intended communication

**Ownership:** business. **Coverage:** C48. **Specification wave:** W1. **Registered public-ID kind:** `CNI`. **Typed context owner:** yes.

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
| `communication_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prepared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `selected_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scheduled_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `template_version_id` | `uuid` | R | `communication.template_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `disclosure_request_id` | `uuid` | O | `records.disclosure_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals communication.notification_intents; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c7f77c7a8163d87579_ck` — primary key: id
- `p_997d0afcccda207393_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8918082f5141bbae02_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_860c77a006a67026fe_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_159827cdc7e71b80be_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d18b1e064190b3ad42_ck` — guard: Template version/input selection/recipient/purpose checked before dispatch; attempt refers to durable operation and exact payload. Delivered/acknowledged does not imply read/comprehended or reviewed care; no phone-number-based authority.
- `p_861b98663c66503e6d_ck` — check: reference_kind_key = 'communication.notification_intents'
- `p_470f385baaa4bacbf8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2258491e6ce1baa288_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d655050e7eec873b6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_78b7bda9c95292c21f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccd6e888df410a8903_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_716d3f538c6f3b5eda_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_884e81ef27537be6d1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef8c259f8a52802288_ck` — check: communication_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad392a079a98eddbb7_ck` — check: prepared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc003f8df7042dca2e_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77d4426a0a47c824c2_ck` — check: selected_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab1e0e888b5efe076a_ck` — check: scheduled_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6a3be2559075cac204_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_519c920d9fbb84a13c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6fdd4a902a15b83042_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2069a6817a81237b53_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33569a197e16b2dbb2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fca0e0776c1cb67a4c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5d31cf0a1b609b2b7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2835e4e83446ec826f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_38e717eeba37405915_fk` | `data_space_id`, `template_version_id` | [communication.template_versions](10-platform.md#communication-template_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_90e926d54ec4b413e1_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_08ddb56201da39abc7_fk` | `data_space_id`, `disclosure_request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9fd512eadcf5c95310_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dfb05238ed7021c989_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b653b71047700ec70a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fc973517d2c79fafee_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d0cfaca10ce401ee81_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_132431628e8a05bed3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_64a4c1ec001336ef9e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f26fed5a56f5dc04bc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_466e0cd8ac854d50b6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2f1c4c87bc684b53d6_ix` | `data_space_id`, `template_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: template_version_id |
| `p_0c27fd01c0214d7281_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_a9fa365fce1d1e14bd_ix` | `data_space_id`, `disclosure_request_id`, `id` | false | disclosure_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_request_id |
| `p_d38df9ea65812ad296_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="communication-delivery_attempts"></a>

## `communication.delivery_attempts`

One attempted/failed/delivered/acknowledged channel action

**Ownership:** business. **Coverage:** C48. **Specification wave:** W1. **Registered public-ID kind:** `CDA`. **Typed context owner:** yes.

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
| `attempted_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acknowledged_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `error_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_message_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intent_id` | `uuid` | R | `communication.notification_intents`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `operation_attempt_id` | `uuid` | R | `integration.operation_attempts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals communication.delivery_attempts; immutable. |
| `delivery_state_version_id` | `uuid` | R | Pinned code family communication_delivery_attempts_delivery_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4f051d3dc93d149244_ck` — primary key: id
- `p_ca5fe7a1fb5d4fa6a2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_35b42d9ea26888a192_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_45598ad098d62957c3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_fe7cb1cf0f39d4fa95_ck` — guard: CODE: delivery_state belongs to communication_delivery_attempts_delivery_state at delivery_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d3abe2575d468c7345_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a952976ea2ddc53c9a_ck` — guard: Template version/input selection/recipient/purpose checked before dispatch; attempt refers to durable operation and exact payload. Delivered/acknowledged does not imply read/comprehended or reviewed care; no phone-number-based authority.
- `p_4bb39f020eda2a0cba_ck` — check: reference_kind_key = 'communication.delivery_attempts'
- `p_3b59cc06de162a5e6f_ck` — guard: Code delivery_state and delivery_state_version_id either both null or same published family communication_delivery_attempts_delivery_state; no caller-controlled family.
- `p_6195c65f6fbc078446_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_37235c0a140b972138_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7e85459c0f91e8fc33_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_60fd9faad3191387ca_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9dbe28a7c35a7c3cf5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e46d69e69829870c2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9cf529617c7e71e1db_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20f7762cba1ad282e3_ck` — check: attempted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_02e500f47c3346a3eb_ck` — check: delivered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9460a5b7bf6260eb1b_ck` — check: acknowledged_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_146ad6e3c36fb290b4_ck` — check: delivery_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8497db4a805cbe935f_ck` — check: error_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_225063ed4846e28ba3_ck` — check: source_message_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b62945903c75f9c3a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_224059694f7556d4aa_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f2ef7f0ad33b530b8b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e9e2a2e773382c0ff5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b66cf98723741d8b8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a8a799213602b620eb_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ae9f720131f0387e3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3f701f527e9455c7a9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b8085a75511583ffc3_fk` | `data_space_id`, `intent_id` | [communication.notification_intents](10-platform.md#communication-notification_intents) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_27e9be620eb6f187cb_fk` | `data_space_id`, `operation_attempt_id` | [integration.operation_attempts](10-platform.md#integration-operation_attempts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9b6797f93a6f980e11_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f1df3ad8afba47ce1_fk` | `delivery_state_version_id`, `delivery_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_4a618fa94e734ab2ab_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b03fa92ac7765439e2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8c38cfad499980b8dd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c648bd5f58715249ae_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b4a2ffe3b52115147d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1308ab0a4c50c2dcbb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f3897b5a6c2e29abee_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_31a814b5c96d380d96_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d55e02366c822763c0_ix` | `data_space_id`, `intent_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: intent_id |
| `p_ec6bb9351acf40e01e_ix` | `data_space_id`, `operation_attempt_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: operation_attempt_id |
| `p_a2fd8cdf8c9927b7a3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_a890c1af0bd5408f9d_ix` | `data_space_id`, `delivery_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-metric_definition_versions"></a>

## `analytics.metric_definition_versions`

One effective metric calculation contract

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `AMDV`. **Typed context owner:** yes.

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
| `metric_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `numerator_definition` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `denominator_definition` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `date_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exclusion_policy` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `freshness_policy` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `definition_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.metric_definition_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_5c39c7114df2d9f44b_ck` — primary key: id
- `p_865fa42d4a19f1ceb7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ea798dcabf99397e6e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2aef67ab3689a96a97_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_aa1e11e8d792e0da36_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_33e01d88e116869937_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_0d8e26354380e532ff_ck` — check: reference_kind_key = 'analytics.metric_definition_versions'
- `p_b0c411c5c1be8238c8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_762fc4bbd9b8420c35_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_605a5222a39a78422a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1e09e2604b1f8b4077_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61901b4fbf46c575f4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6bc71d287f0a3f119b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a2dd389c34558f6502_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13f0287282db0c6833_ck` — check: metric_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eecd4c05c9eda1bc8f_ck` — check: numerator_definition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22593ca7b847e7f805_ck` — check: denominator_definition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8803f08a38e3cd4062_ck` — check: date_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_46994e46b9cba5afa7_ck` — check: exclusion_policy is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cca7d7800bf374b64b_ck` — check: freshness_policy is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c770ac22843548f51_ck` — check: definition_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc8b33227ca4997fbe_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dfe3e26684b27b7365_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35d35a73122dd2d15b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f58dd503b371d72027_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e063b1d8a9bd46fbe1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea8dcf46a41056352e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_618c8647b97dccbeae_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fda2489e3cd856375e_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_215646580daf7d8cfe_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_59069e01905be04fa0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4d5341d2b06ff8278b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_104405098d3db3c0b6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_60100264cc40147628_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a7cfcbb1ddcf9d79a8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9c0faf89443b6ef0b4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d2c5d370986d23ab53_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_82b8519732127e752e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f658dc51a179b986d8_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_254f7138cf7a7cf4b3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_007536b503e151e5a6_ix` | `data_space_id`, `metric_key`, `definition_version` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-report_definition_versions"></a>

## `analytics.report_definition_versions`

One versioned report/dashboard layout and scope contract

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `ARDV`. **Typed context owner:** yes.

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
| `report_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `population_contract` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `parameters_contract` | `jsonb` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. Bounded versioned JSON, max 64 KiB, registered typed keys/operands only; no executable SQL or arbitrary clinical/financial fact payload. |
| `permitted_projection` | `jsonb` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. Bounded versioned JSON, max 64 KiB, registered typed keys/operands only; no executable SQL or arbitrary clinical/financial fact payload. |
| `drilldown_contract` | `jsonb` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. Bounded versioned JSON, max 64 KiB, registered typed keys/operands only; no executable SQL or arbitrary clinical/financial fact payload. |
| `previous_version_id` | `uuid` | O | `analytics.report_definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.report_definition_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_c47f48bc50e9da7800_ck` — primary key: id
- `p_99e05d377e508c3f27_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bc2af6577f95f3971e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d765241b8d0c91681e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_95ac439d75c7ee56a8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_900d1ce8f2024f247a_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_eb6ba20d8fba38c5b0_ck` — check: reference_kind_key = 'analytics.report_definition_versions'
- `p_4e2eae552537d57cfa_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1311f83bb5ff160449_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b7eae0cf683a712f4c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_905bfc1eb6a77b2698_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b458071446be823168_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3d2697a234f5ca013_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1d8600630ac53d80c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f45e548f321e1ef266_ck` — check: report_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0199df41b5f0b839c4_ck` — check: population_contract is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c60d211bde9fd02477_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3cb4f60bb48e2fd7eb_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_859bb21054ffc82cf3_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e5c465a9045d3facff_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f7ffb557942d7f9fe_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3de55329f927c2fdcd_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_05ea796fe9638a016e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_150a562bfaa8cb8871_fk` | `data_space_id`, `previous_version_id` | [analytics.report_definition_versions](10-platform.md#analytics-report_definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ce711841d85cd8e676_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a101d2e176f092d90_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_62e50d3af545a652d6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8754ec71d11f640b0d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b9bd56de630a42ef65_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_df5aa87ce844ebbe32_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5e24cb1aa6e1de5c78_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4b2a9d521bbc5b721c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1994094341352eb31f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4be8135944248edef0_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_05a5752b027daec515_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-report_runs"></a>

## `analytics.report_runs`

One evaluated definition/parameters/authority snapshot

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `ARR`. **Typed context owner:** yes.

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
| `started_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `as_of_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `parameters_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scope_snapshot` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `source_watermarks` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `completeness_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `definition_version_id` | `uuid` | R | `analytics.report_definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `projection_version_id` | `uuid` | R | `iam.field_projection_versions`; Exact authorised output fields, checked again on reads/exports. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.report_runs; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c4f690bafe81574d8e_ck` — primary key: id
- `p_0b205f6f51db216479_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fa8aed513d11379bcb_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_34f85d116db70b76a1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6fbd5d24a06484c10c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7dd89edc4058d222b4_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_dd55d191e6af56e5a5_ck` — check: reference_kind_key = 'analytics.report_runs'
- `p_5d5ba67658a0a4d42e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_785a430052136b3134_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_09eab446f4b68421a9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_046ff664afb23c55fa_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a26b739ab035ac06d3_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2326e4e09b26a853f8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_baccf1e25ea30cba72_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61b1bf0fd8ffa897df_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b90dd37c443524a6ca_ck` — check: completed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ae9674af9b96aea3c7_ck` — check: as_of_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_17af9d2e0f8bc687dc_ck` — check: completeness_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18fd15e4de5e616e93_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b95250116bd9e8e1df_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4bf2ad73d306a418c5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a139c3f4118febf319_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_49d57f92ae1a193264_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b13bfe9a52ef85319d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12d67e837555ed4363_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80f0596947c632fe61_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb45e9c7bc92336d40_fk` | `data_space_id`, `definition_version_id` | [analytics.report_definition_versions](10-platform.md#analytics-report_definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9217db49043c979b55_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b32b47a79d4a289b98_fk` | `data_space_id`, `projection_version_id` | [iam.field_projection_versions](01-foundation.md#iam-field_projection_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d88e0b359deaad7b87_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d94930debde3ed28f4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f042caf570c448ef1a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_63047deebe54766be5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9cd84906878013164e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_66c933ce7ac86088db_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_84b2d98cce9cdbb57e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4192215fe7b5f5403d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0757cc1ccc8b322e81_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_546f41a15363802df8_ix` | `data_space_id`, `definition_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_84deefa3e7b3561c30_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_1d3189776a2cf89bec_ix` | `data_space_id`, `projection_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: projection_version_id |
| `p_4a095c0c276b035070_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-metric_observations"></a>

## `analytics.metric_observations`

One metric result for exact run/dimension/window

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `AMO`. **Typed context owner:** yes.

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
| `window_start` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `window_end` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dimension_context` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `numerator` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `denominator` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `measured_value` | `numeric(30,10)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `missingness_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `analytics.report_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `metric_version_id` | `uuid` | R | `analytics.metric_definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `currency_code` | `text` | C | Required for monetary metric; not sum across currencies. |
| `unit_code` | `text` | C | Required for non-monetary measured quantities. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.metric_observations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `unit_code_version_id` | `uuid` | C | Pinned code family analytics_metric_observations_unit_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_eedf262b22394ab47f_ck` — primary key: id
- `p_555f15f2198ea29032_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_de7bbb00f17e63746e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5d910c4d6d1aa47ec2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_06f082dbd5539701c8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bbd27288762ee977ad_ck` — guard: CODE: unit_code belongs to analytics_metric_observations_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1eb7ac45d325032486_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_c63b80bfa86a137892_ck` — guard: window_end > window_start; ratio denominator null/zero is explicit missingness/undefined, never divide blindly. Nonmonetary/monetary unit and source grain determine numerator/value interpretation.
- `p_208b91ee1c5f10f0a8_ck` — check: reference_kind_key = 'analytics.metric_observations'
- `p_53d10db6bd91ee1903_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_406fbe24d7d3564c6a_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family analytics_metric_observations_unit_code; no caller-controlled family.
- `p_527a52c6282de74f37_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aef16ab3b442730081_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0cc1f3b6f276dffae0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dcca13419303edd982_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a382bfa53e7860e378_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b5e85f3991e815026_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f0cd8aec3aa52cce90_ck` — check: window_start is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dd48df3c6b64c45c78_ck` — check: window_end is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df08f98007a469613c_ck` — check: numerator is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_993d8e9ba4113c008c_ck` — check: denominator is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f4b43d3590da71074b_ck` — check: measured_value is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_36c4adeeb77700dba9_ck` — check: missingness_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5cc37846f7af0b3b7c_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7f2acf84f1542884f4_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_2fb0877e82386289ee_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc2805ff4cd9870618_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3473a5bdf184c59314_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2792e7df16ff51e787_ck` — check: If both known, window_end > window_start for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1359ce2cf75608e3cc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8251da57f8a5d744b5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec0e7ad055a60e4bcf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e0f99829a5cbd328b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4a151e20ebd2bf77a3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f149b49b41fd7a4522_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cfabba028715f9e32f_fk` | `data_space_id`, `run_id` | [analytics.report_runs](10-platform.md#analytics-report_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5fc1ed649a7a5e508e_fk` | `data_space_id`, `metric_version_id` | [analytics.metric_definition_versions](10-platform.md#analytics-metric_definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f8e6ccb94d50c9a73_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46eaa9cd77b3a1d710_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a422df788024ec5be0_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_982c6049f29a0d0af3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b8b98b2db1ba67c8ef_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_45cc2e33d9f9299804_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_fc1fd2b5b76b395114_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8638ad482af7296002_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d03829af2a3c5b013f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e08f882b102103f48f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_864ddd42e94c05b69f_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_ade22e37a6ff382c13_ix` | `data_space_id`, `metric_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: metric_version_id |
| `p_696f064edf7614dfdc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-export_deliveries"></a>

## `analytics.export_deliveries`

One exact report export selection and recipient release

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `AED`. **Typed context owner:** yes.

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
| `prepared_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `expires_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `selection_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `report_run_id` | `uuid` | R | `analytics.report_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `disclosure_request_id` | `uuid` | O | `records.disclosure_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.export_deliveries; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_dbd86aa2c00c5ff5cc_ck` — primary key: id
- `p_22dc6c65586d88699a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f30f53c20eb7b56d6f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_34c17d480b2f5e7f7d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4bf44ae195658aa75e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ffbaf83df6a8db69a7_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_3b9f70a4f31bbbf89e_ck` — check: reference_kind_key = 'analytics.export_deliveries'
- `p_efe5b1daa4ae086bde_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_579a78839fa47c43ec_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_858b1e5f4ccd6b975a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_85623753d642320d5f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57060d505267be4b6e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73cdd663a17f4700bd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3eb097a0259af3a3cb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf591198aa37e1e6d1_ck` — check: prepared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fe45da1ac4225a59f8_ck` — check: expires_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aba0dd30736698c4a2_ck` — check: delivered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a2e4fa19d474f60e7b_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22d7f3103441185233_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41ecd110aa7e510334_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7f3d031ea654d8a0f4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_30a72124ebc3d03a5a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6be129b0fbabe1dbf3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0bbf43fe0cbbb4bc0c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_686d4c8358b562a9fe_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_209e77c07059652cee_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ee27d10085a9d9591_fk` | `data_space_id`, `report_run_id` | [analytics.report_runs](10-platform.md#analytics-report_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_deb4ad1e3bc821d320_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ebe93eece32dbe16cf_fk` | `data_space_id`, `disclosure_request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7d116da96a03757329_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_784cdae32315acb991_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e73a678549c32dfd9e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a7217c0ac34422f652_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f32fc33862c5c569c0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4b05f0108f71f164c0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_633670ac76e3dcebd0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2e51efba82974facd4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e711f6967b3d768cb1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0f86fd2381297a97dd_ix` | `data_space_id`, `report_run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: report_run_id |
| `p_89c2fe80ed160a3169_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_bbac00f01d3b768c10_ix` | `data_space_id`, `disclosure_request_id`, `id` | false | disclosure_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: disclosure_request_id |
| `p_af3706614e95b79b34_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="analytics-insight_reviews"></a>

## `analytics.insight_reviews`

One human interpretation/hypothesis and accepted action, not measured truth

**Ownership:** business. **Coverage:** C49. **Specification wave:** W8. **Registered public-ID kind:** `AIR`. **Typed context owner:** yes.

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
| `hypothesis_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `confidence_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `followup_measurement_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `report_run_id` | `uuid` | R | `analytics.report_runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals analytics.insight_reviews; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3edd50d430e32a947c_ck` — primary key: id
- `p_08e570b81cf70224e9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5edb3397d58a4da420_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a5d29072f9e38d9667_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_952448b27d85a382dc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4aad292530a7d6ccf9_ck` — guard: Metric grain/denominator/window/currency and scoped source snapshot fixed; missingness not zero. Prevent many-to-many multiplication and unauthorised aggregate/export/drill-down. Report download rechecks current authority and expiry.
- `p_06c7096f4e7aead9fa_ck` — check: reference_kind_key = 'analytics.insight_reviews'
- `p_17cc2568d56093f151_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_415c80d26951d75e63_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_af6a7d3383bdf7572a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_648c3b5daf9c6b922c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a67e08debf3ae1ff40_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_29de4720a19817cf64_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef0587d42ce54fa197_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_406808976a08e0dd04_ck` — check: hypothesis_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5df2e9bea8294f597_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6d2322e584246a5400_ck` — check: confidence_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9109ecb811867fc45_ck` — check: decision_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_964e9d9df2b50cc14e_ck` — check: followup_measurement_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9539364ea8fbd0c3ae_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_375f440dcf15d813d3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f286581ae3b6d64519_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_108b4c874d3dea832c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e86d58fccde40b7bd0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_162e26b7b01d43ddfe_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_becb60b1c5655521f4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1c13d3a8337176bd2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e23562de1ef27f240b_fk` | `data_space_id`, `report_run_id` | [analytics.report_runs](10-platform.md#analytics-report_runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_99b12e6d7492c2bb56_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_88058d51bca950e633_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8bdf3f0f9904fda3cb_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_621b593113c22d225d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8de648e9b37a19164c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8ed88cd0bc83d3ab9b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6ea70906d904eba635_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0c1937a28f1c86b707_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_95f2b37f6b93a80896_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a43e4fc8abfc103d98_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3dd1f34fa40d713038_ix` | `data_space_id`, `report_run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: report_run_id |
| `p_6ca9c89e31709f4912_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_526c856a9cb748a867_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-definition_versions"></a>

## `automation.definition_versions`

One reviewed manual/automation workflow version

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `ADV`. **Typed context owner:** yes.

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
| `automation_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `version_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `permitted_actions` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `input_contract` | `jsonb` | R | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `fallback_contract` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `capability_id` | `uuid` | O | `iam.capability_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.definition_versions; immutable. |
| `automation_kind_version_id` | `uuid` | R | Pinned code family automation_definition_versions_automation_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1fb651c9c3cc0922e5_ck` — primary key: id
- `p_f401779668026d4e22_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_240521c102d263c23f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_184a3dc8d905af3ee7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_66c03eb6ad95a9550b_ck` — guard: CODE: automation_kind belongs to automation_definition_versions_automation_kind at automation_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bc7edf403a936ea8eb_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_51852997901e12a07c_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_ec9e26f4d3223bb746_ck` — check: reference_kind_key = 'automation.definition_versions'
- `p_9d48e8c8c779bbc39c_ck` — guard: Code automation_kind and automation_kind_version_id either both null or same published family automation_definition_versions_automation_kind; no caller-controlled family.
- `p_2d751a7319f68ae929_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_671421fe63146c4524_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8913d7941072c02dee_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_36d0db2a3413239bb6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b72f7cd00461242219_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74be9535ea9210f8a5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8df3fda4c355915c3_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d75dad321126a47541_ck` — check: automation_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18fd2ec9096987b001_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3763f2088ff86f286b_ck` — check: fallback_contract is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4395c0d91425c9e9a_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a6526d7ac60a60cb12_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f4651d76dcd78bd07a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e16b975c370c24e5b5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5733a0eb36678d0969_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d847e44002d57d55cd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de1298a0e3f50613b1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d34fe56c41262ea23a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a916ef99e81d2830d7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7fd15500ac70a09938_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b8e30dff0abfa5f7dc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a4b9dbf5fdf2e0c69f_fk` | `capability_id` | [iam.capability_definitions](01-foundation.md#iam-capability_definitions) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ae6b94477f1b75fc0b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1950ca3af9106e1cbf_fk` | `automation_kind_version_id`, `automation_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e987a28e8d0e032051_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6262f814a5bb3132c7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_63d384fee7356cc035_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f1457ddf5ca5ba9e2d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_483b1029feb7852be2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c4293b5ff207f82f6b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e42c35ee7ce5bc75ad_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c0597fb1039e6193bf_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c003afcae3acbaa946_ix` | `data_space_id`, `capability_id`, `id` | false | capability_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: capability_id |
| `p_34215850b256e5adcd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-runs"></a>

## `automation.runs`

One scoped automation execution with actual actor/context

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `ARR1`. **Typed context owner:** yes.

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
| `started_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `failure_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cost_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cost_currency` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `definition_version_id` | `uuid` | R | `automation.definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `operation_id` | `uuid` | R | `platform.logical_operations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `context_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.runs; immutable. |
| `run_state_version_id` | `uuid` | R | Pinned code family automation_runs_run_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6b603692f828267d3b_ck` — primary key: id
- `p_e25029c91d5c560acc_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1d45863674cb6f3aaa_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ba26ff39904688b727_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ffb4fec8240a20479b_ck` — guard: CODE: run_state belongs to automation_runs_run_state at run_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5362624e05dc2e523d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4d7c282eacbc21b967_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_4b0f507c57e598fcc4_ck` — check: reference_kind_key = 'automation.runs'
- `p_291b90314262e78099_ck` — guard: Code run_state and run_state_version_id either both null or same published family automation_runs_run_state; no caller-controlled family.
- `p_f6a0307b982187b07b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_599b20d25578d73260_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7b0305936a23fdd4e6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_54aa281dba94b2a322_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be973d96ec8035bb07_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fba407841bda0c63f6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4eb863ccdc4b0be505_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_809eef1f115371beb4_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_70794d744c30a2466c_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4491cf19440ed91c54_ck` — check: run_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_412ff9c0ff078e7223_ck` — check: failure_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e1f187287123005403_ck` — check: cost_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_cd121980ae7894e7e9_ck` — check: cost_currency is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19fc5fd531cdea11f0_ck` — guard: cost_currency if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_5f45a709de8b7a9833_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6af4dae930e01907ef_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_19cd0f535e9dad3e66_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_82fe25d28b69eb643d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8b882beda95f9076fa_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e7236caa92edc3aaa4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5737a9d9f5991b8ef3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7e29cb14e3561be8a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_699d95746ad0086ae4_fk` | `data_space_id`, `definition_version_id` | [automation.definition_versions](10-platform.md#automation-definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9cb4479edacb4d2a26_fk` | `operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cbc6f159945f6b0c34_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_88aa440ffbc1ccb1bc_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e033d273033d72d7ca_fk` | `run_state_version_id`, `run_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5a64724def44a6b394_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_14a6c55c96d625bc6d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1a37d3cd145ab9d671_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b75391544ccc559385_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_36a5f62684ba24ebe8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3a353c97fc72a7d057_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e980d917afa9203cad_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_26eb0cb279f69f9647_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_192883baeea36dcb6f_ix` | `data_space_id`, `definition_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_32c7843d42396209d4_ix` | `data_space_id`, `operation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: operation_id |
| `p_1f4b05de015d3ac2af_ix` | `data_space_id`, `context_reference_id`, `id` | false | context_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_78522ef687a65657c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_d8810df16734346d2d_ix` | `data_space_id`, `run_state`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-step_attempts"></a>

## `automation.step_attempts`

One recorded tool/model/manual step attempt

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `ASA`. **Typed context owner:** yes.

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
| `step_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `result_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_digest` | `bytea` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_digest` | `bytea` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `tool_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `error_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `automation.runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `operation_attempt_id` | `uuid` | O | `integration.operation_attempts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.step_attempts; immutable. |
| `result_kind_version_id` | `uuid` | R | Pinned code family automation_step_attempts_result_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a690c52499e9e5f7b7_ck` — primary key: id
- `p_881627d6c5fdb0d11d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ae057a86177a129d4e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_987d0df926122b1a26_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_52687742992e978f3c_ck` — guard: CODE: result_kind belongs to automation_step_attempts_result_kind at result_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_787ae5aaaa5966c9d6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_79ddae9e5e42f2b514_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_6ca7913e1f03d6e36d_ck` — check: reference_kind_key = 'automation.step_attempts'
- `p_e0fa3fe4f14d3bb0f1_ck` — guard: Code result_kind and result_kind_version_id either both null or same published family automation_step_attempts_result_kind; no caller-controlled family.
- `p_20817841960d4c2f5c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c2ac412f79090a5c58_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8dba32b75af6a7c1c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_15ea67f56cb0fc6fa5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_33f85341384a7e003d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_feae33a132ef3b35b3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_885e3e60643595fa16_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e994ab7150399f3172_ck` — check: step_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_098abba1ac0ea95b34_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_923bd0722a44233667_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9bb01ea36eea305d12_ck` — check: result_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb6a23a91f0a082385_ck` — check: tool_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20590033c521c9ec15_ck` — check: error_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d75372031b07302051_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56093eb1cfcc2cf106_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1bafbedecd8fe3ab02_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ac495fcd7d8199357c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84bec2310c5266ce0d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b464ecab4544df425b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e3c72f92549824b89_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dfadd889e175a06a0e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8e307fc3f1f00c03db_fk` | `data_space_id`, `run_id` | [automation.runs](10-platform.md#automation-runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ace6cb856acb2573fe_fk` | `data_space_id`, `operation_attempt_id` | [integration.operation_attempts](10-platform.md#integration-operation_attempts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ef03844073eed31151_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e77d206631c38c2210_fk` | `result_kind_version_id`, `result_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a42b6744cdc5c58248_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2271cc3ede4f0dac33_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0d56c7a2c709cb9078_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5522b33aef47ca08ae_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_739a8e006355ecbf0c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_31ecafb68f67a8300f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f5811e0ba063cdb991_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_45a258b41bac055e03_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_db488f0e2b9be0d606_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_028e5a344d2780425f_ix` | `data_space_id`, `operation_attempt_id`, `id` | false | operation_attempt_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: operation_attempt_id |
| `p_c3feb8607d1380aa9d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-knowledge_versions"></a>

## `automation.knowledge_versions`

One sourced maintained knowledge item/revision

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `AKV`. **Typed context owner:** yes.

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
| `knowledge_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `title` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `content_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `valid_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `valid_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `review_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `automation.knowledge_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.knowledge_versions; immutable. |
| `knowledge_kind_version_id` | `uuid` | R | Pinned code family automation_knowledge_versions_knowledge_kind; code and version either both present or both null. |
| `review_state_version_id` | `uuid` | R | Pinned code family automation_knowledge_versions_review_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_346effa468c6d1653b_ck` — primary key: id
- `p_1e0b0a7cedd0691fd9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6a6316bfd1cb29a407_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4e0d81aefb0767de65_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a2abc5310e224181ca_ck` — guard: CODE: knowledge_kind belongs to automation_knowledge_versions_knowledge_kind at knowledge_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_947618c67939442906_ck` — guard: CODE: review_state belongs to automation_knowledge_versions_review_state at review_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1fc5df0992d8d3962c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_591fd3827ab681383d_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_31154ad051168e728a_ck` — check: reference_kind_key = 'automation.knowledge_versions'
- `p_0a7d2a6501b703bfca_ck` — guard: Code knowledge_kind and knowledge_kind_version_id either both null or same published family automation_knowledge_versions_knowledge_kind; no caller-controlled family.
- `p_d5973d239009f57180_ck` — guard: Code review_state and review_state_version_id either both null or same published family automation_knowledge_versions_review_state; no caller-controlled family.
- `p_696302dfe19965f670_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_60a35976a96d3f7524_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f632908be78f7728cd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3b6d1ba87b55fbda90_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26afa0b8a9ce0fe4a9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0dae5d00ef936a775c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_980c6c5f02b80a78b7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f8a83782bb1bfd1c7_ck` — check: knowledge_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e4f43ab5f29a1e9620_ck` — check: title is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_837cf16e7d4b5fb564_ck` — check: content_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_866e14d0bb45008c44_ck` — check: valid_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f6a7004b121de911a3_ck` — check: valid_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0b82f83d42fba4982b_ck` — check: source_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbd09b9073c9053548_ck` — check: review_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24faf5630f3d9b1130_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0fa7138394b4245c16_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b8059ad2ea3be3654_ck` — check: If both known, valid_until > valid_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2e6d8e70b000f02876_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2138ed75f470a9dc6a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a4f480a0e8b2ebd83f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_50280604e324eb6101_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9351d2dc3d5c01a21_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6413768e2438f875cc_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_98687725f103c0b27a_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1b97982d3610a210b6_fk` | `data_space_id`, `previous_version_id` | [automation.knowledge_versions](10-platform.md#automation-knowledge_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_325e71a25abb5c6d16_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a65408b641e28614b_fk` | `knowledge_kind_version_id`, `knowledge_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_22285c996557323e30_fk` | `review_state_version_id`, `review_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9ca3fbc60adcc9f52c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5bd38e5ff4c09bd0dc_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_039ed4d0bcfc1dd207_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_043e81323490decf6d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0aa2b0e642577c0176_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_00b01891c9f4617dfe_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c1b11bfa30daa0199d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7bc67a0cdfbb3f2545_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_251f310f016a201de7_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_48f8457c82afc34780_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_e61d28c7a66ce28680_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-knowledge_source_links"></a>

## `automation.knowledge_source_links`

One exact source anchor supporting a knowledge claim

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `AKSL`. **Typed context owner:** yes.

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
| `source_anchor` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `support_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `captured_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `limitation_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `knowledge_version_id` | `uuid` | R | `automation.knowledge_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.knowledge_source_links; immutable. |
| `support_kind_version_id` | `uuid` | R | Pinned code family automation_knowledge_source_links_support_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c5bc7c2c6943da0557_ck` — primary key: id
- `p_6d4f697ea2cf781b03_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9f87a2dbe0a3b6f7fc_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_76c904c7ed8bc25640_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_50d350e869966e356e_ck` — guard: CODE: support_kind belongs to automation_knowledge_source_links_support_kind at support_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_30960054a070db2491_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_555bc21e76c1bb638d_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_938b73e73eedb815c0_ck` — check: reference_kind_key = 'automation.knowledge_source_links'
- `p_0207903348e1d3c2e0_ck` — guard: Code support_kind and support_kind_version_id either both null or same published family automation_knowledge_source_links_support_kind; no caller-controlled family.
- `p_742000f2d57c36e3a2_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8ee955851dba013b29_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_97892d984940c589ca_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_528d3d7f4eb448118e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_309aa66754b8c31722_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_860ad2737644b823f0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_746e8e15378ca8c9c9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4010ec3c3b919c4408_ck` — check: source_anchor is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8481cbe302da87ace_ck` — check: support_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8862ed1bfdd8402b5d_ck` — check: captured_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4ad67e7ec741f90909_ck` — check: limitation_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2bc1873635230a6296_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f05607d32e8e3b112f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a4b5292333607ea4d1_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ff142d4e4c9cbd3f2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_001fdfccf0f85fda19_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35955f45ae533e52d4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0b999d5d25c88f21cb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_89196588d5804a81d0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ee3024308edcbfa854_fk` | `data_space_id`, `knowledge_version_id` | [automation.knowledge_versions](10-platform.md#automation-knowledge_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ea7a80e0f197be96bf_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_107bbad713afe1cf73_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_185d58575b7707851c_fk` | `support_kind_version_id`, `support_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3c8d59c3be789a1fcb_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4a700a0d528d879aa9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a7ada4030ddd87b778_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_67887fa3981c8fe3f1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_858681cd2f9739cc07_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9a4bc180400c2b81e1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_db3cb1dfd583102abf_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_465aa686003c72299b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f48ee096591366536e_ix` | `data_space_id`, `knowledge_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: knowledge_version_id |
| `p_02da1238bb2d9d7a70_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_20a7e38a9809c38149_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-input_selections"></a>

## `automation.input_selections`

One authorised evidence/knowledge portion supplied to an exact run

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `AIS`. **Typed context owner:** yes.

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
| `selected_portion` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `purpose_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `input_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `automation.runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `knowledge_version_id` | `uuid` | O | `automation.knowledge_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.input_selections; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ab6e3bdd1e3a4560b2_ck` — primary key: id
- `p_2913827e8054779733_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9274091177ee0fcc4a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b02cbc9fc74c032cf5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_49d8c434a9db7a7a67_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_98f5835bb5a4354755_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_26d9a72b9988e66988_ck` — check: reference_kind_key = 'automation.input_selections'
- `p_f74baf2dc644b31dc3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ceec29c6a52bff4048_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_41ae5fbbcb286b5fd1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3aee733d105f1340c0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b8f908b626a754955_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b217f4901a89365001_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13b0ec059672e09184_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_257d826f8beec81e38_ck` — check: selected_portion is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da44460e107bf88fbf_ck` — check: purpose_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_baf80f15bcd43686e9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_86cee7ee9030b71681_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f80d2b4e37e957ba13_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0fce1feebc3197b0ff_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_57b512fe3784823710_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8b6bfb2fb22062a94c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_71570abf6c0dd157eb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_910f3699154fe2a7ef_fk` | `data_space_id`, `run_id` | [automation.runs](10-platform.md#automation-runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ce572df85d1883d84_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b68700d799092c4701_fk` | `data_space_id`, `knowledge_version_id` | [automation.knowledge_versions](10-platform.md#automation-knowledge_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_74f866593b132ceb8a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_07a436a718de83ccc8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5fcf7c434df1fc8456_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f96670207b273fc4ed_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ee800a4b6d044bf077_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_47221c4188dc401971_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_668001804b83bc8089_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0ec05ca53ca9243690_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_dd239d0c3af50ed90c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0e7b09e0b6858f6e85_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_e2316ae2e0d8c79016_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_1d3319e0f8e4b12b25_ix` | `data_space_id`, `knowledge_version_id`, `id` | false | knowledge_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: knowledge_version_id |
| `p_9231d2b0e959fd17c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-model_invocations"></a>

## `automation.model_invocations`

One model/prompt configuration and exact invocation metadata

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `AMI`. **Typed context owner:** yes.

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
| `model_identifier` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prompt_version` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `input_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `output_digest` | `bytea` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `token_counts` | `jsonb` | O | Versioned bounded JSON object/array with allowlisted registered keys and typed values; no SQL, secrets, unchecked clinical/financial payload or permission widening. Max 64 KiB serialized; absent remains null unless required. |
| `cost_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `automation.runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.model_invocations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f1f645c693e0934696_ck` — primary key: id
- `p_560e83a168688b43f2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7c8bc912c26e530773_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_78965dcfb1f9d25d40_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ef8f2b0fd8a84a22c7_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2327ec9896bde0b0c9_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_f731600f85f4479bab_ck` — check: reference_kind_key = 'automation.model_invocations'
- `p_63e16c120113f5448c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5feb5855c0caea6567_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7747db895b56b82e95_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5d2e32d702800e9199_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_54ee8622ca7a1074b3_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e4039f27b56022ef3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48f7fbf616219868f3_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9a5cb5627d16bf2d0_ck` — check: model_identifier is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_99f6160920e3ceb9b5_ck` — check: prompt_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd2f302fc47a139737_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_82373865e8028ff2ff_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5914a4c14fb3bcce38_ck` — check: cost_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_388404a8a3a2fb13d6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9561a90863be4e7bf_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_927493edcb72a891ef_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f228e9336e645c5bd6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e6ed1630f923bae151_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f07413a61209ef7d4d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4ecc5ba32b2717a8d2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dcc61c28a285a40e4e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_abf8e11e8728550066_fk` | `data_space_id`, `run_id` | [automation.runs](10-platform.md#automation-runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_60143ee09e595908a7_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e192b0903a715458f7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d6a768a7c3e21110b7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3ff4243d1338e81d1c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_642bd598efeb9fde3d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_99ddbfff0932118e03_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d520769a0ed57ee95a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_21c428e79e45e7165c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_bb5f3586d71f1c13c1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f8152b34ebd3477fbd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_656d2c78ac601febd0_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_94c59ae24948a5ff66_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_c39cf5bfe09ffaf92c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-evaluations"></a>

## `automation.evaluations`

One measured task-level evaluation against a baseline and review

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `AEE`. **Typed context owner:** yes.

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
| `task_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `baseline_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `measured_error` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `measured_review_time` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `correction_cost_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evaluated_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `definition_version_id` | `uuid` | R | `automation.definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.evaluations; immutable. |
| `task_kind_version_id` | `uuid` | R | Pinned code family automation_evaluations_task_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_420319018f76200457_ck` — primary key: id
- `p_c74392b41c8227cbb8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4aff97739a67253a49_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9e246cd12ebe1dd545_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f2804c1dc83704adb3_ck` — guard: CODE: task_kind belongs to automation_evaluations_task_kind at task_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_33d2cd36f55c13e438_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cdf1d3208acf09c0f8_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_cbdbd956af3ad3cf1b_ck` — check: reference_kind_key = 'automation.evaluations'
- `p_6e7c051ee757a52f18_ck` — guard: Code task_kind and task_kind_version_id either both null or same published family automation_evaluations_task_kind; no caller-controlled family.
- `p_489c73849575312d5b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5c330f842701a3d1c9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_246d01b923fd1ef934_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e79ca857cb7446b01a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9520c80b01570f885_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20dd7197ba3d7a0581_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01ad77a945c29aba63_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_465e0cf9ce061af3ab_ck` — check: task_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff61828b08616f0d09_ck` — check: baseline_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72e04fb86a209146fb_ck` — check: measured_error is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c055f785066ab62b5e_ck` — check: measured_review_time is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_3c82342ffc946b6cc9_ck` — check: correction_cost_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fa676a96fb0c9f5cc_ck` — check: evaluated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3994c8abfc0ce7abd2_ck` — check: outcome_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a4e7fc41b0172b44c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c254ad2aaef4a98a0c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f1a14c7500bdc0edec_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_14a844268769d730cf_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f89dff2d42675dc4ec_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9fe6134b145822de7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d3fa90400cc1fe227_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2ab73253e1cf203774_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ac49b9ddddd3817d95_fk` | `data_space_id`, `definition_version_id` | [automation.definition_versions](10-platform.md#automation-definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_106c8779c421a421fc_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a623d51f812372799f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_36df0ef2c83f159519_fk` | `task_kind_version_id`, `task_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fbd5ca19ab5fd48089_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ce36bca0e56acb6995_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fd59aec4379b682020_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_daa1493e77dce5ea99_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_50615503b94d198d75_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_af2c9f863771974b2a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f3b84118b56951d644_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e17e146787b44a12bf_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0b50e74de3edae9bb3_ix` | `data_space_id`, `definition_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_957ccf1d5fec737b38_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_8ba60cb72cb8f0afce_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="automation-proposal_reviews"></a>

## `automation.proposal_reviews`

One human acceptance/rejection of an exact proposed effect

**Ownership:** business. **Coverage:** C50. **Specification wave:** W8. **Registered public-ID kind:** `APR`. **Typed context owner:** yes.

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
| `reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `proposed_effect_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `rationale_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `run_id` | `uuid` | R | `automation.runs`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_request_id` | `uuid` | R | `iam.authority_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `effect_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals automation.proposal_reviews; immutable. |
| `decision_code_version_id` | `uuid` | R | Pinned code family automation_proposal_reviews_decision_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_dd4c1dcae86c06ba9d_ck` — primary key: id
- `p_0eb7e54485afb85094_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_70cfbc46aaf6978f00_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2dd78f241fc644e28b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7a3f4d768802f6c877_ck` — guard: CODE: decision_code belongs to automation_proposal_reviews_decision_code at decision_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_64271e0992d84827b0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e3b012988891ac265a_ck` — guard: Knowledge/source/selection/model/prompt/tool versions explicit; current input authority checked. Human review binds exact proposed effect; automation cannot attest/post/share/approve beyond its actor. Replay safe, failures route to fallback; evaluation never assumes efficacy.
- `p_6de87e8ae335d40c0b_ck` — check: reference_kind_key = 'automation.proposal_reviews'
- `p_04fc8190956b22fde2_ck` — guard: Code decision_code and decision_code_version_id either both null or same published family automation_proposal_reviews_decision_code; no caller-controlled family.
- `p_aedc0036ca9b70e2ed_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c461dd14d7e5f37a49_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1882ba58669b67fbb8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_75bd34fe19ce8d9f14_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9553c2ae752ac93446_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee33a6e8d701e14eec_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19d9fc652187ec2b3a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f6fa366fdc2c3e9f65_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f0f88841c5933b4f0f_ck` — check: decision_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27b05be0669c357442_ck` — check: rationale_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0187d7ce4eec90522_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3fc576e10e03240826_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5c780575912c217ac4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0d0d4129ea4da06ff_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c98c029dd5ce589d42_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d2b4dbe3ca97af54cf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a20dccf3985126a276_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6e255335d2f324f260_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2cd8563b06bca4ddb7_fk` | `data_space_id`, `run_id` | [automation.runs](10-platform.md#automation-runs) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6876a7f7783299b9ae_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7ff51592860ac30ba_fk` | `effect_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa3e476c36f328a23b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_89fcc8a6fc410bac01_fk` | `decision_code_version_id`, `decision_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9fe63fc29277edeffd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0580f4201223358b32_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_dfd5f544bed12bceaa_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9f616113a6518439a4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5bfd40427c0dc21231_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6af11d38c600a360a4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2e2938a83f8aa17cf6_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c5aff6eb80481eee35_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c86be0afe763a2faaa_ix` | `data_space_id`, `run_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: run_id |
| `p_2b1db3c494e139e9b6_ix` | `data_space_id`, `authority_request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_a5c1e19aad16e9c6fe_ix` | `data_space_id`, `effect_reference_id`, `id` | false | effect_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: effect_reference_id |
| `p_6eba33bf080094040b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disclosure_proposal_versions"></a>

## `records.disclosure_proposal_versions`

Immutable proposed disclosure material before authority decision, avoiding selection/approval circularity

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RDPV`. **Typed context owner:** yes.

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
| `recipient_snapshot` | `text` | R | Exact proposed permitted recipient/contact material, restricted field access. |
| `purpose_text` | `text` | R | Exact proposed purpose. |
| `material_digest` | `bytea` | R | SHA-256 of recipient, purpose and selected item material. |
| `sealed_at` | `timestamptz(6)` | C | Actual seal time before approval. |
| `expires_at` | `timestamptz(6)` | C | Known proposed future-access expiry. |
| `request_id` | `uuid` | R | `records.disclosure_requests`; Concrete same-business relationship; source uncertainty retained when optional. |
| `previous_version_id` | `uuid` | O | `records.disclosure_proposal_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disclosure_proposal_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_39dd3a422da876b9d0_ck` — primary key: id
- `p_40e7586163b7fc2e72_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bbcaa960498f37a41f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9847e6e6afcf4a15c1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_75c2d44273ccc7f708_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5233fb0416b1dca47e_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_e2e8466a46acfc0df4_ck` — guard: Seal digest covers every exact source item/projection/derivative plus recipient/purpose/expiry. No semantic edits or child additions after sealing; approval targets this proposed version, not the subsequently approved selection row.
- `p_95d2eea8ea8e59c1e7_ck` — check: reference_kind_key = 'records.disclosure_proposal_versions'
- `p_4a1abe0c0b205766fd_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3a4f8b1a025b436e22_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a63ac2da4381d2eb73_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7d80dc72178d1dbe43_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6acd4729286feea6d1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_177d2799251d048c30_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e061deb7e1e181333e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a8e1f61cf625e6cd38_ck` — check: recipient_snapshot is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63842d6e369586095e_ck` — check: purpose_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e41f4721f9560fe142_ck` — check: sealed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d2ed9ae3746c2d8aba_ck` — check: expires_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9730b8edcf9e645967_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6caff7eec0a1d5773c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_611d5cc02ff6b4b962_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f06a5e9abaf33994fa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c087e3fa7331c8d1f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_da7649db19a35a48b8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e3e618c13d4d89027_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0eca65a5285e9fbf42_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_14a0637ffefcff354e_fk` | `data_space_id`, `request_id` | [records.disclosure_requests](10-platform.md#records-disclosure_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_77803e450112e9bafd_fk` | `data_space_id`, `previous_version_id` | [records.disclosure_proposal_versions](10-platform.md#records-disclosure_proposal_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f44b16469ad4a7dd4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_becbe569f3f92e49ac_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ea458848ced444fd62_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f6cc79fd0bdd52a4b8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_318464c08acef2c052_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_45a88f9e431cdc60ea_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ac4dc8d0451ba32f77_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5f01331a2abd622c67_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_50f4abaeb680623b6f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1648a768d967a004bd_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_8d4072d656acbe65b3_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_ac08dfc8e9409ba229_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="records-disclosure_proposal_items"></a>

## `records.disclosure_proposal_items`

One exact proposed source selection without requiring a not-yet-made approval

**Ownership:** business. **Coverage:** C43. **Specification wave:** W1. **Registered public-ID kind:** `RDPI`. **Typed context owner:** yes.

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
| `document_selection_note` | `text` | C | Required when selecting document pages/portion rather than a field projection. |
| `page_start` | `bigint` | C | One-based actual page if bounded page selection is used. |
| `page_end` | `bigint` | C | Actual final selected page, not an invented page count. |
| `proposal_version_id` | `uuid` | R | `records.disclosure_proposal_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `source_reference_id` | `uuid` | R | `platform.record_references`; Concrete same-business relationship; source uncertainty retained when optional. |
| `field_projection_version_id` | `uuid` | C | `iam.field_projection_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `derivative_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals records.disclosure_proposal_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_00e1e0427870fb722a_ck` — primary key: id
- `p_be99036484f78fbab0_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a27d1102af08a1feed_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_00562df473738b0f99_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_75bba9d4f21d30aaa1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_620038149ea4bf3baa_ck` — guard: Consent/refusal, representation and disclosure are distinct exact scopes. Redacted derivative preserves original and reviewed excluded portions. External receipt never implies clinical review or generic sharing permission.
- `p_f040cf92dc5ffe7f23_ck` — guard: At least field_projection_version_id or nonblank document_selection_note; page_start/page_end paired, positive and within actual source page count where known. Selected derivative belongs to the same original source; no permission inferred from file possession.
- `p_0cf6dcb2d66fc129fb_ck` — check: reference_kind_key = 'records.disclosure_proposal_items'
- `p_5ce8fed5ac2e100600_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_dbf8f1f02e86a6f4d5_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7476268beff3da7533_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_547b4d461bde3b501b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3540bb957e8f707496_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6635de61dafbe13695_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_802bd49b79839ae6de_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86f43f385bf162d7f1_ck` — check: document_selection_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ec2a7c47ffb24902d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dd4544e7c3b6b0b315_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4dffa0914179209158_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e997bc3f13111cf30_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a7bbc8cc3e377bc98_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e8c9b5059bd4554a4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c280cec705861a5c88_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30107388ca87f13fdc_fk` | `data_space_id`, `proposal_version_id` | [records.disclosure_proposal_versions](10-platform.md#records-disclosure_proposal_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8e7ab1ae517db98fcb_fk` | `source_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_94788c97bee3c8d593_fk` | `data_space_id`, `field_projection_version_id` | [iam.field_projection_versions](01-foundation.md#iam-field_projection_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a6b83a97f0751c498_fk` | `data_space_id`, `derivative_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2b590fc015876c8ea6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4221cd0b36559b9c8b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e0df3845969031983c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7ffcb16bb3298ac1c4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1c9a6f30677fafd65e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_18611a5b02daa75d30_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_18ac6b38c1685acdcf_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_06a24b667f9e244c51_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6e20b1f78c15ba959c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8dd786a7d7a5f65f65_ix` | `data_space_id`, `proposal_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: proposal_version_id |
| `p_3436326f49d1e4f706_ix` | `data_space_id`, `source_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: source_reference_id |
| `p_72cacb28a94fb311e0_ix` | `data_space_id`, `field_projection_version_id`, `id` | false | field_projection_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: field_projection_version_id |
| `p_ea52bb7e57d5720c55_ix` | `data_space_id`, `derivative_evidence_version_id`, `id` | false | derivative_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: derivative_evidence_version_id |
| `p_bc76e89489183a5110_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-option_presentation_versions"></a>

## `applications.option_presentation_versions`

Business-scoped label/chip/icon override for an exact governed option; not workflow semantics

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `AOPV`. **Typed context owner:** yes.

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
| `display_label` | `text` | R | Nonblank permitted presentation. |
| `colour_token` | `text` | R | Allowlisted semantic palette token; no CSS/HTML. |
| `icon_key` | `text` | O | Registered icon key. |
| `effective_from_at` | `timestamptz(6)` | R | Actual activation. |
| `effective_until_at` | `timestamptz(6)` | O | Superseded/withdrawn instant. |
| `option_value_id` | `uuid` | R | `reference.code_values`; Concrete same-business relationship; source uncertainty retained when optional. |
| `previous_version_id` | `uuid` | O | `applications.option_presentation_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.option_presentation_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7e356561c55aa7f82a_ck` — primary key: id
- `p_98126d262bfe1db220_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ea6acdf61324e0fb57_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f7a9b97f4c3e8b1d35_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3d170034c57e984477_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c5903c4c14755fbd86_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_ecf52fc63553bf706c_ck` — guard: One active override per business/option/as-of instant; token/label cannot change code family, meaning, transition, action or authority. Previous version retains source display.
- `p_a8e414aaf8c826fea3_ck` — check: reference_kind_key = 'applications.option_presentation_versions'
- `p_f9b446be60550e0b96_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_88c66764bbb978c4b0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ed880823d256471d4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2ad673b963d130cb75_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf0c91e60b97317b14_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_059866d1b018b18c74_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e231a9a4565e3b6685_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b0162f6b87bbbaa0f9_ck` — check: display_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e48a713536f771f087_ck` — check: colour_token is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_925a4ba04025aafc17_ck` — check: icon_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8091421f362044b0d_ck` — check: effective_from_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9530c621b1e88a0165_ck` — check: effective_until_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_19d7d9e9ef5c4ba074_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d004c5783ae92d7c9e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8c80c7d95ee07e0957_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6bfead34f5b3c23110_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5552c718c5fbd5c875_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35754fbf6dc56b8696_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9804029faa70eaff6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db1ff60ed1b4d4e172_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5ae9e60deee07e6bd4_fk` | `option_value_id` | [reference.code_values](10-platform.md#reference-code_values) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_17d009f900c0ea0274_fk` | `data_space_id`, `previous_version_id` | [applications.option_presentation_versions](10-platform.md#applications-option_presentation_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1943625f00a78a63d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ddacfca6a680c56a9f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2344e6ca3883310aa6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9065a5816f52bf70cd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_296c826e9670154008_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7cb8b609676549db7c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2def1b8a33d0e111b5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_88a7a15d1016a84b56_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_346a6593a20d9e02e7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a4df27fa13dfb0185c_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_533452f1be52044578_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="applications-page_configuration_versions"></a>

## `applications.page_configuration_versions`

Business/page defaults below user preferences, never overriding current authority

**Ownership:** business. **Coverage:** C47. **Specification wave:** W7. **Registered public-ID kind:** `APCV1`. **Typed context owner:** yes.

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
| `page_key` | `text` | R | Registered central route/page key. |
| `default_page_size` | `bigint` | R | Integer 1..200. |
| `allowed_column_keys` | `text[]` | R | Subset of registered page columns and actor projection. At most 256 distinct registered keys in declared order; values checked against the exact capability/field/column contract, never concatenated into SQL. |
| `default_sort_keys` | `text[]` | R | Registered stable sort keys. At most 256 distinct registered keys in declared order; values checked against the exact capability/field/column contract, never concatenated into SQL. |
| `default_filter_context` | `jsonb` | O | Bounded typed filter operands, no SQL. Bounded versioned JSON, max 64 KiB, registered typed keys/operands only; no executable SQL or arbitrary clinical/financial fact payload. |
| `effective_from_at` | `timestamptz(6)` | R | Actual version activation. |
| `effective_until_at` | `timestamptz(6)` | O | Known withdrawal. |
| `projection_version_id` | `uuid` | C | `iam.field_projection_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `previous_version_id` | `uuid` | O | `applications.page_configuration_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals applications.page_configuration_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1733ca8dd1402624c9_ck` — primary key: id
- `p_1b5c8608baab6fd864_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_602305c44f529a6cc2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_26ba00e1c6f6b8e9d7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6467bff7f9a03e1351_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d177c22ff0d7980fea_ck` — guard: Channel membership and preferences cannot widen authority. JSON keys/actions/columns/sorts are bounded metadata references, never SQL. Public enquiry not booking; company support session scoped/expiring; commercial bill remains distinct from patient bill.
- `p_fa65c660d150356b69_ck` — guard: default_page_size 1..200; registered page/column/filter/sort keys only; user values bounded by page contract and current projection. One active version per business/page. No dynamic SQL or arbitrary executable JSON.
- `p_49cbac3b620e784897_ck` — check: reference_kind_key = 'applications.page_configuration_versions'
- `p_44b0367ff3a1af7a5f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_09a0808b58b65818ee_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e6908fb237df335c0b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8b9bd4b76f4097a203_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0d4fcc905f8df4d57_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b1cb347efa1109dd6b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64ce60ae90045bf03d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f897cdd7e03bfa4b51_ck` — check: page_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b1c8a1e10553b9db5_ck` — check: effective_from_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4326ccdc5b23218ca7_ck` — check: effective_until_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0d85aff8461462161a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c01beccece18f14ad_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8eae6f46609e3c91fc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f2b4ac184aa2a3f792_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7ee38b9236dc7dcd4c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_057c4026572061853f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_80e3ec5071ddfe4096_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ccd9051e2220ee006_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f01eb8f4ef4ae6196e_fk` | `data_space_id`, `projection_version_id` | [iam.field_projection_versions](01-foundation.md#iam-field_projection_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_91d385f3fbd4e18532_fk` | `data_space_id`, `previous_version_id` | [applications.page_configuration_versions](10-platform.md#applications-page_configuration_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ecc7194102153004f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f32678d660494cd99f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_423e73f71eb8aaabbe_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b1b2fc43457259b3d1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_dc4d2982f2c37d84d3_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a8ac49b4e4155a2420_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_381ba5e9e6f8353012_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_860028306e39870c41_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5a53a1af14fcf123f7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_047cf7dcb509bd7bc9_ix` | `data_space_id`, `projection_version_id`, `id` | false | projection_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: projection_version_id |
| `p_188503961fb5172da6_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_ae090d7fe292ec482b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
