# Clinical — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [clinical.clinical_contacts](#clinical-clinical_contacts) — A patient-specific actual consultation/care contact, not an appointment or entire course.
- [clinical.clinical_participations](#clinical-clinical_participations) — Actual source role of one contributor in a contact.
- [clinical.anatomical_targets](#clinical-anatomical_targets) — Physical mapping of anatomical_target; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md
- [clinical.findings](#clinical-findings) — Physical mapping of finding; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md
- [clinical.clinical_assessments](#clinical-clinical_assessments) — Physical mapping of clinical_assessment; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md
- [clinical.finding_target_links](#clinical-finding_target_links) — Physical mapping of finding_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md
- [clinical.assessment_finding_links](#clinical-assessment_finding_links) — Physical mapping of assessment_finding_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md
- [clinical.plan_versions](#clinical-plan_versions) — Physical mapping of plan_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_item_intents](#clinical-plan_item_intents) — Physical mapping of plan_item_intent; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_item_versions](#clinical-plan_item_versions) — Physical mapping of plan_item_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.performed_works](#clinical-performed_works) — Physical mapping of performed_work; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.work_plan_links](#clinical-work_plan_links) — Physical mapping of work_plan_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_assessment_links](#clinical-plan_assessment_links) — Physical mapping of plan_assessment_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_revision_links](#clinical-plan_revision_links) — Physical mapping of plan_revision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_intent_replacement_links](#clinical-plan_intent_replacement_links) — Physical mapping of plan_intent_replacement_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.plan_item_target_links](#clinical-plan_item_target_links) — Physical mapping of plan_item_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.work_target_links](#clinical-work_target_links) — Physical mapping of work_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.work_evidence_links](#clinical-work_evidence_links) — Physical mapping of work_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [clinical.clinical_reviews](#clinical-clinical_reviews) — Physical mapping of clinical_review; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.review_evidence_links](#clinical-review_evidence_links) — Physical mapping of review_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.contact_evidence_links](#clinical-contact_evidence_links) — Physical mapping of contact_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.assessment_evidence_links](#clinical-assessment_evidence_links) — Physical mapping of assessment_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.assessment_review_links](#clinical-assessment_review_links) — Physical mapping of assessment_review_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.plan_review_links](#clinical-plan_review_links) — Physical mapping of plan_review_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md
- [clinical.scoped_care_decisions](#clinical-scoped_care_decisions) — Physical mapping of scoped_care_decision; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [clinical.plan_item_decision_links](#clinical-plan_item_decision_links) — Physical mapping of plan_item_decision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [clinical.work_decision_links](#clinical-work_decision_links) — Physical mapping of work_decision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [clinical.decision_evidence_links](#clinical-decision_evidence_links) — Physical mapping of decision_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [clinical.decision_communication_links](#clinical-decision_communication_links) — Physical mapping of decision_communication_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [clinical.note_versions](#clinical-note_versions) — One original, amended or addendum clinical note version
- [clinical.attestations](#clinical-attestations) — One signature/attestation of an exact clinical evidence or note version
- [clinical.history_items](#clinical-history_items) — One reported clinical history item with informant and uncertainty
- [clinical.allergy_statements](#clinical-allergy_statements) — One source-attributed allergy/intolerance or explicit uncertainty statement
- [clinical.medicine_use_statements](#clinical-medicine_use_statements) — One reported actual/current/recent medicine-use statement
- [clinical.medicine_reconciliations](#clinical-medicine_reconciliations) — One review occasion comparing stated medicines and instructions
- [clinical.medicine_reconciliation_items](#clinical-medicine_reconciliation_items) — One medicine statement considered in an exact reconciliation
- [clinical.longitudinal_problem_links](#clinical-longitudinal_problem_links) — One assessment/problem carried into longitudinal review with explicit provenance
- [clinical.measurement_series](#clinical-measurement_series) — One defined repeated-measurement context, not a compulsory generic chart
- [clinical.measurement_series_items](#clinical-measurement_series_items) — One existing finding in a repeated series
- [clinical.order_versions](#clinical-order_versions) — One issued service/investigation order revision
- [clinical.order_items](#clinical-order_items) — One requested test/service in an exact order
- [clinical.order_item_events](#clinical-order_item_events) — One clarification, cancellation, acceptance or fulfilment event
- [clinical.prescription_versions](#clinical-prescription_versions) — One issued medicine-instruction version
- [clinical.prescription_items](#clinical-prescription_items) — One prescribed line, not actual consumption
- [clinical.care_courses](#clinical-care_courses) — One purpose-scoped course such as rehabilitation or dialysis
- [clinical.course_session_links](#clinical-course_session_links) — One intended or actual session in a course
- [clinical.anatomical_charts](#clinical-anatomical_charts) — One versioned chart with source numbering/dentition/laterality conventions
- [clinical.chart_target_links](#clinical-chart_target_links) — One chart target and its independently sourced condition
- [clinical.patient_context_links](#clinical-patient_context_links) — One explicitly asserted family/pregnancy/donor/recipient care relationship, not inferred identity
- [clinical.protocol_version_references](#clinical-protocol_version_references) — One source-described treatment/chart protocol version, not executable treatment advice
- [clinical.reproductive_cycles](#clinical-reproductive_cycles) — One source-scoped fertility/reproductive treatment cycle, not an inferred pregnancy
- [clinical.reproductive_material_events](#clinical-reproductive_material_events) — One documented gamete/embryo stage, movement, use or disposition event
- [clinical.oncology_stage_statements](#clinical-oncology_stage_statements) — One source-attributed staging/classification statement with release and method context
- [clinical.radiotherapy_plan_versions](#clinical-radiotherapy_plan_versions) — One exact source-defined radiotherapy planning revision
- [clinical.radiotherapy_delivery_events](#clinical-radiotherapy_delivery_events) — One actually reported delivered/withheld fraction event, not a planned fraction
- [clinical.dialysis_session_contexts](#clinical-dialysis_session_contexts) — Source-defined dialysis session parameters and completion, linked to actual care
- [clinical.transplant_pathway_events](#clinical-transplant_pathway_events) — One source-attributed listing/allocation/matching/actual-care event; no inferred genetic identity
- [clinical.programme_enrolments](#clinical-programme_enrolments) — One source programme/screening enrolment scope, not universal reporting consent
- [clinical.exposure_assertions](#clinical-exposure_assertions) — One source-described contact/exposure assertion; not proven transmission

<a id="clinical-clinical_contacts"></a>

## `clinical.clinical_contacts`

A patient-specific actual consultation/care contact, not an appointment or entire course.

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CON`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `record_origin_code_version_id` | `uuid` | R | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version |
| `source_issuer_party_id` | `uuid` | C | `organisation.parties`; No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_id` | `uuid` | C | `records.evidence_versions`; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Draft: instant, interval, date_only, reported, unknown. |
| `event_time_kind_code_version_id` | `uuid` | R | Version of event_time_kind vocabulary; paired nullability, published or pinned valid historic version |
| `event_started_at` | `timestamptz(6)` | C | Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | C | If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | C | UTC instant and original local date remain distinct; no India/US assumption. Guard: a supplied value resolves in pg_timezone_names; source unknown stays null. |
| `reported_event_text` | `text` | C | Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Required for unknown; audit timestamps do not fill this gap. |
| `primary_attendance_id` | `uuid` | C | `scheduling.attendances`; No additional requiredness condition; preserve actual source meaning. |
| `primary_stay_id` | `uuid` | C | `clinical.inpatient_stays`; No additional requiredness condition; preserve actual source meaning. |
| `facility_id` | `uuid` | C | `organisation.facilities`; No additional requiredness condition; preserve actual source meaning. |
| `site_id` | `uuid` | C | `organisation.sites`; No additional requiredness condition; preserve actual source meaning. |
| `care_setting_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `care_setting_code_version_id` | `uuid` | R | Version of care_setting vocabulary; paired nullability, published or pinned valid historic version |
| `contact_purpose` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `recorded_summary` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.clinical_contacts; immutable. |

### Constraints and transactional guards

- `p_f98dcdc3498d3487e3_ck` — primary key: id
- `p_241208211fe728e74e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1b4a9a7fe6240808d3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1f6967f5d47f933b07_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_362187bf39272acba2_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_d4942a4482fdebf928_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_b124245f0d682f8124_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_56a05d3b5647b14f44_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_0580379cf6798ddb7f_ck` — check: (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL)
- `p_f16a7f13579fb61475_ck` — check: (care_setting_code IS NULL) = (care_setting_code_version_id IS NULL)
- `p_2278b30cd95fa5b330_ck` — check: btrim(public_id) <> empty string
- `p_a3d540854df4c7cd2e_ck` — check: btrim(subject_basis_code) <> empty string
- `p_071dfeecc57fab777c_ck` — check: btrim(record_origin_code) <> empty string
- `p_81e954ad7562a6a695_ck` — check: btrim(event_time_kind_code) <> empty string
- `p_edf464cab017f8f2ef_ck` — check: btrim(care_setting_code) <> empty string
- `p_76369bdfcb1952d787_ck` — check: btrim(contact_purpose) <> empty string
- `p_d64417e5e545dfb061_ck` — check: event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at
- `p_bf63a8afd7eda50bec_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_cec064c45c5225242c_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_bdc4b6569404601cad_ck` — check: event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity
- `p_cfa3c7fa227a2b7ef9_ck` — check: event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity
- `p_dd7db58f56cf02d8fe_ck` — check: event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity
- `p_992a44047b5add6eb3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c496811d2a8012a746_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0f56e1453fb5465064_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a9cd29dd46d618e1b6_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_990a36724112f137cd_ck` — guard: CODE: care_setting_code belongs to care_setting at care_setting_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_777c0962fc54126a4c_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_d04a7c6aaf60a711af_ck` — check: reference_kind_key = 'clinical.clinical_contacts'
- `p_c4a880fa674ae62a95_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_e793e59d66a364f380_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_76be9f49bae9269e8b_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_276248f87d60155c34_ck` — guard: Code care_setting_code and care_setting_code_version_id either both null or same published family care_setting; no caller-controlled family.
- `p_de9b4d700e496a8aa5_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_73f189d4ed01644721_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b0d0268fed160a93f3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbf5270724ae6ea54d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3aae752c0f4c04595a_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c48da9d197d9c4874b_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d0f4376ddbf99eddc_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_242b4c48d1502e81d6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_491967a1cefcc64700_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d2bbf5c8f2c1c978d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_216a82ff72b022c370_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c988dea28587194a2_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d41553d0a4fe97946a_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7fe5d4e23278e9bf53_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6bef3223428ac24366_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d9513273c7d36c7c9_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5eff241810ea928508_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_702c6bb3812f2649e7_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5774bba79b55b18c7a_ck` — check: care_setting_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac44094d684bf269a1_ck` — check: contact_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4652ae2ef3eee6fce1_ck` — check: recorded_summary is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03d18e9d436c347b60_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8ac69d8c4a04aa18a2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec8ae2e7509c0d8bb9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_256c760a58afa0b92f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cfc603e829921f79d3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7518818942c87a4229_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a5fcb1cea0d8f5a612_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_771e0c644ab043f1a2_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e940c010addbc6a4f4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e57ffb3393d9bdb14c_fk` | `data_space_id`, `primary_attendance_id` | [scheduling.attendances](02-patient-access.md#scheduling-attendances) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0fa7be0f12ea31a90_fk` | `data_space_id`, `primary_stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0796e1a27742f11759_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f3680364e1a0015a29_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d873cb5cc7fec1ba76_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_74ca2b71dd8b0b0eb3_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2c93304427599ae92b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a937cdacc05ceec46f_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9a33d5c3ef0f8137d2_fk` | `care_setting_code_version_id`, `care_setting_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f515e9989568efcb75_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ae3811ddd685dbf4a9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f43f9158856e07f84d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2550fe500b5a286cd9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ba8c6def49d25d6312_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9aba59fe2ee4dfb72f_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_be03b65bfa31b6b84d_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_28eae700e9b1ba5450_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f5b1c5d62ddcbb3e2c_ix` | `data_space_id`, `primary_attendance_id`, `id` | false | primary_attendance_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: primary_attendance_id |
| `p_8b164ad804ed628d81_ix` | `data_space_id`, `primary_stay_id`, `id` | false | primary_stay_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: primary_stay_id |
| `p_9de8e7bc9ff944df67_ix` | `data_space_id`, `facility_id`, `id` | false | facility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_ff62e48dc011f90053_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_814bdcba0bce6b1ff1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_a801271726acd531b6_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-clinical_participations"></a>

## `clinical.clinical_participations`

Actual source role of one contributor in a contact.

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CPA`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `record_origin_code` | `text` | R | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `record_origin_code_version_id` | `uuid` | R | Version of record_origin vocabulary; paired nullability, published or pinned valid historic version |
| `source_issuer_party_id` | `uuid` | C | `organisation.parties`; No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_id` | `uuid` | C | `records.evidence_versions`; May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `clinical_contact_id` | `uuid` | R | `clinical.clinical_contacts`; No additional requiredness condition; preserve actual source meaning. |
| `person_id` | `uuid` | C | `identity.persons`; No additional requiredness condition; preserve actual source meaning. |
| `source_person_label` | `text` | C | Require person_id, source_person_label or explicit contributor_unknown_reason. |
| `contributor_unknown_reason` | `text` | C | Required when both person_id and source_person_label are absent; describes actual source uncertainty, not a fake named actor. |
| `participation_role_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `participation_role_code_version_id` | `uuid` | R | Version of clinical_participation_role vocabulary; paired nullability, published or pinned valid historic version |
| `participation_started_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `participation_ended_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `actor_id` | `uuid` | C | `iam.actors`; Known local actor associated to this person; absent for outside historical contributors |
| `work_assignment_id` | `uuid` | C | `organisation.work_assignments`; Actual applicable local work assignment |
| `individual_clinical_scope_id` | `uuid` | C | `iam.individual_clinical_scopes`; Actual clinical scope used for local action |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.clinical_participations; immutable. |

### Constraints and transactional guards

- `p_60bf8da334d81398db_ck` — primary key: id
- `p_d7dbc3d5fa36768b9d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bef004e23c991804f8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_67ba1536b26ca7d83b_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_18aee97d07ca66c51c_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_df54c520a400af31b6_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_f3487fe2d7fa8961d0_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_aa05d79ccffc5ac7dd_ck` — check: (participation_role_code IS NULL) = (participation_role_code_version_id IS NULL)
- `p_0b3c53974d1db81a4b_ck` — check: btrim(public_id) <> empty string
- `p_b70b347773eec1ae08_ck` — check: btrim(record_origin_code) <> empty string
- `p_3597e62009ea7257a8_ck` — check: btrim(participation_role_code) <> empty string
- `p_638c1daab8a9e19d56_ck` — check: participation_ended_at IS NULL OR participation_started_at IS NULL OR participation_ended_at >= participation_started_at
- `p_599244191866eaf095_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_000dceb79c8351fa22_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_dfe983e9829cf43342_ck` — check: participation_started_at IS NULL OR isfinite(participation_started_at); unknown/open uses null, not infinity
- `p_6eadc69d2edb94e443_ck` — check: participation_ended_at IS NULL OR isfinite(participation_ended_at); unknown/open uses null, not infinity
- `p_f2cc8afadb325e6cf3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7421fc191b04f83efd_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7df71c64f67c0f6c14_ck` — guard: CODE: participation_role_code belongs to clinical_participation_role at participation_role_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cfeec98e7ea5e5b8b8_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_889be971a9b46285e6_ck` — check: reference_kind_key = 'clinical.clinical_participations'
- `p_912724284afa8f51f2_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2b3ccfc7529cca267c_ck` — guard: Code participation_role_code and participation_role_code_version_id either both null or same published family clinical_participation_role; no caller-controlled family.
- `p_08bc028f597e585c19_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_36d4ee61fa36be38d7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e92775b319a3556ca_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_866015bc53693a96ee_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dcbcfbafbcf75b5e56_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac06b0d8e5f05adb84_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67212e81b30a03bb89_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1543a04c77ab530afa_ck` — check: source_person_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c026ab5997a19e4eb5_ck` — check: contributor_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fdd5f2ddd24b8c054_ck` — check: participation_role_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f640e1c4ecd30e783d_ck` — check: participation_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_42ea3a23ab83c59e0c_ck` — check: participation_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_28336b7b38da96e505_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_effb4906e654dbbd18_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_399c62556d5b184fe9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10711bc79c6ede55a3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd6d4a9c5d064255a8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4bc549eff27d8e063d_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb4699025f1eeb6214_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2f056f4324c9b8fb96_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1367d54cf2fe7b884d_fk` | `data_space_id`, `person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b46c0f7ca4cb869447_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1caa54c279165561de_fk` | `data_space_id`, `work_assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff58c3b901b19f168e_fk` | `data_space_id`, `individual_clinical_scope_id` | [iam.individual_clinical_scopes](01-foundation.md#iam-individual_clinical_scopes) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_29ffd00676a96a8058_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3587a7c47c8c18f9c1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7d6c5f16b275bf31ab_fk` | `participation_role_code_version_id`, `participation_role_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c97925fadf5f3a2031_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_68742e22e0eba2c8d7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7efc7baddca85eb8f5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_864bdd83ca04d68a5b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_afcc85613485008ec1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f525f863e5689101f5_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_24844eaefe4fda2e8b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d73f57b41f39995a09_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_7870b0e20650d0a102_ix` | `data_space_id`, `person_id`, `id` | false | person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: person_id |
| `p_35d45c957e01402a69_ix` | `data_space_id`, `actor_id`, `id` | false | actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_d48c8c4da8bd999a9d_ix` | `data_space_id`, `work_assignment_id`, `id` | false | work_assignment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_assignment_id |
| `p_919a746167bb40cafc_ix` | `data_space_id`, `individual_clinical_scope_id`, `id` | false | individual_clinical_scope_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: individual_clinical_scope_id |
| `p_eb40f082a7d6dcbbff_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-anatomical_targets"></a>

## `clinical.anatomical_targets`

Physical mapping of anatomical_target; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CAT`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `target_kind_code` | `text` | R | Whole region/organ/tooth/surface or another stated scope. No additional requiredness condition; preserve actual source meaning. |
| `target_description` | `text` | R | Meaningful original target description, including uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `anatomy_code` | `text` | O | Original code as supplied. No additional requiredness condition; preserve actual source meaning. |
| `anatomy_code_system` | `text` | C | Coding/numbering system. Required with anatomy_code. |
| `anatomy_code_version` | `text` | O | Relevant source system version if known. No additional requiredness condition; preserve actual source meaning. |
| `laterality_code` | `text` | O | Source-labelled laterality, not inferred. No additional requiredness condition; preserve actual source meaning. |
| `surface_or_subsite` | `text` | O | Source surface/site detail and meaning. No additional requiredness condition; preserve actual source meaning. |
| `dentition_context` | `text` | O | Dental-specific source context where relevant. No additional requiredness condition; preserve actual source meaning. |
| `as_of_date` | `date` | O | When this target/source context applies, if known. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.anatomical_targets; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `target_kind_code_version_id` | `uuid` | R | Pinned code family anatomical_target_kind; code and version either both present or both null. |
| `anatomy_code_version_id` | `uuid` | O | Pinned code family clinical_anatomical_targets_anatomy_code; code and version either both present or both null. |
| `laterality_code_version_id` | `uuid` | O | Pinned code family clinical_anatomical_targets_laterality_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8dccf3bec541bef4a1_ck` — primary key: id
- `p_70e134358077be5967_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_74571d20b2118394f0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_db0d28283246e39926_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_f933cc1a7c9937dc19_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1b7ad2d58742f3e060_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_63fdc11481bffb7a23_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6456e3e5f567d616f5_ck` — guard: CODE: target_kind_code belongs to anatomical_target_kind at target_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1ad753f268217a9306_ck` — guard: CODE: anatomy_code belongs to clinical_anatomical_targets_anatomy_code at anatomy_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c31f3387e96851a259_ck` — guard: CODE: laterality_code belongs to clinical_anatomical_targets_laterality_code at laterality_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_33e9fc27d082dce4d6_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_f63b556758dbe6f1c1_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3d2e23197a045056a7_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_23a8d029045f164cd9_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_75212d50af8e8cad5c_ck` — check: reference_kind_key = 'clinical.anatomical_targets'
- `p_f1593934559b02b76e_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_090ca43d03d9f07a71_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_63b365e99cfa45b27c_ck` — guard: Code target_kind_code and target_kind_code_version_id either both null or same published family anatomical_target_kind; no caller-controlled family.
- `p_f483318894803e9d56_ck` — guard: Code anatomy_code and anatomy_code_version_id either both null or same published family clinical_anatomical_targets_anatomy_code; no caller-controlled family.
- `p_a1bfca7537c7274540_ck` — guard: Code laterality_code and laterality_code_version_id either both null or same published family clinical_anatomical_targets_laterality_code; no caller-controlled family.
- `p_5b267d2e717c3ecc54_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8844a6942266464446_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ec21e356cccbb74d83_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01a6b0a95b9eb1a78a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b285bd93b72c451899_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84edc6a44184698b25_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e6e82d53a4e12bcb8_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff74ecd83e05cbd55c_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62548787e0bf7ed489_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e1e7d2b3ead53d09a6_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1630688e819363cdaf_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b47b43269e3ca4fef4_ck` — check: target_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92d5380bf1b6a0fb8c_ck` — check: target_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f9ce47391ef05859a4_ck` — check: anatomy_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d714d6c1c8027c2026_ck` — check: anatomy_code_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e88fc1aa348b19fb63_ck` — check: anatomy_code_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b7541067bbf1eecdd4_ck` — check: laterality_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0cacb4de18e1f39cd3_ck` — check: surface_or_subsite is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_478588e1837ce4f2ad_ck` — check: dentition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d65dee4fd56470a1c9_ck` — check: as_of_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2389f791de14af2833_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b39b46e3693ae748f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_724bf61b6ae077ae73_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4cc10f36146a9ed3fc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_94bae881faafcfe45b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a7cdd91efc59c02552_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5ef5ba8ccd3e165d8a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e17a416ca2778d9b4a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3df9a9399ec8ce17a1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cec89f6e44ba5ac2ff_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f82f0bf5af17bdecb6_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ebef95ad7ac8a13214_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e8aec94d17bc226110_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_4aa3ddb6a311bf1b4d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_866aa5e48726dd5814_fk` | `target_kind_code_version_id`, `target_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_619f25e9ef9d0678fe_fk` | `anatomy_code_version_id`, `anatomy_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1803d3ae820ed80ef9_fk` | `laterality_code_version_id`, `laterality_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_90ddcd684c1b0b0dc5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2c7ede5e4ae445f8d0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5cdabdd40ecf013213_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5cade866c110ce1e0b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c06c04adf2a9d61659_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0bcdb0dece5f9e9afe_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8f35dec2d314f0edc6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_869589af460632307c_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_c357059da4e5c15f6b_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_820a93ee292eb6cfc0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_4a90a7bbd77397c29d_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-findings"></a>

## `clinical.findings`

Physical mapping of finding; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CFF`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `clinical_contact_id` | `uuid` | O | `clinical.clinical_contacts`; Actual contact context if known. No additional requiredness condition; preserve actual source meaning. |
| `finding_kind` | `text` | R | Observation purpose/description. No additional requiredness condition; preserve actual source meaning. |
| `value_kind_code` | `text` | R | quantity/text/boolean/coded/missing; one representation at a time. No additional requiredness condition; preserve actual source meaning. |
| `value_decimal` | `numeric(24,6)` | C | Quantity value. Required only for quantity. |
| `unit_code` | `text` | C | Quantity unit/scale code or original label. Required for quantity unless explicitly dimensionless with unit_basis_note. |
| `unit_system` | `text` | O | Source unit system where supplied. No additional requiredness condition; preserve actual source meaning. |
| `unit_basis_note` | `text` | C | Dimensionless/unknown source-unit explanation. Required for quantity with no unit_code only when the value is genuinely dimensionless. Otherwise preserve an unknown-unit numeric source as value_text/source evidence pending interpretation, not an invented normalised unit. |
| `value_text` | `text` | C | Narrative finding. Required only for text. |
| `value_boolean` | `boolean` | C | Actual recorded yes/no finding. Required only for boolean; null is not false. |
| `value_code` | `text` | C | Coded result. Required with value_code_system only for coded. |
| `value_code_system` | `text` | C | System giving coded result meaning. Required when the corresponding source reference/code is supplied; otherwise null. |
| `missing_value_reason` | `text` | C | Why no result is known/recorded. Required only for missing; not equivalent to normal/none. |
| `measurement_method` | `text` | O | Actual measurement method/conditions, not an assumed template. No additional requiredness condition; preserve actual source meaning. |
| `observer_person_id` | `uuid` | O | `identity.persons`; Known actual observer; source-author provenance separately retained. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.findings; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `value_kind_code_version_id` | `uuid` | R | Pinned code family finding_value_kind; code and version either both present or both null. |
| `finding_kind_version_id` | `uuid` | R | Pinned code family clinical_findings_finding_kind; code and version either both present or both null. |
| `unit_code_version_id` | `uuid` | C | Pinned code family clinical_findings_unit_code; code and version either both present or both null. |
| `value_code_version_id` | `uuid` | C | Pinned code family clinical_findings_value_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_10861a4273ff6f7f55_ck` — primary key: id
- `p_e6d9089a021d37d38a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1df00e6032310f602d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3e22ce8624837cff99_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_16269045371e86892b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_44032d3d4ae0e6721e_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c00d1aa42f0525ccc9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2bfe34114393a191be_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_22ce1ec7f9c7474ebd_ck` — guard: CODE: value_kind_code belongs to finding_value_kind at value_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5c8a8e2b826e4e0141_ck` — guard: CODE: finding_kind belongs to clinical_findings_finding_kind at finding_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b46d987543e231aabb_ck` — guard: CODE: unit_code belongs to clinical_findings_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4381950845579dc773_ck` — guard: CODE: value_code belongs to clinical_findings_value_code at value_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_969de2e7b0289a0bdf_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_aeba854a58e41f2826_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_ba6f0f612d39756db7_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_4bc6bb18f39e1903a9_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_8d2a9d8be1d567c69b_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_a82ec2c39eb5aeda7c_ck` — check: reference_kind_key = 'clinical.findings'
- `p_5b912fa02c7ad1945e_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_ceacf67eba24a71616_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_761a85646dca00e509_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_e1e3cbfe2942691d45_ck` — guard: Code value_kind_code and value_kind_code_version_id either both null or same published family finding_value_kind; no caller-controlled family.
- `p_6c50453246c536a0ad_ck` — guard: Code finding_kind and finding_kind_version_id either both null or same published family clinical_findings_finding_kind; no caller-controlled family.
- `p_1de6499a5d4ce2d5dd_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family clinical_findings_unit_code; no caller-controlled family.
- `p_ac5c1840b9c23797a8_ck` — guard: Code value_code and value_code_version_id either both null or same published family clinical_findings_value_code; no caller-controlled family.
- `p_7f0cbb52059230272b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e840e9bb9c4fb0223a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_18f3ed374baf095a52_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ef22da0ba072cb76c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_736b22548607df688b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_640626f485b6d9270f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_186217d12af8619b11_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d93933ece1dfa0668_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b533d4872ff939da09_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b24d0b5b797db0cd70_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ea7ca1fd3b7399c0a_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_013e4b8ae7e78ca68d_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_485195f3c1f9a961c2_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f3869eb9cc00691a46_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eecd34c2461b0b1dbb_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e6dedb7e45dbe1e1aa_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbba00c359d4817f15_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a84d36ccce35cc63d5_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d86f6b63e1481051a_ck` — check: finding_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a24338904a93fdd65_ck` — check: value_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b02516519f2af0eac8_ck` — check: value_decimal is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_3d80f227b7d6f428ef_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e57fe7ad10ff44745_ck` — check: unit_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_42d5d045fb53795fd8_ck` — check: unit_basis_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc9a546341ba83b9cf_ck` — check: value_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a690e68e2da18d9964_ck` — check: value_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89776887a53c0937c8_ck` — check: value_code_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d962453a792684333_ck` — check: missing_value_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_086bf77bd98bf1efda_ck` — check: measurement_method is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f216317a01c6b4364_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c88793fb0c779ca216_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_80611be1755200dae4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d440935acc2b1ece0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1099b1083d77b85f59_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a02726dfcdf24e233_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f978feec61ee9f68b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_414b14640f617404a7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_622f9e371823611ae3_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_99f0c4b20111b2fad6_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_45639f3345a0f9e6c6_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5b77158da879591c3_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5816915f284eb5fa00_fk` | `data_space_id`, `observer_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a46edd9cf60cbb6db_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9feada2ba1bf8ef78a_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5c8bf93ddb48a176a5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3946002fb1ce1dec50_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_33d083d77637002a3b_fk` | `value_kind_code_version_id`, `value_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_eb2ddb54d058749e02_fk` | `finding_kind_version_id`, `finding_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b80e7c1bb293cddcde_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7c9d73d1d552bd5c3b_fk` | `value_code_version_id`, `value_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e57318b878c7806011_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_626c16642773d328fe_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6594c6738c8af6593a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_332fb8ffac6ef5e166_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2737164dc48a1628f9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_dbd986f20376994479_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_23f7dc0c2b81938b80_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1c11f84ee6f738a464_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_a068b69f5cb4c3ea99_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_7bd0556eb73dc37ac5_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | clinical_contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_ef4282050d5af0aea8_ix` | `data_space_id`, `observer_person_id`, `id` | false | observer_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: observer_person_id |
| `p_d972ef4c9c500822d1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_b376740afe6e0f076c_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-clinical_assessments"></a>

## `clinical.clinical_assessments`

Physical mapping of clinical_assessment; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CCA`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `clinical_contact_id` | `uuid` | O | `clinical.clinical_contacts`; Actual context without forcing a finding or plan. No additional requiredness condition; preserve actual source meaning. |
| `assessment_text` | `text` | R | Source clinician assessment narrative. No additional requiredness condition; preserve actual source meaning. |
| `assessment_certainty_code` | `text` | R | Provisional/final/suspected/unknown as documented. No additional requiredness condition; preserve actual source meaning. |
| `diagnosis_code` | `text` | O | Original optional diagnostic code. No additional requiredness condition; preserve actual source meaning. |
| `diagnosis_code_system` | `text` | C | System of diagnosis_code. Required when a code is supplied. |
| `diagnosis_code_version` | `text` | O | Relevant version if recorded. No additional requiredness condition; preserve actual source meaning. |
| `author_person_id` | `uuid` | O | `identity.persons`; Known clinical author; not created_by. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.clinical_assessments; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `assessment_certainty_code_version_id` | `uuid` | R | Pinned code family assessment_certainty; code and version either both present or both null. |
| `diagnosis_code_version_id` | `uuid` | O | Pinned code family clinical_clinical_assessments_diagnosis_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e2fbef2e29f1cfda92_ck` — primary key: id
- `p_08c20df56847f3529c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3a06475beef00798f7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3a984dbbd0a7a46ff3_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_6eac79f961373713da_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ec1a816d0e1003748d_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_dbfcd895b753dc72f8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ffbb9bc054037d5f13_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1d0e023468f2e73c82_ck` — guard: CODE: assessment_certainty_code belongs to assessment_certainty at assessment_certainty_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_17d3fe1ef76f0b2d8e_ck` — guard: CODE: diagnosis_code belongs to clinical_clinical_assessments_diagnosis_code at diagnosis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_869ea6134c8c61219f_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_30769a6e08ef95f3e9_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d795eec09c9443070e_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_b424c082bb44d72f5e_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_6657ce82eb57e2afe1_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_adb23856fa91dc0b8e_ck` — check: reference_kind_key = 'clinical.clinical_assessments'
- `p_1322bb8b3f220e722f_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_1374dc78f1bbf597a3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fceb6d10b3cccbd75f_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_46c45066293566579e_ck` — guard: Code assessment_certainty_code and assessment_certainty_code_version_id either both null or same published family assessment_certainty; no caller-controlled family.
- `p_134d8b6ad1f22f838f_ck` — guard: Code diagnosis_code and diagnosis_code_version_id either both null or same published family clinical_clinical_assessments_diagnosis_code; no caller-controlled family.
- `p_342aa0e1748363def1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_60d855fdd2381fc211_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_30b236f53402d46c22_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_320a97902506516be0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94b766a518835fb681_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eea7915c96ef12dded_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f99b6103f47b4fc63c_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90640a429d74d5ac25_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_98ab6855e8aca4b423_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_96c3970eedc991cd7c_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78f8bced79232a2247_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74980155c8420bfffb_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_98bc0cc3ca95b99e18_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dc1bddcb9338273375_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_569576419d5e32fbd0_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_81f215059d2a73b165_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f685290c60335c0654_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_576dcc6ec2a8e0e522_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89b5ef4014d60cc871_ck` — check: assessment_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5d505bb17285f5671_ck` — check: assessment_certainty_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b2c668e77d7acf6c6_ck` — check: diagnosis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9916d5bd2f97020652_ck` — check: diagnosis_code_system is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3a43bbbed8a9ee6901_ck` — check: diagnosis_code_version is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f60860709a2e818ca_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7327560a03a0c1e10c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3d44d91cef433df13d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e6d7d6601fe241434f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d87250ff88273bea03_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84bd4abb6bf7b519a5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_271e0ba281a881736f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e134fdce699a73c582_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5cb03ae5cbec63a5d1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f6db8bc495fc24bdca_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a0bb97e5b41346e0c_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1bed74546c1c1dba10_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8eeef19b5b03dc547f_fk` | `data_space_id`, `author_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0d782e5cf2c0e00c3e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5afc47456172c23460_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_41779e38cf16be14bf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2ab4c90d1f27277366_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3bc5a3b2c6d70cbf9c_fk` | `assessment_certainty_code_version_id`, `assessment_certainty_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_27a5e4e30a3c9ff174_fk` | `diagnosis_code_version_id`, `diagnosis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_83433656ef0f9df4cb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_6f40305d82badfcea1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_11d0a4d736778aa3f9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_386c0bacb8c572cfa2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dc5f427ed3a03f4dd7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6887a80ee044aa1669_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2999698c9a8da93025_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6baaa889eff0eaff01_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_b4ed0a7995cf56f5b7_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_1ec19297ac401f5a1a_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | clinical_contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_4d522375ee741107dc_ix` | `data_space_id`, `author_person_id`, `id` | false | author_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_person_id |
| `p_dcd9b924d92ae926b6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_1669f61a583b531ede_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-finding_target_links"></a>

## `clinical.finding_target_links`

Physical mapping of finding_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CFTL`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `finding_id` | `uuid` | R | `clinical.findings`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `anatomical_target_id` | `uuid` | R | `clinical.anatomical_targets`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `site_qualifier` | `text` | O | Relevant finer site/region context, not inferred. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.finding_target_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a1563c0089f3a007f5_ck` — primary key: id
- `p_132b2ba4487933cf78_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0e278a8cf39be015cb_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_73d934a25d5f9b4427_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8452754054cc4dc12d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_abe26a741a19c26ad6_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_46ae56f83c9bd90fa6_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_f2425fbec793575aff_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_07e0b14f4dc565b142_ck` — check: reference_kind_key = 'clinical.finding_target_links'
- `p_5e1140589179b2014c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2f9d6b7468159612e1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e3a8f432721c9cb8c9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a6fec81fe6cc507d9e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d5f7510be01d216ef_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_035efc7d09e9212a96_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a3e2160cd024954c1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f9cda96710a2684a8_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b026f5715987109b27_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1afc02f0e9c9c0f23a_ck` — check: site_qualifier is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a6052567b307dc96a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ae6425d678165d45a6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10544a712772e3647c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_79a08c8c1bfc0b443f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5282de0e7c54544668_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25f8a6853ba0a1e5a5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dda912a89219b3c634_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_77f6c3b732ebf3c16f_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9d32ef08720bb68f87_fk` | `data_space_id`, `finding_id` | [clinical.findings](03-clinical.md#clinical-findings) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02d440f7ce6f3063e7_fk` | `data_space_id`, `anatomical_target_id` | [clinical.anatomical_targets](03-clinical.md#clinical-anatomical_targets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_172f22894f0ca67fff_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_51189d29d2bcc96e46_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_77acd403d151eb9155_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f63bc0e1cfcf7c20fd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_45a84f1d630540e3d9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2fd36033b060f79057_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_71c280b841bae6a6fb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3978805ddb893597c9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_efead4803bbc02a92c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4c8c34e7d9c88885ac_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_6b2593a083a731e056_ix` | `data_space_id`, `finding_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: finding_id |
| `p_d80851076e913e7f61_ix` | `data_space_id`, `anatomical_target_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: anatomical_target_id |
| `p_87a0ad20bc059e07c6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-assessment_finding_links"></a>

## `clinical.assessment_finding_links`

Physical mapping of assessment_finding_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/clinical-context.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CAFL`. **Typed context owner:** yes.

**Canonical input:** [clinical-context.md](../../../../domains/clinical-care/dictionary/clinical-context.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `clinical_assessment_id` | `uuid` | R | `clinical.clinical_assessments`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `finding_id` | `uuid` | R | `clinical.findings`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `considered_scope_note` | `text` | O | Source context considered; no automated diagnostic conclusion. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.assessment_finding_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_be5161f9f6fc31bb56_ck` — primary key: id
- `p_45d30523ce7cd355a9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fb3cceacf9d9f13e9b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f0a91a4badc79e133e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_61e80bcc82b76b96fa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0651e2a685a9d4fd2b_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_e5642387a7abd4d5f1_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_6df630723e172c2ef4_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_f8fd90adecb70937c8_ck` — check: reference_kind_key = 'clinical.assessment_finding_links'
- `p_5aab7811190f108152_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1a9613d80a9c8ec800_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b4f3fc5c145989529d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6d5e89c5767cc123e8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef6d896dabc38e2b87_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e78278beed7fd3efc0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1dc2cd3c4ddff9c6a1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51ba339522097f260d_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0d9d581279f3ace89_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_179693726bb14347b0_ck` — check: considered_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a21e82069faa7ed2d9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_69fd8b9292a0a3557f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_264b3215a010768e0a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_75d8007ac97b751881_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4fcfedc071a40c4456_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6ebbe6db05fe5bcd7d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7b93b877ee3d153448_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3913a4ff78a72303c4_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6e3dff31164c7ae261_fk` | `data_space_id`, `clinical_assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_092cd57822915e3bd8_fk` | `data_space_id`, `finding_id` | [clinical.findings](03-clinical.md#clinical-findings) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a6965cd50fcb2e417e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f8c936f41cef7d914_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1acd2be7b461fd3974_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_925b8699f19cfe5a61_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ddd9582d79a0f00525_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1864fee758f0091381_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2bbadc23329c8bca8c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d22256a130d5357bc7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0721bb27e31d23451b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cc1a72bf4d02ee0b26_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_89bd34ed30f2bca167_ix` | `data_space_id`, `clinical_assessment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_assessment_id |
| `p_5fb9cf075f4d3e6b73_ix` | `data_space_id`, `finding_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: finding_id |
| `p_0c0f1ff518d8888ca8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_versions"></a>

## `clinical.plan_versions`

Physical mapping of plan_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPV`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `plan_title` | `text` | R | Meaningful proposal description. No additional requiredness condition; preserve actual source meaning. |
| `version_label` | `text` | O | Source/version label if known. No additional requiredness condition; preserve actual source meaning. |
| `plan_record_state_code` | `text` | R | Draft/issued/revised/withdrawn source context, not completed treatment. No additional requiredness condition; preserve actual source meaning. |
| `author_person_id` | `uuid` | O | `identity.persons`; Known clinical author. No additional requiredness condition; preserve actual source meaning. |
| `author_label` | `text` | O | Original clinical author if not locally associated. No additional requiredness condition; preserve actual source meaning. |
| `authored_at` | `timestamptz(6)` | O | Known authoring instant. No additional requiredness condition; preserve actual source meaning. |
| `issued_at` | `timestamptz(6)` | C | Actually issued instant when known. If date-only/unknown preserve issued_on/source timing note; never use created_at as substitute. |
| `issued_on` | `date` | O | Issue date if exact time unknown. No additional requiredness condition; preserve actual source meaning. |
| `revision_reason` | `text` | C | Recorded reason/scope of revised proposal. Required when claiming revision; preserve original unknown reason explicitly if source incomplete. |
| `source_timing_note` | `text` | O | Partial/uncertain source timing. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_versions; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `plan_record_state_code_version_id` | `uuid` | R | Pinned code family plan_record_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4c31bb430530e23043_ck` — primary key: id
- `p_e07b7121cd72f9159d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a7c9a6c76d286ea892_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a924fb7b4c746fb827_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_6ba09326fbdce4a137_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7ba4ab1297fecc3ea5_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c44e30962638e33baf_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_37d91fea4c1b5d6e4b_ck` — guard: CODE: plan_record_state_code belongs to plan_record_state at plan_record_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b2b4234361404bfa36_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_bb69352219e42782eb_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_e2b740aaf042341e51_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_42ee16805f1a6840d6_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_9100cc3a63df4b371e_ck` — check: reference_kind_key = 'clinical.plan_versions'
- `p_29715cd180e8232d5c_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_9720150b502ebd8c2a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8a4940ec5bf3a58839_ck` — guard: Code plan_record_state_code and plan_record_state_code_version_id either both null or same published family plan_record_state; no caller-controlled family.
- `p_7b9c0d29a46d2a4637_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2085b6c178c8f8f6c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a53b178efab651d70d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74c99bb5039c23286d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_880f49dfc311d5258e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffaefe46400c7f9e8e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_221f516e486c45b88d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f14695f3e14db7671c_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d0c8c16eed1d4836a_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a031236cd4eb73a14f_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f266116ad0161b173_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26bab6e085380502e8_ck` — check: plan_title is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_154e5c5d1ef6358f9c_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe2bece2c00512ffea_ck` — check: plan_record_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b1e12d61c11502f4c_ck` — check: author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_68854fa8df172a5a1b_ck` — check: authored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_01edf8bf3bee1c0c91_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a0d467ee45a1d39254_ck` — check: issued_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eba7ea493c38540fb6_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1003a3f62648c52a50_ck` — check: source_timing_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9724dc9bb3c1daf0c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e13c0ed7e3217068b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fa4ca5c1f63017d83e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d24396fe96c8a46a2d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4fa9d5ddc542bbd386_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3358d223600b94199_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_76897616ca127bba0a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4437c672a9644bd166_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c78403d229e33fb4d8_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fbbac64eff11fd4d5d_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33f9b024f2569ca12e_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_95b95ef543dcfa6eb0_fk` | `data_space_id`, `author_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c854c20a5ab19604b4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25cd735dbaff3a89f8_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_034e4eee9fb9159cfe_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b93629d80ccbdf3c70_fk` | `plan_record_state_code_version_id`, `plan_record_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e02e92cc5756218af8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c1bebce62d9101aace_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b4ae90dc1495daf9b5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_47b8bdd821377a63f9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ca24444d80fb1e6310_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_92f7c1a7f83a9bbe50_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_75e7d5ceda1db94535_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_62bd3c688ea367e44e_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_1299889d53c4f60fe2_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_166911b04aea2efe9d_ix` | `data_space_id`, `author_person_id`, `id` | false | author_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_person_id |
| `p_2354848bb5af9a4e93_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_745c438c43c953d387_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_item_intents"></a>

## `clinical.plan_item_intents`

Physical mapping of plan_item_intent; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPII`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `intent_description` | `text` | R | Clinical intent whose identity is being retained. No additional requiredness condition; preserve actual source meaning. |
| `identity_basis` | `text` | R | Actual reason this is considered one intent across descriptions. No additional requiredness condition; preserve actual source meaning. |
| `source_intent_ref` | `text` | O | Original source item reference. No additional requiredness condition; preserve actual source meaning. |
| `source_intent_issuer` | `text` | C | Source scope of source_intent_ref. Required when the corresponding source reference/code is supplied; otherwise null. |
| `identity_uncertainty_note` | `text` | O | Unresolved same-versus-replaced intent interpretation. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_item_intents; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a4cd8b6409addcbba4_ck` — primary key: id
- `p_a7ffba4e8883226d4e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_274469c6cd074e1202_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a9db7939f138f9e006_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_fc3cfc7f8ae09ae1ff_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_56114ff8ddd7a2941d_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_05ce9db43447c8b1ec_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8a8645d207aa1cc3fd_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_8cf5992667d89d5e1c_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_abb4e3b7d47905a894_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_290095a5672ea6fd2b_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_e98e39d81aebc20c77_ck` — check: reference_kind_key = 'clinical.plan_item_intents'
- `p_6f63749a66d46e4cc6_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_c6c18001796b78e387_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_affd824b3cd74a5a4d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bbafe77f8e6e88be6f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1c7b71fc2a42a4aeee_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77291168c4e421565c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee84f87f2333729825_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_372dbb4bb8b9387fc1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8319df22013f1e609d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_abd34bf87ef3e42bcf_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0fc1bababed26142a_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60f16a1d5a63d46811_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b82439edcf4114727_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb0851000419179a73_ck` — check: intent_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_adee29c65df1ca7b9b_ck` — check: identity_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88a3329e4bef01736f_ck` — check: source_intent_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24b465657d77f92dd1_ck` — check: source_intent_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb5a549c2c975c9b1e_ck` — check: identity_uncertainty_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58d31c6d55633b10c1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_290b8329feafd2dc78_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_285e30d7244b67a937_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_83db896ab4706dd56e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_416e4174e13109e55a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0f4e1fc213d3f84be1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eee103a24a151a98c6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_afeceabe397984f180_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8a3a924252ea025573_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e18242cd2dbbd0b048_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1f87d32add7db1f807_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a09ae5133b3a5fc424_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_56705d6bd432d2f7ea_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e766c9584433052226_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b31ee8ca7fe601bef7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_acf1cf436bc878c16d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4211933ff7ad2e8d20_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9fa716fc5943f5d11b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fc631b35c9581b95a4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6ffeaf65a284f49241_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cf8efefe032761b6ce_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_7b1e3ff76205393e38_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_3cbc94641a05adb6a5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_7ec25acfdc81bee1b5_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_item_versions"></a>

## `clinical.plan_item_versions`

Physical mapping of plan_item_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPIV`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `plan_version_id` | `uuid` | R | `clinical.plan_versions`; Proposal/version containing this description. No additional requiredness condition; preserve actual source meaning. |
| `plan_item_intent_id` | `uuid` | R | `clinical.plan_item_intents`; Meaningful intended-work identity. No additional requiredness condition; preserve actual source meaning. |
| `intended_work_description` | `text` | R | What this version actually proposes. No additional requiredness condition; preserve actual source meaning. |
| `stage_label` | `text` | O | Source stage/sequence context; not every service needs one. No additional requiredness condition; preserve actual source meaning. |
| `sequence_number` | `bigint` | O | Source-defined sequence where meaningful, not a completion count. No additional requiredness condition; preserve actual source meaning. |
| `scope_note` | `text` | R | Included/excluded/intended scope and uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `item_disposition_code` | `text` | R | Proposed/accepted/deferred/replaced/withdrawn as actually recorded; not proof of performance. No additional requiredness condition; preserve actual source meaning. |
| `planned_start_on` | `date` | O | Source intended timing; not actual event. No additional requiredness condition; preserve actual source meaning. |
| `planned_end_on` | `date` | O | Planned range end if supplied. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_item_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `item_disposition_code_version_id` | `uuid` | R | Pinned code family item_disposition; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f8d65ea6178887d565_ck` — primary key: id
- `p_49e3d0542cfb3a8dfa_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_473503e5bd4fc59ac9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_24511d768592e46b7c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_014189484ffd222254_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7b5a6389030dfc9c07_ck` — guard: CODE: item_disposition_code belongs to item_disposition at item_disposition_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3c93312a4060808933_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_843d3e7c0373b4a2b7_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d72c0e19d5848158c7_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_e59c8c2a87de62f79c_ck` — check: reference_kind_key = 'clinical.plan_item_versions'
- `p_5dd189508ff9baeae5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9176aa75c360684620_ck` — guard: Code item_disposition_code and item_disposition_code_version_id either both null or same published family item_disposition; no caller-controlled family.
- `p_49e25e82d9a9b56d93_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_788366ca3a6a7cfc96_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b0ba55ba0afed28c03_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_935f6791e0260f41bf_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f930d418c00d0122c6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8f46ecb61c79e8a4b1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d5a8fd2652e88b13c_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7c7675de98a8668f03_ck` — check: intended_work_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a2ba47211c6fdfd4c8_ck` — check: stage_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_614780db0814151ce6_ck` — check: scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ffa05478e331a22b7_ck` — check: item_disposition_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_728b8be2b05129b9a7_ck` — check: planned_start_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_87a53d210c8063623b_ck` — check: planned_end_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3012c625e1681ac8b8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e095b4a8218d58657_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_73943b8d22b1cbbcd0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd6a09a18f37d438eb_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_20be647b5ab7b83efa_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8bf5aa26bbac718ae8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3bd063c2a837e2517b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a4f0eaca68f59a6088_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5daefe48655c525c0_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8b213e4f54f8fe0731_fk` | `data_space_id`, `plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_484e77f0932fc92eb5_fk` | `data_space_id`, `plan_item_intent_id` | [clinical.plan_item_intents](03-clinical.md#clinical-plan_item_intents) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0346b6010a8bb9f70e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bebb6d102eee1f2606_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e5ce69c4b975e2b1d3_fk` | `item_disposition_code_version_id`, `item_disposition_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f6081bfe31c9e09914_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_54924523b06f3f9552_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_29c71f0d3f6f3dd2da_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1f67ff912a18e37515_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8ed5cb7dbebe94f41a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_11ff1a6ffa832b9411_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_29ffd8ad9b044b68f1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f886d161e1ed679d90_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_abb1e73dea931b33e8_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_83dd55215f2178897b_ix` | `data_space_id`, `plan_item_intent_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_intent_id |
| `p_38593927b6a1b8e1a6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-performed_works"></a>

## `clinical.performed_works`

Physical mapping of performed_work; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPW`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `clinical_contact_id` | `uuid` | O | `clinical.clinical_contacts`; Known actual contact; no fabricated one for outside work. No additional requiredness condition; preserve actual source meaning. |
| `work_description` | `text` | R | Actual action or documented nonperformance context. No additional requiredness condition; preserve actual source meaning. |
| `work_completion_code` | `text` | R | complete/partial/not_performed/reported_unknown; draft code family. No additional requiredness condition; preserve actual source meaning. |
| `actual_scope_note` | `text` | R | What was actually done/not done and known limits. No additional requiredness condition; preserve actual source meaning. |
| `performer_person_id` | `uuid` | O | `identity.persons`; Known actual performer. No additional requiredness condition; preserve actual source meaning. |
| `performer_label` | `text` | C | Source-described performer if not locally associated. For source-recorded complete/partial work require performer_person_id, source label or explicit unknown reason; no fabricated clinical actor. |
| `performer_unknown_reason` | `text` | C | Why original performer cannot be identified. For source-recorded complete/partial work require performer_person_id, source label or explicit unknown reason; no fabricated clinical actor. |
| `quantity_performed` | `numeric(24,6)` | O | Actual source-stated quantity, not planned amount. No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `text` | C | Meaning of supplied quantity_performed. Required when the corresponding quantity is supplied; otherwise null. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.performed_works; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `work_completion_code_version_id` | `uuid` | R | Pinned code family work_completion; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f71620d84abd6289a1_ck` — primary key: id
- `p_9ed24f8ffe82fea505_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_681738f78ef3fa55b6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8bbdcd2d055c05fa67_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_2af70ec6d119610e28_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3c9304b5e642c76961_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_008582c4a10ce51df9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c164a023c647f1efd1_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_faef0b72e2bc3d3517_ck` — guard: CODE: work_completion_code belongs to work_completion at work_completion_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9df6452aeaa0816764_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_ed2b0c0350a3f8150a_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_6201db3325152a68c2_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_e9bea40584d077aa3e_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_3d1b5cffcf40b66f01_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_4644f2c5162e9db747_ck` — check: reference_kind_key = 'clinical.performed_works'
- `p_e56c83412c80124414_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_9e9df1271959dfab65_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2a6d931bfe05209785_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_9c85697e6afd986d32_ck` — guard: Code work_completion_code and work_completion_code_version_id either both null or same published family work_completion; no caller-controlled family.
- `p_3e94acc5183680d982_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d29f3abd5ffa2d4b16_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aa04ae756b9f58ba6b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72dc96042cc5b59ac5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b9c141ff7a496b833_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_549f2661d9b56a119c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8568fe4ee2cec4e283_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7532825933eef842cf_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2d8bf3b031b3d0861_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_91c38409501e7cf8d0_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2655cf4b74513a574b_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c026498ff8423e208b_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab14fd097d04f51827_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2422df3f9961e95ac7_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d3a6022ca11739e851_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_454a0ba924ffdcb7a2_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_912838622af7ed7a9f_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b99bbe95bc892947b_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_49160149734aa390e3_ck` — check: work_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5df6b70b5e73062b20_ck` — check: work_completion_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_daf5668fdc8073f607_ck` — check: actual_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3885fb91341dc3e9df_ck` — check: performer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70b47afc9881563d04_ck` — check: performer_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30fc4f7526cfbf8918_ck` — check: quantity_performed is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_6c2082ab89f34de5e6_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3a8e92fa312dc96414_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_598ac800a26c5d1ea4_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_82dce4ff7d3c1f77d6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9ef8369190c3b4fb1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d7593870056785a905_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a175ca00128aa3bbc1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_39ac8d5ce7328d587e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3776a3dc590aa4e610_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_802456a839455cc6ad_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_95126e1d3796962aac_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5fe6a1782fa8919afc_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a8365592afcfaf537_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a942d3d7a90fea9fad_fk` | `data_space_id`, `performer_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f5957dc79b441a8063_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f77de7689c5a438f3b_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7dfaa1d1a4a8e60685_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7e9a915ff9154925c5_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_464a0630f99d3c0155_fk` | `work_completion_code_version_id`, `work_completion_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e1521f309f4d937f3f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5477d19b1a85428b4c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7b5837ef19291b7fb9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b4fe05fa49edd74ce8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b42e93aec1f3514016_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8e12ceb47105d4a469_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3154025cd39cfdc64e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_fc41f1d563e95d68df_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_f308659145f340f9ed_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_092a70f71503ec90ee_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | clinical_contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_5ffe2031934c885df9_ix` | `data_space_id`, `performer_person_id`, `id` | false | performer_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: performer_person_id |
| `p_f71c11664b252f0ced_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_24ab1de8cdd57f9f48_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-work_plan_links"></a>

## `clinical.work_plan_links`

Physical mapping of work_plan_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CWPL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `performed_work_id` | `uuid` | R | `clinical.performed_works`; Recorded actual work. No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `uuid` | R | `clinical.plan_item_versions`; Exact associated item version. No additional requiredness condition; preserve actual source meaning. |
| `link_purpose_code` | `text` | R | Instruction-used/fulfilment versus retrospective reference; distinguish them. No additional requiredness condition; preserve actual source meaning. |
| `fulfilled_scope_note` | `text` | R | What portion/source meaning is associated. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Evidence supporting the version/scope association. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.work_plan_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `link_purpose_code_version_id` | `uuid` | R | Pinned code family work_plan_link_purpose; code and version either both present or both null. |

### Constraints and transactional guards

- `p_b024861bd138165012_ck` — primary key: id
- `p_4f7578672cf6e892a9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_333831c74f9530bc14_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_df2f3389df3bebe72b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ff87f737793388a99b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fed69b64ba9677847b_ck` — guard: CODE: link_purpose_code belongs to work_plan_link_purpose at link_purpose_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_29890b1f441ee1412d_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_42942d008d6d27c57b_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_6335a830bdeb7f8da8_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_1baf0433386833323d_ck` — check: reference_kind_key = 'clinical.work_plan_links'
- `p_f70d9eb92f46dc1e6c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d9f363a15b3bd98b12_ck` — guard: Code link_purpose_code and link_purpose_code_version_id either both null or same published family work_plan_link_purpose; no caller-controlled family.
- `p_58df5146f13ffa3251_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f48e370a2f4f631bac_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e7b86d7360e9020b82_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67494eb578b38d5fc0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad8fc911ead4435f44_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_365ae209278f9c4adf_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f7379804e6906e94f_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_09e4f5d6a0c77e8aa2_ck` — check: link_purpose_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a932211a36aa1c6943_ck` — check: fulfilled_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f10699f7f4266fcfda_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c608b936b929df9c2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6c4c28a8d0b890f19b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c73c7887401d0e2c3_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ef48638eaffe3a66fd_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9abb038743f65adb43_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d3f573627b311af56_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_51fad754d1bd0d9f4d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bb75929edc58c41de_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1ac06f6adf3343e81f_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e1f6a30978ac86467b_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_56fe6826dfb8971770_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_04781f8fad054553ba_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_01bec536978f91da14_fk` | `link_purpose_code_version_id`, `link_purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f0d2a76afd66e1b30f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_19cc86a4b07c2118fd_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5b0bb10d12da00ff58_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5e9b8943b7441931a5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_42a550e5a2bd7e47ee_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9a8f0c5099d945119c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1efd713914fd436d16_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c73324749bb946bf10_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_17e9a3d631e3d2f294_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_ec6ab3409ca7ef0b2f_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_5d6d3749a79b361f6a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_assessment_links"></a>

## `clinical.plan_assessment_links`

Physical mapping of plan_assessment_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPAL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `plan_version_id` | `uuid` | R | `clinical.plan_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `clinical_assessment_id` | `uuid` | R | `clinical.clinical_assessments`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_assessment_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_6683471cd3ae9332fd_ck` — primary key: id
- `p_d4b734cdbc75c4cae1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_186814450b17f6e4c5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bb616a211f3ead99b7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b1ca73c0b687939933_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a11758e22669fe66f0_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_949652b1b919411447_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_5ab2b06bdcef879511_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_c660f15affb39dcb27_ck` — check: reference_kind_key = 'clinical.plan_assessment_links'
- `p_a6505a5ddc4d0edb46_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e2e5aab3d89dc021e2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c3c65186362cace6e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b91ef67e6b139bcd3c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_07f171db404c966850_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a421e7ce1553eb5948_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1fc954508f74bec0d6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32a5244e8972233b39_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2fa93f41a88a8811fe_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8ae9f966a8a1cc011_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7edf2decfc42ef183c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_acc93f9740c7102206_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6440dee678d477b3b1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e4cd5afab327c66aa6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a68c620963fb98db2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe081fec2826c5c609_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7c5942833c3a7836ff_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a93807b4184c12897e_fk` | `data_space_id`, `plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b6b8f7a22c81cf2cea_fk` | `data_space_id`, `clinical_assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c406884accf861474_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0134981a8ff8ef548_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_49274bbe08a802bc60_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ef545a86c9de36d4e2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ef7a25f68fbc3aeba7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_76377eeac83d9507f0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a868ced527ea9892f0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d0b4e7759098d35f3c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2304980ca6ae858fa1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a8931007f31ca9b1f8_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_45b733e18e2c3a59fd_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_d270a05e501e760944_ix` | `data_space_id`, `clinical_assessment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_assessment_id |
| `p_dc27b7feb8e82f21d8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_revision_links"></a>

## `clinical.plan_revision_links`

Physical mapping of plan_revision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPRL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `new_plan_version_id` | `uuid` | R | `clinical.plan_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `prior_plan_version_id` | `uuid` | R | `clinical.plan_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `revision_scope` | `text` | R | What proposal changed and why as documented. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_revision_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_122635433699822c1c_ck` — primary key: id
- `p_dfa952335301b54f88_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_41ca2e279615e3a84e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ae1cd22ee43f1f53c7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4a7b3634549d5d9c14_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_800772702dd468cb2a_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_cc3861a5d73cf75dda_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_c6a750cb3014cf04d5_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_4a58319ffe558c8839_ck` — check: reference_kind_key = 'clinical.plan_revision_links'
- `p_116f13ed0ebb41e52c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d6ea537ad636d6484d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ef5681a8a6bcecab05_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ba4615d67ceb7bbcb5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d2e201479b4b0be24_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_acadcaa0c7d6f7600a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1bcebf09a010792475_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eec5871a7a98bad007_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5fa8ec444cb7aad7c7_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a79a558ccc5264717_ck` — check: revision_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f8c89bd0a693b8ec5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4d07dbdb3cbc83151a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c6bf48a4a5aab7fd31_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_03dc97b4e473489448_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6d87b6ccbe494ee269_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bbaa11382de4cd4527_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00fdcdfc295bf7480c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1cc610a0c078208eb0_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c79843c0b294716a0a_fk` | `data_space_id`, `new_plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fdb76c859c4e29d828_fk` | `data_space_id`, `prior_plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_50e000536b91b2ac1e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8cedcf1017ece4ed34_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fe320aef0f303a0112_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ed0f93bfb26598829b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_90e512d4559f7debd4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a149c93827d557c1d0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_cee7c33a6652e35730_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a538ecb659e39a94c5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_11589726ca558736b8_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_706616ac98ff76c04b_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_19ef5544065a15f560_ix` | `data_space_id`, `new_plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: new_plan_version_id |
| `p_9dc5c3f41ff3d9a872_ix` | `data_space_id`, `prior_plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prior_plan_version_id |
| `p_ff74dc8dcc0344d92a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_intent_replacement_links"></a>

## `clinical.plan_intent_replacement_links`

Physical mapping of plan_intent_replacement_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPIRL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `new_intent_id` | `uuid` | R | `clinical.plan_item_intents`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `prior_intent_id` | `uuid` | R | `clinical.plan_item_intents`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `decision_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Actual source decision/version where known. No additional requiredness condition; preserve actual source meaning. |
| `replacement_scope` | `text` | R | What changed; distinguish unchanged intent reuse. No additional requiredness condition; preserve actual source meaning. |
| `decision_on` | `date` | O | Source decision date if known. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_intent_replacement_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3e1b83f2dce9af3b93_ck` — primary key: id
- `p_3b34eaa5570ecb709a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_efc8c77f7788b842d8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6dd2fa2ba40160a5a3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6f7b97e3c4f8133825_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d41c5fd24c6434bc6f_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_cb0099d7a24fc28736_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_a1f0682090e5f9ee99_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_db5494d10a41e9390f_ck` — check: reference_kind_key = 'clinical.plan_intent_replacement_links'
- `p_24e3af2044d216b4a1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f6cb1059748fec5a56_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_415b9839940551535a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fc7dd7231fdf5be3b5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bee436235eba7f8016_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26ce169cda25991361_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ac3dd6b454cd8f066_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_061eee044587bbb9d5_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d00a623115dee80a0_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dce0da3b32e449f61e_ck` — check: replacement_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1dc2d12d0b01ad7db6_ck` — check: decision_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d2be4e5cb8960ae11_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_afd1627dfd092692c1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_902aa3a4619748f60d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e01404beed68606260_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_63d2f2cc444eae466b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4dd85c01db205c814d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7d9f6b3b234e267038_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7873564f5250f0366a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1572eeb2b3b63d3d00_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_57e54b10ce564c8019_fk` | `data_space_id`, `new_intent_id` | [clinical.plan_item_intents](03-clinical.md#clinical-plan_item_intents) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_22539219c4e1495b45_fk` | `data_space_id`, `prior_intent_id` | [clinical.plan_item_intents](03-clinical.md#clinical-plan_item_intents) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_afb26dd9b069942427_fk` | `data_space_id`, `decision_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b820c439b5164753b8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec03da7660b5fe1159_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_50fd9307fba0bcef87_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4cbe04512144509b6c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5a212c4d71230e899a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_857f9a55f14e889c52_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c427c7bb29edf90919_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b1cc92684919ead2e3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0a4d01d68b1ca47684_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3bda9b6c7d9be541b9_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_64af1f7cf4f8f30f23_ix` | `data_space_id`, `new_intent_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: new_intent_id |
| `p_5c152f04ced70feaf9_ix` | `data_space_id`, `prior_intent_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prior_intent_id |
| `p_3223358a5dded2ca90_ix` | `data_space_id`, `decision_evidence_version_id`, `id` | false | decision_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: decision_evidence_version_id |
| `p_236f8134db64b616e9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_item_target_links"></a>

## `clinical.plan_item_target_links`

Physical mapping of plan_item_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPITL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `plan_item_version_id` | `uuid` | R | `clinical.plan_item_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `anatomical_target_id` | `uuid` | R | `clinical.anatomical_targets`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `intended_scope_note` | `text` | R | Recorded intended surface/side/region/scope. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_item_target_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_06bb3b509a1b4889a0_ck` — primary key: id
- `p_5be7375176c4e760e2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_668d7c21d25fc18af1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ea6141b7a8a2b06e8f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f54e087e8767a97904_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_055dc32e039aca1d5f_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_1409f43925a472af7f_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3b7877e8661ce92b55_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_49ce40c28b35e986e7_ck` — check: reference_kind_key = 'clinical.plan_item_target_links'
- `p_c13ced5ca1c7a41230_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3bb7ca35b9889d0bd8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b00463affb926461a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_34c16300f0d12bf617_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84ce1ed242d5770433_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_efd5e760980db79491_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32b8816ac0238910e4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97aa1a600f34b815b7_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c818905797b6ad1db_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e4d5d4b369e3cc32c_ck` — check: intended_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b719e411ea1db8723_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7e80fd4095de3ca0e0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a877eb69b3485c42f2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0ad85d35ebcf841c4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8fe9698136d25bb237_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_adb8ddfc32b7654014_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58d2330d1873266150_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_203aff435725d638f3_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_64081e81e4c7cf6a65_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_02f695e2cab7e441f4_fk` | `data_space_id`, `anatomical_target_id` | [clinical.anatomical_targets](03-clinical.md#clinical-anatomical_targets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f81bda404ea384a29d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_67838c8cf613f9d139_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5af11531ea38c25975_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_56c6fe90d73d2b6663_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e9fce47418a8d0399f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ed68f229b30363428f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3cec661f653527ef98_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3621c4304645129096_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0cbd26c2431b6778ea_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ba8de1c904379e822a_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_415d530845eec2af18_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_7009f51ab8380109b1_ix` | `data_space_id`, `anatomical_target_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: anatomical_target_id |
| `p_c73f216fa619dc0bb8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-work_target_links"></a>

## `clinical.work_target_links`

Physical mapping of work_target_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CWTL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `anatomical_target_id` | `uuid` | R | `clinical.anatomical_targets`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `actual_scope_note` | `text` | R | Actual source scope, not copied automatically from plan. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.work_target_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_a41445af511f077aa3_ck` — primary key: id
- `p_18be2d334a6da079ad_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_166e99afcbbbc49efe_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_e94728457a555d6c6d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a4e03741fe99a6c384_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_25957b34efdc27accc_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_80e8ffd7fcdbf5daa8_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_0bdd1e9829d617f5cf_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_54ff3d6c039e2bee60_ck` — check: reference_kind_key = 'clinical.work_target_links'
- `p_cc98aac91c54dd5247_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2b600d5f7677c71ddd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e7bf22402331c94fe_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2b76d008378c2290da_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89bd4cd2bb320f7d34_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97bb198d8068f7cbfd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2349e8f24f6b22cc88_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_419719d607fc7c15ce_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc8fbaca0c5afc2e35_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c814e19bd734edead_ck` — check: actual_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7e31143de79aadb5b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e46fb4bb03ce731462_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a64cbcd6548405f0d8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_819959734d135c9609_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_56ad8448d2f245f913_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e32e4055253f05bc22_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80120654f8d79054d1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_11ce637aa0fa2c84cd_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b81ffbcf55e34a16fa_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ca20effa384cebfec_fk` | `data_space_id`, `anatomical_target_id` | [clinical.anatomical_targets](03-clinical.md#clinical-anatomical_targets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6752bf5960e65a7b91_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c1f8f050709c73660_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3232b6148271e62759_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_54656866b888b702d9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bc55b523c52e56581c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_641d4da095b82666c9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ada1598e1d149ee650_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_94bc79520dba14e2f1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_920c71f6856ea79b8e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f2aab3fc3f4e9880ad_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_104f38226a1b923e5e_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_6fb7178d2b6923bb5f_ix` | `data_space_id`, `anatomical_target_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: anatomical_target_id |
| `p_92976b346d373627c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-work_evidence_links"></a>

## `clinical.work_evidence_links`

Physical mapping of work_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CWEL`. **Typed context owner:** yes.

**Canonical input:** [plans-and-work.md](../../../../domains/clinical-care/dictionary/plans-and-work.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `evidence_role_code` | `text` | R | Documents/reports/supports stated actual scope. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.work_evidence_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `evidence_role_code_version_id` | `uuid` | R | Pinned code family work_evidence_role; code and version either both present or both null. |

### Constraints and transactional guards

- `p_1e6062865488aef0a3_ck` — primary key: id
- `p_bbdbdd4f9f4707264d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3be56849ccd48b8a5f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8094c8209069e2b1fd_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_dddd73a04db30b1fac_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c8e0fc2a3e5c9a5df9_ck` — guard: CODE: evidence_role_code belongs to work_evidence_role at evidence_role_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_99bb56b53e1e3334fa_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_50cbfdecaa70d4fe34_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_31a2bf1979810d28f7_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_2234ca11db6abce0cb_ck` — check: reference_kind_key = 'clinical.work_evidence_links'
- `p_92343b20d2fe40bbdc_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_40989b783e4cb431a6_ck` — guard: Code evidence_role_code and evidence_role_code_version_id either both null or same published family work_evidence_role; no caller-controlled family.
- `p_ca177b8847d3981090_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d8be9d68c183db96c3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_244259b7cb52a7e19a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_34e690a6e3b2c4a90e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5fbc257fc3ed52808_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94d39e935024bc2667_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c07dadfd2d991b5cf_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_621778dcd747292960_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6f02eefffc87714c4_ck` — check: evidence_role_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7febd1afc3c2c3fe35_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_414f289568ffd21b24_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_45e563f9a3f7cb0105_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_451d5724e32622ee62_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_613cb2f90f99e654ec_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_266ac423490f2b9880_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_34b2445fb2c2743029_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f35552aa50af3780c5_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d843c790099f561e54_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_38bb6bb44cf16fe078_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_60526cdc92d09e980a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0f55a8f56aa84f9acf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_536a531d98471744bf_fk` | `evidence_role_code_version_id`, `evidence_role_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c5297e1ab08fae85cd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0e263979f77ab5d775_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_625290ea6f779eb9a7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2d34c805bb9ee64e77_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2af6e155106548eebe_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1001721361319995d0_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a5f227f43f5a693a33_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f47b5db38bb0e8e0db_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_c2284dbe7af0ed6c8d_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_a02089af81145ebbee_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_66f59758623d157035_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-clinical_reviews"></a>

## `clinical.clinical_reviews`

Physical mapping of clinical_review; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CCR`. **Typed context owner:** yes.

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
| `clinical_contact_id` | `uuid` | O | `clinical.clinical_contacts`; Actual review context if present. No additional requiredness condition; preserve actual source meaning. |
| `reviewer_person_id` | `uuid` | O | `identity.persons`; Known actual reviewing clinician. No additional requiredness condition; preserve actual source meaning. |
| `reviewer_label` | `text` | C | Source-described reviewer when no local person. Require known person, label, or explicit unknown reason for a source-recorded review. |
| `reviewer_unknown_reason` | `text` | C | Why original reviewer is not known. For a recorded review require reviewer person, original label or explicit source unknown reason. |
| `review_record_state_code` | `text` | R | Draft/recorded/amended/entered-in-error source context. No additional requiredness condition; preserve actual source meaning. |
| `review_note` | `text` | C | What was actually considered/concluded. Required when recorded; do not generate from upload/receipt. |
| `resulting_action_text` | `text` | O | Recorded consequence, separate from actual performed work. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.clinical_reviews; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `review_record_state_code_version_id` | `uuid` | R | Pinned code family review_record_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a9930bc92f5cea3d42_ck` — primary key: id
- `p_b51378065e287788d7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_dabb3c9ff9af99c0c8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_91aebe65f65a3b8dfe_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_368fb6e8df114e2ea4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_de56e8b2cee6337a5a_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6532adce366d0ddab8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_316e9a7a4520c24607_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cf34f8f0e592b7defc_ck` — guard: CODE: review_record_state_code belongs to review_record_state at review_record_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b395103d2cb1d3a36c_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_8c37b5501fbc750e81_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_fff63672dc57ff6f4e_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_7112bf0287a1554f72_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_12580ea0080617c0cc_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_a98045f73b24b2b574_ck` — check: reference_kind_key = 'clinical.clinical_reviews'
- `p_b8b4eb5f0fa7df0039_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_b85a2f603054e1f677_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bedf146aecaa60f360_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_dbe7b6770830e73cef_ck` — guard: Code review_record_state_code and review_record_state_code_version_id either both null or same published family review_record_state; no caller-controlled family.
- `p_72fc94ffa4ed4b9780_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_be71deb8353067cade_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c3de846298aa77eef4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a98e9d398ada2b68ac_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3fa063699a83e3544f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78f9079276375e74b1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d88c35543dd309c5f_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbb776687511821154_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b5cda55d8b362451c9_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_15365b6b92a038db3e_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8268dff39c1c4d5302_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48e82db3b840725b65_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ba898e7f634e83e8f_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ade2ee2fd85a020356_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dbc5b1aa48c8ab2b1f_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_82dc0f38c1a42a5391_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ed0fefc9c8a7f3aa8_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_081b8ebe4f3d1c949e_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c3d82974a6795f786_ck` — check: reviewer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_798294381364ba809a_ck` — check: reviewer_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0f65e88189cbe7779_ck` — check: review_record_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e32f41adc6bb5970c_ck` — check: review_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d336f463779067989_ck` — check: resulting_action_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70d50c9f428de6ada3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e10eb1057e9dc59321_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8bc746fe019094cdbb_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0dc8b9bd50c22a9df6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b605ff2a8062a1f9e5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf9ad90138e8f469b5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9896de201ab3d59f0b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_446cfb63b87a1e983e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5468b76bad717a362c_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1d3575d4c7fd337827_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d63fe1e2458d5f0b5_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f71414f12bcbc2d64_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5c3f1fc65b4a65386e_fk` | `data_space_id`, `reviewer_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_369fa54fcad811984c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2850770f95333cd24d_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_64e0b3cfc59f5bf9cc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7e108b20fed2f4f0b4_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_49088d7e7c9e0dd1ac_fk` | `review_record_state_code_version_id`, `review_record_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_93c79c0965866b9efe_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c2cfe81942ccba6792_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_66e26ce0553cbd5377_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9aae1ec53dabb5e882_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_992fc261773f1d0a3d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4e04846a048d0e90b7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3c09260842f4a0ad91_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_df5659c4b8272bdedc_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_3e1bf9d6f447382df0_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_b87edb688810e02745_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | clinical_contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_43ee06e44bcb2303a0_ix` | `data_space_id`, `reviewer_person_id`, `id` | false | reviewer_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reviewer_person_id |
| `p_3220792363dc60ffac_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_27a7ee4ddb35702473_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-review_evidence_links"></a>

## `clinical.review_evidence_links`

Physical mapping of review_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CREL`. **Typed context owner:** yes.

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
| `clinical_review_id` | `uuid` | R | `clinical.clinical_reviews`; Review being supported. No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Exact source version actually considered. No additional requiredness condition; preserve actual source meaning. |
| `reviewed_scope` | `text` | O | Relevant page/item/region or recorded scope. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Why this version is associated with that review. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.review_evidence_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_1aaefa2f93670481a4_ck` — primary key: id
- `p_55e5a1e8010ea56686_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a0c4c6588e6236b545_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_608045621a56e0a437_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f631772d3dc52aefcc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3a5a65b751a5df457b_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_541df682525276f8fc_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_51316266071b5d84b5_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_e925ddb0899d49cf34_ck` — check: reference_kind_key = 'clinical.review_evidence_links'
- `p_3ee9a35b04b3b7e0be_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3f15fa979df3734598_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fa87f8d9fb735b083d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b6cc1b4a48aa1379df_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f5c36ad07a680bd6c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3a728100b51b58e832_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_884076bff96f625a94_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_638d08cdf2ae9e9767_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d605afea92e1d1aa5_ck` — check: reviewed_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e6c6262c28eaa853d_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a560d67bd3bec730f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_33b0c42a81ec370977_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_408d186d37faf25bb9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a043265f2b02f42714_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c896a2a1dbd6ecdff2_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_56ef20e8daea34043a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9870731962234a4089_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_19e062291ae0de19db_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e2d69b23ce12142263_fk` | `data_space_id`, `clinical_review_id` | [clinical.clinical_reviews](03-clinical.md#clinical-clinical_reviews) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18bb35065b53e47b82_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_249383e20a7b7fd313_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f7edbda6936b4791d3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_206f79d3cb3bc79eea_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_99ec27268eb47b5f3f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0220aae9b7cdd3da8c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0635b545bd7e95cc08_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d2f8ebf257dde645e9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cf7e221e7856505206_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2c8147e91bc6d46572_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2a954a01a2e804418e_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_763d694829839ae22a_ix` | `data_space_id`, `clinical_review_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_review_id |
| `p_2c6ca18989a5ea4586_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_671f296778e53df657_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-contact_evidence_links"></a>

## `clinical.contact_evidence_links`

Physical mapping of contact_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CCEL`. **Typed context owner:** yes.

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
| `clinical_contact_id` | `uuid` | R | `clinical.clinical_contacts`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `documentation_purpose_code` | `text` | R | Documents/received-for/reference scope, not automatic review. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.contact_evidence_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `documentation_purpose_code_version_id` | `uuid` | R | Pinned code family documentation_purpose; code and version either both present or both null. |

### Constraints and transactional guards

- `p_f3e4b6863136f3ca25_ck` — primary key: id
- `p_a4dfdf1203e0596e3e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_58951cfe7d7f7f54d8_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a44c8706fda790c462_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_061c8d61c3b6cb252c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_391f84d7bf5fb69f7a_ck` — guard: CODE: documentation_purpose_code belongs to documentation_purpose at documentation_purpose_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_599e6476cc23aed967_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_495a84df1f5a1b3180_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d36d75621817f9700b_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_dbc2c0dbb83443672f_ck` — check: reference_kind_key = 'clinical.contact_evidence_links'
- `p_98839a3daca1f16edf_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_93df4da2b2cf946d38_ck` — guard: Code documentation_purpose_code and documentation_purpose_code_version_id either both null or same published family documentation_purpose; no caller-controlled family.
- `p_26378191e09899477b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_83a9c2fe86e4377fac_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ebbe7f871f6d6a8353_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92d6c12912f8bbae29_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aacda37c0ff5365099_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_28f6659d7b95a90b40_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7efb02850ed54d223c_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4ed52a8b9f01d4a496_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5fe591cf941a0cf950_ck` — check: documentation_purpose_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1398115c26c4ea291e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9e2a4e2a9680fa9212_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1e68e3ce3a5b5b510_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b75fe12d4c13b1a439_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8bdafe2b116a10989e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ab6f8f2ab271a1f421_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_42887cd9ef86407ab3_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_27d4f7d458bd032e74_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_882d3342028dba2982_fk` | `data_space_id`, `clinical_contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eddaf6b39ab083abfd_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aee4c34678633a8074_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_414d004fec205aff91_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0f0b38bd0762ed894f_fk` | `documentation_purpose_code_version_id`, `documentation_purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_933d6accba3b895182_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_867fac8190091aface_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1f244d617dbda64785_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_30cdb74129d89256aa_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_24a6d03633ad14e81b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_20e796a769771dfed4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_36fc29cf60b8259b89_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c3a9ed8eacf5e3fe67_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_6ba760aaaef82d8599_ix` | `data_space_id`, `clinical_contact_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_contact_id |
| `p_b8656baf59cb23932f_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_71a9ac408c7eb5277a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-assessment_evidence_links"></a>

## `clinical.assessment_evidence_links`

Physical mapping of assessment_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CAEL`. **Typed context owner:** yes.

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
| `clinical_assessment_id` | `uuid` | R | `clinical.clinical_assessments`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.assessment_evidence_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_9c578768f60d2b2c75_ck` — primary key: id
- `p_be3bc42f3d3812a37e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8d9675950e97a93baa_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d9bc2c6dae6e0cead6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0cc3c328a403dac536_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e61ab6e12000c2b745_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_188d08e8712c18cb8f_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_c732efaffb265922d1_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_a2e71c8be970696ac7_ck` — check: reference_kind_key = 'clinical.assessment_evidence_links'
- `p_49961d46b7e55eecac_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1c5680edf4dbced3eb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_88f1a089ce5000a1dc_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e45fee7b56cad85bd0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5cc6dbd5a2a1df1324_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a1831e0d42990376c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5667d5741e07347a32_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bbe0fd50190bd8758_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_09e03fa6c0f7401555_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_596a9813eb83125562_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b0944ce895511789e7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_139a57c13e7eaa950f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5277bd780fc8a8df0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed0ff8822c9d3a7079_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b570315fb0d0938401_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e49fd0b2010571bc0c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fc91392d03638c8785_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4816afa51382767645_fk` | `data_space_id`, `clinical_assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa3e8d32d1d205e475_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f617b8cc11a777f5f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_87febd5bfdd3f27401_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0af3b57a99a50cd46b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b5c12bae6e4dd47a82_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b8f48a2bc442836ea5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_40aa618bd1daedb67d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_da7de976a9e5dbf1df_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9ce2b72dc0bacb605e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_84699101be618879a7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1d28fa4b8256e7ab0b_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_97094036fd0e153d5e_ix` | `data_space_id`, `clinical_assessment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_assessment_id |
| `p_72ab73d2831889cd59_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_8ca2e34dae964e20e9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-assessment_review_links"></a>

## `clinical.assessment_review_links`

Physical mapping of assessment_review_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CARL`. **Typed context owner:** yes.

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
| `clinical_assessment_id` | `uuid` | R | `clinical.clinical_assessments`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `clinical_review_id` | `uuid` | R | `clinical.clinical_reviews`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.assessment_review_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ab69f6cae50b819ab8_ck` — primary key: id
- `p_78578a2edc5848ba3f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0a11968967b23465f2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_edf0aad0e1d193580e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8dec4d97e27e89c463_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_edef01678d4cf2b0ff_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_7a5735a8a1942a4a39_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_677ac8cb1fc5a52b08_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_f3abb934aeb472da0d_ck` — check: reference_kind_key = 'clinical.assessment_review_links'
- `p_d668ba1bf5df48a756_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bb92fc6e0fed65b898_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e82cc1018000c60dc3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f148809fc63d0d1426_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9b2244c14ce0aafbc_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ca1df0608bc501381_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e25cda5056f3fa30ed_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_080f0089018fa49837_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8960a76ff809eaa2c7_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7488edce129ae3f9c3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_7fdec4a83f219f6c0a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0a4c15f3aeceee6c7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84daa151917ab890f6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_63d705a18835746296_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b9e857f89a90d9385a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_da4a419aee3f2ae039_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c4183f48b3c6403620_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a2f4e6ceaa2699394c_fk` | `data_space_id`, `clinical_assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_81dc2819d4ca6c2a9d_fk` | `data_space_id`, `clinical_review_id` | [clinical.clinical_reviews](03-clinical.md#clinical-clinical_reviews) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e8fc18cc568b9a7f84_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9fbe63db8fe084a5db_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4031dfd5db105dc425_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9d67cdd3c0bf2e859b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f92c6ddb0f7f09d369_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_03e3cf10e853098ca2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5491c0be10626e2fa8_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ddcf67201e9baa80df_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_18c2acf93f066fadbb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e03460d486c1751371_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_6112a4254b7b392ef0_ix` | `data_space_id`, `clinical_assessment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_assessment_id |
| `p_2ffa9b41c5b65aa821_ix` | `data_space_id`, `clinical_review_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_review_id |
| `p_de8ad1d4ba762f8f79_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_review_links"></a>

## `clinical.plan_review_links`

Physical mapping of plan_review_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/evidence-and-review.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPRL1`. **Typed context owner:** yes.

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
| `plan_version_id` | `uuid` | R | `clinical.plan_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `clinical_review_id` | `uuid` | R | `clinical.clinical_reviews`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_review_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_203fcfa2f92ebd7e2d_ck` — primary key: id
- `p_83b6ae568bc6209510_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1b51b784d01fd04328_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_62e93379261fc6b131_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4dd37649b51b479ddb_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f770371d66d0b50ad5_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_addcf2ad5219fb5ac3_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_382fbebd35afa229d3_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_4cda721455571c4007_ck` — check: reference_kind_key = 'clinical.plan_review_links'
- `p_05492bdab2dde98aa3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4995f2c91397116b87_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7953d838c2756ca169_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4e17356e072d144b61_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_042f147926f0e24a53_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfe41285c7fcc56106_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8fbab4939fc67eaeab_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf5377b4b2f7d35ac8_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a84ce5f2eb08edde5_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e89617023e5c661523_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_06c389387f692fbebc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fc4cacbb7a93dcf247_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d8ccd6f33cee45ba4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ba60bce01c92730686_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e1743f1ae8204e957f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c93517f7ca8f181d2c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0a8a4dd8845f1bfee_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3dde76259119248468_fk` | `data_space_id`, `plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_53aa583000865e8a25_fk` | `data_space_id`, `clinical_review_id` | [clinical.clinical_reviews](03-clinical.md#clinical-clinical_reviews) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8ef0368377cb6bd6a8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3c8f8ac5ffa10974e8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f52f7503268ef509bb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_57561ae1ed779f6c63_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_64c81d0f302424e711_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_170fdf5a64ac0fa184_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_61024256601b8a5816_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_215294c4260dbcd321_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b04f28fad7911eb0e5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1f6d395fd6350fcf86_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_18e73a345bcf9b76d9_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_0f6f215c1fba06ebdc_ix` | `data_space_id`, `clinical_review_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: clinical_review_id |
| `p_cc145f0378db5fcfb9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-scoped_care_decisions"></a>

## `clinical.scoped_care_decisions`

Physical mapping of scoped_care_decision; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CSCD`. **Typed context owner:** yes.

**Canonical input:** [decisions-and-communication.md](../../../../domains/clinical-care/dictionary/decisions-and-communication.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `decision_purpose` | `text` | R | Particular clinical work/explanation scope. No additional requiredness condition; preserve actual source meaning. |
| `decision_result_code` | `text` | R | Actual recorded acceptance/refusal/deferral/unknown meaning. No additional requiredness condition; preserve actual source meaning. |
| `stating_person_id` | `uuid` | O | `identity.persons`; Known patient/representative making statement. No additional requiredness condition; preserve actual source meaning. |
| `stating_person_label` | `text` | C | Original stating person when no local association. Require known requester/stating person or meaningful original label/explicit source uncertainty; never invent a local person. |
| `stated_capacity` | `text` | R | Patient/helper/claimed representative or other source capacity. No additional requiredness condition; preserve actual source meaning. |
| `authority_evidence_note` | `text` | O | Particular action authority evidence and uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `decision_note` | `text` | R | Actual scope/options/limits as recorded. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.scoped_care_decisions; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `decision_result_code_version_id` | `uuid` | R | Pinned code family care_decision_result; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_79a7af6147082fa05e_ck` — primary key: id
- `p_4d5debbfb7c2c6e51f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_29e467eccfe9ce3071_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_855fe9f0eaaa92bb09_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_cf4391effc1c524c42_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_97ce63b27fafc44da9_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_95ed08c737dca7b5c0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c15d0f1df1cd65061e_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a049f6082d9179ea8e_ck` — guard: CODE: decision_result_code belongs to care_decision_result at decision_result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2a6b9cba915368f126_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_363a45873db56352a1_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_172b5a972faf37d0af_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_def3b10b5c4f3d5aa6_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_ccd5bac5dc285d4363_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_27336bb05c43cd4107_ck` — check: reference_kind_key = 'clinical.scoped_care_decisions'
- `p_c71dbeed0227ca6269_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_8b22ff97d07d0a0d78_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_81fa8f3861fb22b00c_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_54d6fb6b405c3af99b_ck` — guard: Code decision_result_code and decision_result_code_version_id either both null or same published family care_decision_result; no caller-controlled family.
- `p_f1b0ece1596683d01a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_29b644e6648876db65_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_24fb50ad508113b646_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_051589d49edfea81ad_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97e2257c36e6a8bd23_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_744a98f8acd916f322_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c6e27670d1f63ed200_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_400914f282e66da315_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_417c8754cb0e4e4c6d_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbfcc3cb98c5568dc8_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8075b8a56116d97efe_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81ebe0de2347b0f1cd_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_565252f4bd47065989_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bd5c59ab61ed136508_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c569e7af429f5d50ca_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a0cfeb45a68c149994_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e31509d1b93981efbb_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad60ccd9d730dcda3e_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_677da9d80486400306_ck` — check: decision_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3edf65435ca1f6b33a_ck` — check: decision_result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_920ab033c79b4eec76_ck` — check: stating_person_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c87ec9676681e56f8_ck` — check: stated_capacity is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc9ea79bf35a7e4159_ck` — check: authority_evidence_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_501c525a79af712148_ck` — check: decision_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7065110090c419ecf_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b51d0ee72d6dc4ffc_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_15941eea3ad897c6ac_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16cf447a3fc1922298_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d992c047e4995ffebf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1111d9b9b95bb3196b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a14903c5f677c29cd9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6d244e1780fe024449_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1f7fda385c97148e7_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fac2a48461cfa7434d_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_29ebba006e5232ec72_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8eea41dd4b013071cd_fk` | `data_space_id`, `stating_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_24b51b114f091d815c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_26476254518dd7534b_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d41dfc41aa9a3652ca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_553b6f9549415a2384_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e347006d97088c474c_fk` | `decision_result_code_version_id`, `decision_result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9643257d0c3fac1c08_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a4bf7cde742f0074c2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5fc5b7d592cc211ee8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4ca76bcd8eea9c1aa1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6ca8c82047816ee3b5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ecbd169444c549f6cd_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c3a193daf0a6a12395_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5b17c5bf2b57482cf2_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_c2147ba656a4716f91_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_cf90e74f6cf4feffdf_ix` | `data_space_id`, `stating_person_id`, `id` | false | stating_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stating_person_id |
| `p_92fbc7ff06af0443ed_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_073f938e283bd596ed_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-plan_item_decision_links"></a>

## `clinical.plan_item_decision_links`

Physical mapping of plan_item_decision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CPIDL`. **Typed context owner:** yes.

**Canonical input:** [decisions-and-communication.md](../../../../domains/clinical-care/dictionary/decisions-and-communication.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `plan_item_version_id` | `uuid` | R | `clinical.plan_item_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `scoped_care_decision_id` | `uuid` | R | `clinical.scoped_care_decisions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `decision_scope_note` | `text` | R | What work/version the source decision applies to. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.plan_item_decision_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_5b9e977d13e1dfd7d1_ck` — primary key: id
- `p_68684fde718039d2d2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5ab5b7a6c907779c71_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a7e4c28c66cd96c6ab_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a2fd571d7a2184d2d4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4425dcc88179c89238_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_2353744cc22db66550_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_c74241ca2977b83e10_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_bcf768b7e03f39436d_ck` — check: reference_kind_key = 'clinical.plan_item_decision_links'
- `p_c7f1b76f930220368b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d8c5fc3be1d87f4648_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_75c807108c275a2470_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d0d02aa3a350bbaf9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbfcf8a88d41e91874_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_80afcdf24c887df924_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cb0d5769f0f2a3f71_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_14a508c3291f364f41_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_54510ec154cc6e5a0a_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fdfe5054d4ed230f74_ck` — check: decision_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5e872e1e8fbd28a06_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6605ed12c63b4fc514_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4f2fbe11462eb815d0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48c527dd1e046a11f3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_962f21d12a4150f0d0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_caa8852e0425714f32_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9dc743c2c48907b381_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_17618909dc484d9c5d_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed0c103e70670a35df_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aec8fe9ea28816a76e_fk` | `data_space_id`, `scoped_care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58455d9b27b176853b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed2853201cab8e5dd2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_97877a4a816419e3c3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2f5b8cec7d6f6ff6a4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_fa75cfae1d816dfe88_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_55361dc2a1169e721c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_74d598f8c88262c02f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_72e6691d3f919afb15_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0bb52a962560036348_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3e06ec4116dfb82e82_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_c6c5e88d5b3f0c2880_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_45c273f9687c9e3e42_ix` | `data_space_id`, `scoped_care_decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: scoped_care_decision_id |
| `p_d3360d70d859811083_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-work_decision_links"></a>

## `clinical.work_decision_links`

Physical mapping of work_decision_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CWDL`. **Typed context owner:** yes.

**Canonical input:** [decisions-and-communication.md](../../../../domains/clinical-care/dictionary/decisions-and-communication.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `scoped_care_decision_id` | `uuid` | R | `clinical.scoped_care_decisions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `association_purpose_code` | `text` | R | Scope of actual decision relation; retrospective reference not automatically pre-work authority. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.work_decision_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `association_purpose_code_version_id` | `uuid` | R | Pinned code family work_decision_purpose; code and version either both present or both null. |

### Constraints and transactional guards

- `p_69b545dbf3a5889ef6_ck` — primary key: id
- `p_8ef67878dd9e3e7929_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b3faa45215c23ce37a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_77a22f3eae39ed6ec1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_572c75bff61330a3ec_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bdb6182d2098532a9a_ck` — guard: CODE: association_purpose_code belongs to work_decision_purpose at association_purpose_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_344c9701d7b29df5e5_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_176716092ad45db90c_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_06ea6ac2d9bba69a98_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_4268cf18efa0bd5a54_ck` — check: reference_kind_key = 'clinical.work_decision_links'
- `p_5e4cf686097177df53_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2673d5e479cb205fbf_ck` — guard: Code association_purpose_code and association_purpose_code_version_id either both null or same published family work_decision_purpose; no caller-controlled family.
- `p_663e782b1be7964cbe_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d90b5d9386d89cf4e1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a97a238c2d023486a9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40501bfb61fef0b1ab_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b678e0c8df8d9776ad_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5bbbc4f9005a076320_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_342bcbae8aa89b78d5_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1f4bb4015876e61e08_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01aeba80934a567051_ck` — check: association_purpose_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78c151ac81c8aa0b30_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9872a4316ba0f8b6e2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea248ff17646d7998a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e8cb72321a3362a5d2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c3ab305c73ff4ec37d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_86e192cbabc2289b6c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_50cb47237c2b48cc99_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_190e5013cea5d448ab_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4cb454845124fffbaf_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8c8aa4130c7d71bf10_fk` | `data_space_id`, `scoped_care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1fc9f4856b68064ea1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c0dad60bc6e1a16093_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ceaaf3553cbf424f39_fk` | `association_purpose_code_version_id`, `association_purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a429fba2dc8fa204b8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8539a5daa04c4b64ea_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_51e2db6cd5038c8308_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d9629ed3e66cdf5264_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0cc70bf7cae139c7e5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_028c30946f0215c276_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e6015874bb0e7e0a55_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6c7cc8fc165ede3ca5_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_62822d0007f44167d5_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_55db4590671c4922f8_ix` | `data_space_id`, `scoped_care_decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: scoped_care_decision_id |
| `p_beace29994b76bd708_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-decision_evidence_links"></a>

## `clinical.decision_evidence_links`

Physical mapping of decision_evidence_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CDEL`. **Typed context owner:** yes.

**Canonical input:** [decisions-and-communication.md](../../../../domains/clinical-care/dictionary/decisions-and-communication.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `scoped_care_decision_id` | `uuid` | R | `clinical.scoped_care_decisions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.decision_evidence_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_dbb204e14099079c69_ck` — primary key: id
- `p_d4a9af8c7375ea610a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8bf29920680f44cba3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_73e309e54b6c1e7cb6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5d0719834adffb9f6a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1fe2c83e28232b1221_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_b085d537eb0fa5f305_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_dbd47a9f479908f5ad_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_c9986e07faa09e092e_ck` — check: reference_kind_key = 'clinical.decision_evidence_links'
- `p_d187619e063bef9f53_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1b03adf66aabd201ab_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd141833fcb2499ac1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ba5076819d00f59df7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d29a4544aafb397d2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_186e835d9fa576a4bd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_773a59060ea85638c2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_facabc3ec6f28c8eec_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc9b6cfd96c73f8312_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e7763533feec23ab0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_538ac05255e3631f48_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a1152d7d10ce3ecf9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16c89a1cba7d6848bc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22e066326865dadbda_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0b19446fb602def3a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d36b7e30e2427fd0b5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_45949a85c317866616_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c4485bf512a026ce90_fk` | `data_space_id`, `scoped_care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54274d29931cf1e7f8_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_023989045374665706_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4e5ace8fb7a60c47aa_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f48b2ca1d3fc5f41ca_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4730955e8d3bbe97dc_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_39e64d5bffef16125b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9603bac57d6dc21b91_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_99f30dc795ef9deddf_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_783ea931cf7977e745_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d732c9df26b4ea07a5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f0abe4d2a59fec9a1f_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_55e2fb6d481fbf152d_ix` | `data_space_id`, `scoped_care_decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: scoped_care_decision_id |
| `p_db2ac358140e9c1883_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_60450ee26c3dcfee68_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-decision_communication_links"></a>

## `clinical.decision_communication_links`

Physical mapping of decision_communication_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CDCL`. **Typed context owner:** yes.

**Canonical input:** [decisions-and-communication.md](../../../../domains/clinical-care/dictionary/decisions-and-communication.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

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
| `scoped_care_decision_id` | `uuid` | R | `clinical.scoped_care_decisions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `communication_id` | `uuid` | R | `coordination.communications`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `communicated_scope_note` | `text` | R | Version/scope intended or actually communicated. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.decision_communication_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_da0aa82305a1fbce8d_ck` — primary key: id
- `p_396893e7fd1c5f381d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c87ed49cccde586624_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_dcf592f6088ad9bd63_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_082c8fc18a7ea1580c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1fd1b8172923047002_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_090f3692ac36ffd191_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3c229b2a721ec069a4_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_f845c7c2baac61e3b4_ck` — check: reference_kind_key = 'clinical.decision_communication_links'
- `p_634df447d96c632b25_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0eba3c03b1da2176f2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_36c5e51c4a5e7f9af4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1a6ef03e4ddb867f89_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9865a43d2a524ce625_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_413ae628324aea1e55_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0477278a761961c75f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3a0db3bf0fcbed6205_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a62762aa8ecefec8e_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cdf62082dcc9dbd8c3_ck` — check: communicated_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_479932aba3adf66947_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fe884d88a971a218bc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44f0887ad4d24fba6f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d456a468b87ae51bbd_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bbc2da98d42bb4b16d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a3acc5c82813265c26_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_34029388e6ce242506_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_73eea61ad40b20e983_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0f578325433e2112af_fk` | `data_space_id`, `scoped_care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2e719f64ada0b7c298_fk` | `data_space_id`, `communication_id` | [coordination.communications](02-patient-access.md#coordination-communications) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3263aca46eb3af5c44_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec713e15368c6b1314_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5ea30433e8b5e33412_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_95e30162686780eb46_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_50ef755010c2200ca4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8d1549a827cbffd5b9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f84fb6caa6f8f8a97c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b911ecb50ed147e10f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f610f7c3ab6ad7af93_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_354e5f6aad5b0487ab_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_0509a8cb1d310e9bba_ix` | `data_space_id`, `scoped_care_decision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: scoped_care_decision_id |
| `p_6d75e9204d579fd3c2_ix` | `data_space_id`, `communication_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: communication_id |
| `p_19b6fb6c73b73528d9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-note_versions"></a>

## `clinical.note_versions`

One original, amended or addendum clinical note version

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CNV`. **Typed context owner:** yes.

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
| `note_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `body_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authored_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `entered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amendment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `clinical.note_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.note_versions; immutable. |
| `note_kind_version_id` | `uuid` | R | Pinned code family clinical_note_versions_note_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `author_participation_id` | `uuid` | C | `clinical.clinical_participations`; Required for locally authored/issued care; actual author with current clinical scope. Outside source author is retained separately. |
| `source_author_label` | `text` | C | Outside/source-described author when no local contributor is known; not the audit writer. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2d3585994cbb576f3f_ck` — primary key: id
- `p_c96949153cff121ca5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d93848cce93c1a7742_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_bda609ccd40ec3ee5b_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_d143319e7cc3b76182_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_663494cdfeec634520_ck` — guard: CODE: note_kind belongs to clinical_note_versions_note_kind at note_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3ce27ce5f3f91945f3_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f60f0e1f42bd793c51_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e1db1968948fe96820_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_a8a86f0d2d3f916320_ck` — check: reference_kind_key = 'clinical.note_versions'
- `p_15c6a25d6a7fa67a89_ck` — guard: Code note_kind and note_kind_version_id either both null or same published family clinical_note_versions_note_kind; no caller-controlled family.
- `p_fbf86ffa07c97d407b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_79e9d2f16ed003007b_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_e5c5c11bc84d6a565a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a1b56dbdec03fce5f0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bdeffa9458de8bbe81_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be1dbea7f22cc72690_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_778a20f0f6ef38c904_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f0ed3fd05ca709773_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_251b558854cd61e182_ck` — check: note_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4496c0e3968c2c728a_ck` — check: body_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_34dad330a10b11d4b6_ck` — check: authored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ccf3f3ed969a298550_ck` — check: entered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b555ee52d7d00377ec_ck` — check: amendment_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a91875da46d2a4f381_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d4b010f0afb6831ce_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b8e9316ce7457dc81_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0af081c208dfeb509b_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_99c33f90508e631120_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e12272ab56259d7171_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37a73a72219dc2743f_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a2a5dedfec1dab01d0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_63a8aa9698621c8d25_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0c98d3e5a0dc5ff097_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_589c4fefc5fc37ce67_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d1885987109366ba98_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cc1383abbf1910b60c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1d20b2a31419e9d76a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e4be1e19ba4b40ce0a_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e528cc786c98d1cbd4_fk` | `data_space_id`, `previous_version_id` | [clinical.note_versions](03-clinical.md#clinical-note_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_550230b3bbbabc838d_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_002f4e9fa13b83b0d3_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ee7e5c1b07aa571715_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e57fb31223e8436cde_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_719463649c1ee3b7bb_fk` | `data_space_id`, `author_participation_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b0004ef989c9cf53eb_fk` | `note_kind_version_id`, `note_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_89c84fd6f6a5070b7e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d437c5071cc276473f_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1b766248195d4dcdba_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c7819fae373ed1d899_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_04d42ee33dc2c6598b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c257b4ac32b4527cb3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_36e0c0f51a0628533d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d1699c1d5a574d236a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_06cfc545419b0f949a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d5923739ed1a9d0d75_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_bc4bde7c11b6be70e3_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_4ed68148807b0d1d7b_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_921c14a856c7270894_ix` | `data_space_id`, `author_participation_id`, `id` | false | author_participation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_participation_id |
| `p_77a124b3dc6d2a642d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_dbb4d76f66b9b20105_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |
| `p_d8b21f6078d65e9ea0_ix` | `data_space_id`, `contact_id`, `authored_at`, `id` | false | none | Exact contact note/addendum chronology |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-attestations"></a>

## `clinical.attestations`

One signature/attestation of an exact clinical evidence or note version

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CAA`. **Typed context owner:** yes.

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
| `attestation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `attested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_signer_name` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_signature_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `note_version_id` | `uuid` | R | `clinical.note_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `signer_participation_id` | `uuid` | O | `clinical.clinical_participations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.attestations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `signed_material_digest` | `bytea` | R | SHA-256 digest of exact sealed note/evidence material; source signature evidence is retained separately. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_efdefe9bffaf1b1142_ck` — primary key: id
- `p_a8e5e3d6494ee18823_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_02f0252492b2acc69e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_529dbcb26e185603f1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f9281ee91c4211b50e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8af286ce157eb0f6b4_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_f7b8d7992dbb151a59_ck` — check: reference_kind_key = 'clinical.attestations'
- `p_d0805434d875ec5145_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_918612ff69bc8b0d68_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_098430b572dbd1848c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_595a31fa5dd5ccff5f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd4caee56f8f6f3241_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1d60646afd66ed499_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0aff3a1734e5528f2a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d190be88026be803c8_ck` — check: attestation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_652e27efbe681081d6_ck` — check: attested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_76c9cf5f821084c5e7_ck` — check: recorded_signer_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a5713f1b207784287_ck` — check: source_signature_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70632885aa8ef81f2e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ecf1af753ec28b5b53_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6b57a8b94d1ff72ed8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_855ef558575bacf5c0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_037fe3bdb8e052066d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_645594a8bf3ccca645_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bfd31b59dfb8274bfb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_625394896bdda543b8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a9fb5592401e96cca1_fk` | `data_space_id`, `note_version_id` | [clinical.note_versions](03-clinical.md#clinical-note_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_671ac2019c901706b4_fk` | `data_space_id`, `signer_participation_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_39a731d61361f6bde7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_99cab15a3495887e92_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f92ffa4007418345e0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_00ff779826eed13fc9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d97efbd0a7032a6e35_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c0fb001e9bc2bdb82f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b0c8e1004ef0dd2eb0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d3b3cb26ec341ba8a5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a6824b061b9d406078_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_880fd448f1a7b3175f_ix` | `data_space_id`, `note_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: note_version_id |
| `p_6faacad965a8d2e991_ix` | `data_space_id`, `signer_participation_id`, `id` | false | signer_participation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: signer_participation_id |
| `p_1e725e69001e61bc24_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-history_items"></a>

## `clinical.history_items`

One reported clinical history item with informant and uncertainty

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CHI`. **Typed context owner:** yes.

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
| `history_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `statement_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `knowledge_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.history_items; immutable. |
| `history_kind_version_id` | `uuid` | R | Pinned code family clinical_history_items_history_kind; code and version either both present or both null. |
| `knowledge_state_version_id` | `uuid` | R | Pinned code family clinical_history_items_knowledge_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9e2fc5dbd88fa642bc_ck` — primary key: id
- `p_0fa025938f1a446203_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8409644290631068c6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5cba926fa052f1eeb2_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_3d5c3ad00aea3a798d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1cb276bb031dcffad7_ck` — guard: CODE: history_kind belongs to clinical_history_items_history_kind at history_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ee2506dc881f14fb31_ck` — guard: CODE: knowledge_state belongs to clinical_history_items_knowledge_state at knowledge_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d586e6c95003391835_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_08d2c4a549ab3fd54d_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_170d461182fdc65a12_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_88fc5c87ad3dc7dcdf_ck` — check: reference_kind_key = 'clinical.history_items'
- `p_0aa5853366c6ba2344_ck` — guard: Code history_kind and history_kind_version_id either both null or same published family clinical_history_items_history_kind; no caller-controlled family.
- `p_61eb8abe2f22fc9586_ck` — guard: Code knowledge_state and knowledge_state_version_id either both null or same published family clinical_history_items_knowledge_state; no caller-controlled family.
- `p_948e64a956f04e10de_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2a92f15bbde4c67b2c_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_38052874adae079184_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_83ae35ddb7d0c66824_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1e128aaf2b9b5bb5f5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69621cc685419edcfa_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d4179195c305103bce_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_068c13883aa02173d4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64f3e0df9244ea402f_ck` — check: history_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_498fc7ee25627ca31e_ck` — check: statement_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cdcf628365e73a2d42_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_236b1622eca88dea10_ck` — check: recorded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_774e4c85da7defb8b8_ck` — check: knowledge_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec83e3759d4a45d68b_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6b9b4f38319c00b46_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d1a6b75f3d4fc70ac_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e737da2d0b78321f8f_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_949e29a730ea5fd85b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e69ba34094a0d01bed_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e01b7e83be50746df3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5be5410ebeab0eb4ae_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1fca49f79ac6084190_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_80c47c7d2238d8ba92_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5cc04aa623a856cd78_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d481284794486fb86c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f3c1f5bf48c1354523_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_362068477e48daf87d_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c2eea6faa327ee5329_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6ee5125f95f099dc13_fk` | `history_kind_version_id`, `history_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5f33838253c240ed40_fk` | `knowledge_state_version_id`, `knowledge_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8b4095b1b8fa54998b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9d2d39e5c031d79805_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d5d68546da7e1b6fde_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_adf33ea79eaacec956_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f2179926a5139bed66_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bc23aa1de0d1b73386_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4214ccbaf089bd06fa_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9f8f4fda55df5eb35b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ea8f17d91530f4eaea_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_253963ef5caf5aab62_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_f7b2e21deb89eece19_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_7a0fa83f8e747c23ba_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-allergy_statements"></a>

## `clinical.allergy_statements`

One source-attributed allergy/intolerance or explicit uncertainty statement

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CAS1`. **Typed context owner:** yes.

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
| `substance_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reaction_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `knowledge_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.allergy_statements; immutable. |
| `knowledge_state_version_id` | `uuid` | R | Pinned code family clinical_allergy_statements_knowledge_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_cdef53fac7060619f5_ck` — primary key: id
- `p_ef0bf10628ba342426_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b083ed51d399a84581_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_987e23cb1ed2035daa_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_4d8f0d23c949ecf4f0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_98219cc90d34a135da_ck` — guard: CODE: knowledge_state belongs to clinical_allergy_statements_knowledge_state at knowledge_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2bf860253a28181709_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2690ee7064fd89e03c_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d52435dfff02f4d194_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_43b975f27517dab4d6_ck` — guard: When knowledge_state says an allergy/reaction is stated, substance_text and actual reaction/source context are required; explicit none versus not-known is recorded, never inferred.
- `p_0644e615f0255f8cd1_ck` — check: reference_kind_key = 'clinical.allergy_statements'
- `p_66a779a662eff350b3_ck` — guard: Code knowledge_state and knowledge_state_version_id either both null or same published family clinical_allergy_statements_knowledge_state; no caller-controlled family.
- `p_d1b2d06999e9e174f1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a891c4d261d85b5dcb_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_817a94dcb95709df2c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c988ae8e1bdf6e8251_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e839151d5550b0727_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7bfea7aaf993733561_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3dcd5fd18b6994732d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7df4152a57ee45eb72_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee7975f56a06bcf4da_ck` — check: substance_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b08be928462dd7946f_ck` — check: reaction_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a16376a07a04a051b_ck` — check: knowledge_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51ee34704b3e542c30_ck` — check: reported_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4e61a7da2852df5c5d_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f14207acd69429e060_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50dd57e82a76f8da09_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a6b25b2fbc812eb00c_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_328b36e9d750529d3b_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ecfd8e199ae4dd270_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e124adee709ba784a0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b4fbbe7c14691aed8c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b33867d8683097dd03_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4ec10453c4b1ecf907_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e57db93be64f338f96_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5499cfe6a86dd812fd_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b16eedaf303dbfeef6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_092e4e51204b7dbf0c_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e9308d97bb665a63c0_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f63f0d52bbf747cdae_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_34251dfb32162372ee_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_734fb7af39b4f2d4f0_fk` | `knowledge_state_version_id`, `knowledge_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5b56112d8487f93d9f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d6185215c1c2ecb250_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_484d00d208de079716_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4986f468dd77353aca_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7a90f3791ffec1767d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_de407885585d3612d9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e8e36f77af117a09af_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7b72cfced8685c7e0f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_af65012019a53e2e3f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_812050a41bc7155123_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_fc61156dc371a03eb5_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_1fb77d76c7d97c55b7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_dd74f4263d2e993ee1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-medicine_use_statements"></a>

## `clinical.medicine_use_statements`

One reported actual/current/recent medicine-use statement

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CMUS`. **Typed context owner:** yes.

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
| `medicine_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `use_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_start` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reported_end` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `knowledge_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.medicine_use_statements; immutable. |
| `knowledge_state_version_id` | `uuid` | R | Pinned code family clinical_medicine_use_statements_knowledge_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7a2773781cfe592d17_ck` — primary key: id
- `p_a1f9edacf77d00ec78_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_24c51881e501ca1bed_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3d7220773f98fa551b_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_ac5bf7302a12216d9d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_120172329639fafb97_ck` — guard: CODE: knowledge_state belongs to clinical_medicine_use_statements_knowledge_state at knowledge_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f86f8339a0277a60ab_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_96122fb2af024bc2d9_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_42ef899615984e3085_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_1cdacf0200abb5f928_ck` — guard: Stated medicine use requires medicine_text and source/use context; unknown/not-reviewed carries no fabricated medication.
- `p_7db27aef62ab18e8c9_ck` — check: reference_kind_key = 'clinical.medicine_use_statements'
- `p_02247851a5e62282eb_ck` — guard: Code knowledge_state and knowledge_state_version_id either both null or same published family clinical_medicine_use_statements_knowledge_state; no caller-controlled family.
- `p_9af90fa0bf0702f5e5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9680ae898070020401_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_d68c4a5e19689e8197_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3022015d99d7693a72_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c0f122fabc15c0b4c8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a715b9237802d2bda6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_234efa20f9c90bcb7e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee78fc3efb42af2182_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e61e7b44549746135c_ck` — check: medicine_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fcb9ccbc76f95b2ca8_ck` — check: use_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fcfcc225142018ef0f_ck` — check: reported_start is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4568493d719f508083_ck` — check: reported_end is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f02565547613128af9_ck` — check: knowledge_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e50fc8263457be0e8b_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4fc80d9989f54692c5_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_853f2c9f58b57c9c06_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9fea90355b70153676_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1111e46ef76a172aa5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b15f0666af022657f0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dcc6c15862976c7ed4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3053ef1b94c1103c2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cde6f1fa2fbd30b54d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b4a193f3a283173da4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_454e5f4ffd7a8fc729_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09c8fb3cd80cd98375_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3149a44aaaac792273_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54f9ce5ff7af1c1ca1_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_74e9e0c818d97b620f_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a8696dde6dd6010a57_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_09b09deb2912cfa38d_fk` | `knowledge_state_version_id`, `knowledge_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f848a87c0fa727e99a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_596479e0dd43047036_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8b3c2ccc331cdbac31_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_90ad757b7919c17e67_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_434c6986bdba0d6af9_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_05fce74a54279f3a73_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c5fbbae83afa0719d3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b12cbffe7d17c3e7a8_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_36784adafc28ee36d8_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_73e5b501c15a5c0273_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_ed4572f44f04451593_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_4d770c2be023bdcd02_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_bb6dee7d837924f12c_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-medicine_reconciliations"></a>

## `clinical.medicine_reconciliations`

One review occasion comparing stated medicines and instructions

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CMR`. **Typed context owner:** yes.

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
| `discrepancy_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `review_result` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `reviewer_participation_id` | `uuid` | O | `clinical.clinical_participations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.medicine_reconciliations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_77d64fa1795a1d3413_ck` — primary key: id
- `p_d6c4842df86709809b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d82933883d7fc0bc0c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9793a47ae4ecb61a29_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_55f53301b663fe8b29_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b6f1754cb13a9eaf78_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_02db6a84211d7cdcf4_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cb80dc4e8f63e7446b_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_9780183aa922832e95_ck` — check: reference_kind_key = 'clinical.medicine_reconciliations'
- `p_e20cd8335b04fbe00e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b03abf093d7c951091_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_52e0b4d9d2f81ab004_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b570b2a059961ceda4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ee9a3b2f57bf667220_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64954a169820201ae3_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b26026fb8aa196e29_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_779b53371ddd1ec0f5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd984e1a687e9ee68f_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f05c1dda94b69c563c_ck` — check: discrepancy_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c35205324396895e2c_ck` — check: review_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63ceb513e15e3db147_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_501f6517f353e23068_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79f74b913d4ddd0abf_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ceacf4681fbcce32ec_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27f4e3b93fca03f183_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d4c2d02d5eb35795c_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4a2d9c56650666dcd8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af7d25115ba9ad74db_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b56eadab49f5e2162_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f1f8e94c6f4c0e9ebf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3d3344eb36b2941a9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a259f27ee47061fe65_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c6ed730e2201285013_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_97183b8cef58870eda_fk` | `data_space_id`, `reviewer_participation_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8cb5a271618d4f4123_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_678f3c172a9ebe9cdc_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09d1fe7603c1732f68_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_54a82c497e3ba0f362_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_99ed265a3ffa97e8ee_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_81a749407db087839f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a9863ca0d65d5dec72_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_47f493e4d30f06dd94_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4698b9fefd67c87d0d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bb7f3117290785ef87_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a6ad7367d7a5ce7a0c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_31d0bb4f4b68623172_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_15ddc52613edd0d5b4_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_5fbd65cceb7f793078_ix` | `data_space_id`, `reviewer_participation_id`, `id` | false | reviewer_participation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reviewer_participation_id |
| `p_1b2d6aebea2d7a2dae_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_037738f61ab46acd1e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_8339ffc50d54e0ac48_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-medicine_reconciliation_items"></a>

## `clinical.medicine_reconciliation_items`

One medicine statement considered in an exact reconciliation

**Ownership:** business. **Coverage:** C09. **Specification wave:** W2. **Registered public-ID kind:** `CMRI`. **Typed context owner:** yes.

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
| `reconciliation_disposition` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `clarification_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reconciliation_id` | `uuid` | R | `clinical.medicine_reconciliations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `statement_id` | `uuid` | R | `clinical.medicine_use_statements`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.medicine_reconciliation_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_55342f3a0f13bad883_ck` — primary key: id
- `p_6e1eeb2cec5c4c5850_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6cf982804dbbc59fb4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_fc326caf2cf062bec2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_79ae91c1c58fe949ba_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fa3119549aa1ad143b_ck` — guard: Issued/signed note versions immutable; attestation binds exact note/evidence digest and actual signer role. Source clinician, recorder, author and audit actor may differ. Unknown allergy/medicine review is not none. No empty medicine statement is interpreted as a stopped drug.
- `p_fa36572cf1629d6192_ck` — check: reference_kind_key = 'clinical.medicine_reconciliation_items'
- `p_ecabdfc03897cbd712_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2cd42aac591c71d397_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c9ea4dcb8bba803570_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d78086fbda43380c54_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b04feb673ac465f2e6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_33bf838e83b0d89479_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ed4a57c89efdd992e9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40c12381477b1c1901_ck` — check: reconciliation_disposition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81557e5ec98da8bdff_ck` — check: clarification_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4be21fdc1bf881ce1b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_446c2cbed025f186fc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_629dd5a4c77e118ca1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_38afb9177914443418_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25ff69c7c89d0dbdd7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b09458708a028c97a9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_24e5df7728fc28342a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_25b8fbc1345dcdcfeb_fk` | `data_space_id`, `reconciliation_id` | [clinical.medicine_reconciliations](03-clinical.md#clinical-medicine_reconciliations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d6cc4ea94337fc7a44_fk` | `data_space_id`, `statement_id` | [clinical.medicine_use_statements](03-clinical.md#clinical-medicine_use_statements) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb2952c00fefe5b022_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4154a5ed84a987a8ae_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_58d7aad3428140706c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e1304c1cc1d8fbbd50_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6b6db807c62206ec61_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_efeb0537fc851e30d5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bfb693d12358fcfa77_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d929460c37f2d1ae36_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ccabe216d08ea683ff_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_148a335305d9a8b53b_ix` | `data_space_id`, `reconciliation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: reconciliation_id |
| `p_da568dfd08230c82a4_ix` | `data_space_id`, `statement_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: statement_id |
| `p_128bed13b108d53a20_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-longitudinal_problem_links"></a>

## `clinical.longitudinal_problem_links`

One assessment/problem carried into longitudinal review with explicit provenance

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CLPL`. **Typed context owner:** yes.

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
| `tracking_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `first_recorded_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `last_reviewed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assessment_id` | `uuid` | R | `clinical.clinical_assessments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.longitudinal_problem_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_5d96c8e123ec0d0f98_ck` — primary key: id
- `p_6bd31dbb29d91fd1ba_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e0776f1a050ab99fe7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f0704a9d08eea290ad_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_c5569c069ce75da41a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ee24b77293286b469f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_091064bf5229ddf915_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_95763b14a63bcb7935_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_8b9277b3a2dc19dd86_ck` — check: reference_kind_key = 'clinical.longitudinal_problem_links'
- `p_6b310061b3d1ffadd4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4741dc9743d157088f_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_4df42d310b86730b56_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1dd7705c80f14d05cc_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a6ae928ab74c6d9f33_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c343270567b3c8f3fb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3606598406dbbe3047_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb4d3c84e4777af215_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d2f9c183a21fe30102_ck` — check: tracking_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d5e45080e5e81f2e9_ck` — check: first_recorded_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d4a7b99df419a4906e_ck` — check: last_reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1c97ee86e7f35d9ee3_ck` — check: resolution_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88890537dca7fcabc9_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25a25c33a64b2db5b7_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1db9c88b72dc261ab0_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d91048a9f0818b6ea8_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_580ba397cc2f25b3d1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ea2dc838ea06d320d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d6605cdceb1121f802_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fdec50d7886649a42f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a3305c6eb23d36dc40_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c7d363d2ba2619b0c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d314700fe9f32c02b6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_253d94be13a2f1f0e3_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c10ccde5b485bac51e_fk` | `data_space_id`, `assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_186d8073ecb2c5d7b1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3f005bae27bb688dd8_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dc1118dafd9ea6d4fd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea830fc1517482b089_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a3d9753c03630386b3_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_875c27e7d4a906c529_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3358e1db257feadff1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_66075ef6f3b0a6dc6c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a8cf57dc26e31f0250_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dd7d7264e07fe15064_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fe8167a11e5e9ee600_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5793e66588fe00b399_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_58e95ab256cc68d6a6_ix` | `data_space_id`, `assessment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: assessment_id |
| `p_23758a4f65ddb10ee6_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_dbc319fb7ddefe4a50_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_d7395093c55137d508_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-measurement_series"></a>

## `clinical.measurement_series`

One defined repeated-measurement context, not a compulsory generic chart

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CMS`. **Typed context owner:** yes.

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
| `series_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `method_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `instrument_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `chart_version_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.measurement_series; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |

### Constraints and transactional guards

- `p_5ee4ea7d68abefe644_ck` — primary key: id
- `p_0eb8e87051b028a777_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_343e098bfc115ba34c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b1ff95bca41dea151a_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_a97f0d71b2ec12551f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_126fd253fc903e5bd0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_daea3076ef1d34968b_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_531dd04d29e6a4564a_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_51437c02f01019c6d1_ck` — check: reference_kind_key = 'clinical.measurement_series'
- `p_02d10afe097e501297_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3ed26614d3893bddf5_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_f7357cbff0b5ef256e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cbbef72aba2beb5cff_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a9cc9c0be0ffc61a19_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_84d4f50a6953fd8c25_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_292e3bac4add50927b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e8d24c58284a658ea7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_48e3f14f4816a049a1_ck` — check: series_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01e35dc4ccfe1b504d_ck` — check: unit_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ec300d771d54524ff_ck` — check: method_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc405568e7c9ea7615_ck` — check: instrument_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02202bd79a34b9681c_ck` — check: chart_version_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8264be3958731c384c_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ee2ee6465a75d7d19_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6225733ebe655d2c6_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f0d4c8b9c5f5b4e9c2_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_978c11bff31b62a915_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_95352501526e0df3c8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b579b99490e8e1a4c8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d2023699a010a52c5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0851a61d6b26a24348_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0d1c0c378d80b867b4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_06a72cd478f8d1b38f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_724bf026f55c186271_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9906aabc634f58b471_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54c272c0118157acd2_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f1f444230a869dee6a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c1fc9deb10a883d543_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b822ffe004844d01b2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5b875aac3b7fa34c64_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d6b19ef0cceda96088_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2b3249230aee5a59b8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2176f8627d3d969026_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9253ad3b0b69a65b5f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2694a05ffaa0c2ef7f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_48d6b361095d99ede4_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_170253bf9db0a18e8d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_3c454547ceff681773_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-measurement_series_items"></a>

## `clinical.measurement_series_items`

One existing finding in a repeated series

**Ownership:** business. **Coverage:** C10. **Specification wave:** W2. **Registered public-ID kind:** `CMSI`. **Typed context owner:** yes.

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
| `sequence_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `measured_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `series_id` | `uuid` | R | `clinical.measurement_series`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `finding_id` | `uuid` | R | `clinical.findings`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.measurement_series_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_dc6636a83710e72a4d_ck` — primary key: id
- `p_aab87b32e867b821c7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fdbcb076041829bab1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8c150ede05031f8090_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5993a3d31bb30922fa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ed24a268970431b507_ck` — guard: Subject/target/source/version links match the canonical dictionary. Replacement intent is directional/non-circular; old performance remains attached to old version. Finding value branches/units are exclusive as defined in dictionary; source text may preserve unknown unit.
- `p_1ec89777926e554bc3_ck` — check: reference_kind_key = 'clinical.measurement_series_items'
- `p_91121241de83abf767_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a29040efeba7dcfb66_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7c3116381ae6492ba3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5780165198efb1119c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d41a6a1c42eb4869ca_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c6b0cf530c341044fd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbcfb6f628917fe0a8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aa94cd06ec28df28af_ck` — check: sequence_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_392ce3c95f9b8f3a83_ck` — check: measured_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ea64c2b5cc43caa355_ck` — check: source_timing_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1bcdd4a1f8de1a7a6a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b104fa66dd0c259cfa_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9403d5f22d321df926_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed0275337a4cb25adc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ba5bc4df4ae0e165db_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cdc510c2f0ea9ffba0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c2783b7cbdc49fb6e0_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e4891bba43364fd2a0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3531d1493f792352f4_fk` | `data_space_id`, `series_id` | [clinical.measurement_series](03-clinical.md#clinical-measurement_series) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_219a2f02aa10070eab_fk` | `data_space_id`, `finding_id` | [clinical.findings](03-clinical.md#clinical-findings) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a09842abc0698e3e9_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0320f4cefcfe5f826_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6e0c21a9e4aa3b23fd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2baa31a72d553a8fa6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b36ec7bac95e33b450_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6ff80ab7b794ccfb9c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f18993dad083f287b8_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_942365912523f465e9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f1d5f761629ec749fc_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_06aca647871fd98d85_ix` | `data_space_id`, `series_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: series_id |
| `p_e9cebf6f9d6fa14b0e_ix` | `data_space_id`, `finding_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: finding_id |
| `p_34d776c94808d26a00_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-order_versions"></a>

## `clinical.order_versions`

One issued service/investigation order revision

**Ownership:** business. **Coverage:** C11. **Specification wave:** W2. **Registered public-ID kind:** `COV`. **Typed context owner:** yes.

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
| `order_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_timing` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_order_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amendment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `clinical.order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.order_versions; immutable. |
| `order_kind_version_id` | `uuid` | R | Pinned code family clinical_order_versions_order_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `author_participation_id` | `uuid` | C | `clinical.clinical_participations`; Required for locally authored/issued care; actual author with current clinical scope. Outside source author is retained separately. |
| `source_author_label` | `text` | C | Outside/source-described author when no local contributor is known; not the audit writer. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2d694a8f8fb4535bf1_ck` — primary key: id
- `p_1b4cc9eb2d5c77e2f4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a85dc06f4cfd1319b3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7ce860ef184228f842_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_779ec869266aa383e2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e043cf42770131da94_ck` — guard: CODE: order_kind belongs to clinical_order_versions_order_kind at order_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bdb0ad7e4f46057295_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_24c80f8c3d6044ce73_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_37c2d5cbe6955174e0_ck` — guard: Order/prescription item belongs to its exact version. Local issue has actual authorised issuer/time. Cancelled/revised portions do not erase prior issue or actual fulfilment; supply/admin/result do not follow automatically from issue. Requested quantities require units when known.
- `p_a0119ed20075380d7a_ck` — check: reference_kind_key = 'clinical.order_versions'
- `p_d18827d3b647530a20_ck` — guard: Code order_kind and order_kind_version_id either both null or same published family clinical_order_versions_order_kind; no caller-controlled family.
- `p_e78e0c6224e9f3e528_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_013279d316f2c0e5c4_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_b57f44e12492e94ba6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_de888805fc6e927f3d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b029946992c32c3f51_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_168f344eaa466a4d0a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8cc98c344bbe5779b9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f3b85f2d61816f582_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8715e8b217bb50d2c7_ck` — check: order_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be10510e31a9b032a2_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dcf40d8518016e0b5a_ck` — check: requested_timing is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aee09b0d226338295a_ck` — check: source_order_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_292d429517b1c7d58f_ck` — check: amendment_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8778e570313a9317e3_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2fe1d43672db200378_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17158d9a513c1dbb8e_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_42d0144226c17d5462_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d3d42bb0a63df01de_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f5ab47e25625eb228_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f842759344996283dc_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d799a78455638d626e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_63ddaeafbf9c90d49a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_78c28f2fca895deeff_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0d71abd34a7ca82d2a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0395c392de47ae5b92_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e1efd9aa411309559d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dce55e7922ec3e57fc_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3104a92ab0d2a30587_fk` | `data_space_id`, `previous_version_id` | [clinical.order_versions](03-clinical.md#clinical-order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_96dd7fcb2de8f8c229_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_78138cf0ab160fee65_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_486499314749bc933b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dc0b311a2c5e4eae04_fk` | `data_space_id`, `author_participation_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d939ece35620f99326_fk` | `order_kind_version_id`, `order_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_55af496007f64a7a6d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ada9b5c7b78c0615d4_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_65965df61c31945d72_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_71f145ac78b215ecb2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_02f94d2342f0c1f8ef_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0f70d7a98f9621799e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3e86a38c557ce1e2a7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6e717ff83271a0e11b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_186da88218d1168659_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5a7f78f610454343d2_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_4200ab272816c0b97c_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_a8e270d027e1ca96ae_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_c9ec08bae2bafdbeab_ix` | `data_space_id`, `author_participation_id`, `id` | false | author_participation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_participation_id |
| `p_3c6013702ef1c0d743_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_718093dcf6369d3633_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-order_items"></a>

## `clinical.order_items`

One requested test/service in an exact order

**Ownership:** business. **Coverage:** C11. **Specification wave:** W2. **Registered public-ID kind:** `COI`. **Typed context owner:** yes.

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
| `requested_item_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_receiver_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `item_instruction` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_version_id` | `uuid` | R | `clinical.order_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `plan_item_version_id` | `uuid` | O | `clinical.plan_item_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.order_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_efa82ae67d3dfd0a87_ck` — primary key: id
- `p_e6cd36e3448c9501a4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_aa6673e4544ce6b373_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c7f699fbe4447901d6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0f866f00d1ccc963f4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c4d32cbc78494b24a9_ck` — guard: Order/prescription item belongs to its exact version. Local issue has actual authorised issuer/time. Cancelled/revised portions do not erase prior issue or actual fulfilment; supply/admin/result do not follow automatically from issue. Requested quantities require units when known.
- `p_71696a175a93c438aa_ck` — check: reference_kind_key = 'clinical.order_items'
- `p_c71c098d2f792651f4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bc1b676afb5938f03c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3a7a0005b422f8ab9e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_643773b56f9cf418d5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f1e7f303256be61fdc_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_869f9266573bec6fb6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61d8b548860acf1f49_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc663864ef294b29ef_ck` — check: requested_item_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58dd18652c7d68cbf8_ck` — check: requested_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_5ebd7e7fc924bd960a_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41a1e3cfaf9ab70ec2_ck` — check: intended_receiver_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94e953c7821242c03f_ck` — check: item_instruction is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_420f717272f678feb3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_709e0e984ade2d8d2e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_18e9c6c864bd960c0d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6058072bd83993648e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f87ba7fb76b1e9868a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_546bbff826312874e8_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b0c9df3859f7195894_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bf7bf8d7ab05c4472f_fk` | `data_space_id`, `order_version_id` | [clinical.order_versions](03-clinical.md#clinical-order_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4ec2c6ff5a37bd43b9_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ca6c9d99d505233cc6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0d813632ab5c3f999_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_68a3c3c2c6b61af5b3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_47dd0cd057ef1a78c3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_26bef85f00936c7b22_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e7081b397f014d3be8_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c3c72a60d2565fb964_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_728ebda76f11bb73f7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7546bf60499198347c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_26d3f0d46723da18a8_ix` | `data_space_id`, `order_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: order_version_id |
| `p_c30924256dbdc31448_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | plan_item_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_53046e12a77909915d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-order_item_events"></a>

## `clinical.order_item_events`

One clarification, cancellation, acceptance or fulfilment event

**Ownership:** business. **Coverage:** C11. **Specification wave:** W2. **Registered public-ID kind:** `COIE`. **Typed context owner:** yes.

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
| `affected_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_item_id` | `uuid` | R | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `performed_work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.order_item_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family clinical_order_item_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4d38b8ca18e721e78f_ck` — primary key: id
- `p_b7b716a85cc8b90814_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_404e91f76298dd25da_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d62c9102ba95096a4f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5b3ac0fd3aee878133_ck` — guard: CODE: event_kind belongs to clinical_order_item_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c4a52427a3e357494b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c2adfcf422c60bc3a0_ck` — guard: Order/prescription item belongs to its exact version. Local issue has actual authorised issuer/time. Cancelled/revised portions do not erase prior issue or actual fulfilment; supply/admin/result do not follow automatically from issue. Requested quantities require units when known.
- `p_b6f7d938bd17680910_ck` — check: reference_kind_key = 'clinical.order_item_events'
- `p_411da585f9833ec9d6_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family clinical_order_item_events_event_kind; no caller-controlled family.
- `p_6fbdb732892ccfdc39_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3ffa5b367c2ef821ec_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6b95effc42f4884bdd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e93b5a9c86727f904e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1a386669f0e396a24_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f836c2af034f3f1dd5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f92e4ffb8dfd2a3244_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_23d8dc1c6597172ca5_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e4e2a00adf86fee280_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8b1ee4d9cb00554c47_ck` — check: affected_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_2745e99bfe04a086fa_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78e62f30d8ce0c8728_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_07fce1b532b63c0033_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_219a8fed6838758679_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb3007f9a5709d729b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_431c0747c13ad5e4ae_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c82a0d828f5349d03_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_37b4be12a33c364985_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_72674321f9d35b4c54_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d55009a6de42099230_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_029de9ba7754c4f2a4_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8ba27073174e77b53c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4d420a01fa7b4af000_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ef55b6acc76ca2c392_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_319cb9a053e72cb626_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_31c280078ee02218d8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_00cbff16693b0ccb4c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6fba6070661eef1ad0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dfaad7e6a956dd8207_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9f7d65c523b465d048_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d74d5d1f0af880a367_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f4ce3ae6c84ed87600_ix` | `data_space_id`, `order_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_deb85d83a0fd889c56_ix` | `data_space_id`, `performed_work_id`, `id` | false | performed_work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_086725d752fe0eff47_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-prescription_versions"></a>

## `clinical.prescription_versions`

One issued medicine-instruction version

**Ownership:** business. **Coverage:** C11. **Specification wave:** W2. **Registered public-ID kind:** `CPV1`. **Typed context owner:** yes.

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
| `prescribed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_prescription_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `instruction_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_id` | `uuid` | O | `clinical.prescription_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.prescription_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `author_participation_id` | `uuid` | C | `clinical.clinical_participations`; Required for locally authored/issued care; actual author with current clinical scope. Outside source author is retained separately. |
| `source_author_label` | `text` | C | Outside/source-described author when no local contributor is known; not the audit writer. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7ea3000c8b052d8972_ck` — primary key: id
- `p_d610590f4133bf2eaf_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_843cbace7d59dbb522_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ed59e4b5eb0b27b834_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_45e38f5a41b31a0ef7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3c1303a97b496813e6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6a2f7b0f95a88a7935_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c8c5d7b347e91db2db_ck` — guard: Order/prescription item belongs to its exact version. Local issue has actual authorised issuer/time. Cancelled/revised portions do not erase prior issue or actual fulfilment; supply/admin/result do not follow automatically from issue. Requested quantities require units when known.
- `p_4db2bfdb3febbf5c4f_ck` — check: reference_kind_key = 'clinical.prescription_versions'
- `p_cc0cb3e1712f3411ab_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_90ffeb5417acf5f35c_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_6fa0baf51c201cbca4_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4fb21f26925dd3bea5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_495b344383db8967d1_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d308aaf15c9c646e1b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5d8b84d9eb3f3015f1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_72767c7e94664aeaa0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_534a8879c717380483_ck` — check: prescribed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_16636c7f2ef6aaba72_ck` — check: source_prescription_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8dc9876d3a3b19631c_ck` — check: instruction_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ac3f406f829be3a9a_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fd3f8c73eac56fc60c_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a74efd1e923beb7e9_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c01f4deefcdc25b1f6_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dce5ac48bbc174a82c_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3610be5bddee08faf5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3bcd56f455f1cec5d9_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9235b73cdf5c69cfc1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cf906cfd1c790adbdb_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_abfbd1d28edfed63af_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c17c88b114c4c530a7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3b5eb5d2635f755c67_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e8a349fb21372313d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_694415e0683b4cec32_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fb2f905a300cbeab2_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_00e4bd545cacabeee2_fk` | `data_space_id`, `previous_version_id` | [clinical.prescription_versions](03-clinical.md#clinical-prescription_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_14bbec1582e30f2d0d_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4a0886c411e1c069a1_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_690dffbd3b0b4348b7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f5049c442b57775ed_fk` | `data_space_id`, `author_participation_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed5571070ccef87ff2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_11ea4fe71dddb33710_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fe72f1c6cec51f2eef_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f64d0df45bf6832335_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_50572d92f9b1971c99_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5c3ff931639ac7771d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8e19148e95f8080331_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e3deae19cc607cb991_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_bee5fff3df139abb75_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a836fcae16bf75466c_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_21314d45f95864d4eb_ix` | `data_space_id`, `previous_version_id`, `id` | false | previous_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_version_id |
| `p_27fe3fd476f4a9f1c2_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_82da9d92c978b217be_ix` | `data_space_id`, `author_participation_id`, `id` | false | author_participation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_participation_id |
| `p_8a975e63513cb3757f_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_ab16718eb7e29628fd_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-prescription_items"></a>

## `clinical.prescription_items`

One prescribed line, not actual consumption

**Ownership:** business. **Coverage:** C11. **Specification wave:** W2. **Registered public-ID kind:** `CPI`. **Typed context owner:** yes.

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
| `medicine_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `strength_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `form_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_dose_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `route_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `frequency_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `duration_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prescription_version_id` | `uuid` | R | `clinical.prescription_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `product_id` | `uuid` | O | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.prescription_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ad289e50c751437c2b_ck` — primary key: id
- `p_113cea2b6b5db51b94_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0da0b4dfe0fdb1289d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4f160d6f1cdb63cfb6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b41bbcc538473ae28a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_37ae582737500c15bd_ck` — guard: Order/prescription item belongs to its exact version. Local issue has actual authorised issuer/time. Cancelled/revised portions do not erase prior issue or actual fulfilment; supply/admin/result do not follow automatically from issue. Requested quantities require units when known.
- `p_329174d12cef0ce84e_ck` — check: reference_kind_key = 'clinical.prescription_items'
- `p_9a1a1e209cea91668a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_00c84fa369ebddb0b6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d5a1f6f9c391429bd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_432ed86cbc5b22ba6a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1124fafaaec1d578ac_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11cbeb0bd44ef341ea_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_39e09fd963bec93f79_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cadf484fee50d3fd93_ck` — check: medicine_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c06612f3f6f014c1de_ck` — check: strength_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_366a03b74aa87746b8_ck` — check: form_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_414abb3b3b500097d9_ck` — check: intended_dose_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_278eb55274035b357f_ck` — check: route_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e6b72f4c2202ae9d4_ck` — check: frequency_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1d638c753fa320410_ck` — check: duration_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc4845633483f9de0d_ck` — check: intended_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c552e307be9d7c3e31_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e6579a5d59c0da2b2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_07208495d0f99c9351_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84b055e41486207dd1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9efeff8b6f97c9696_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7c833a1e3d9c9aa0f7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1fd7c9dd98e44a4b6a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_774928ce9e098119a0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f474e20f447219b826_fk` | `data_space_id`, `prescription_version_id` | [clinical.prescription_versions](03-clinical.md#clinical-prescription_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fd1b29826973d2410_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7db444de3bfed625c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa5882266b5428e790_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2850ebb29b67413ceb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e368e8e624fcfd8548_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_557b133986664cc63c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_385ae76113305e0702_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f1da382dba0a68a56a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_02dd9756b4c91f62f0_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a9c61ab6d638a3fdc6_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_72c20de6720f3e2d35_ix` | `data_space_id`, `prescription_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prescription_version_id |
| `p_d065a5bf51e709599f_ix` | `data_space_id`, `product_id`, `id` | false | product_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_d046d5fef2d1147930_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-care_courses"></a>

## `clinical.care_courses`

One purpose-scoped course such as rehabilitation or dialysis

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CCC2`. **Typed context owner:** yes.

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
| `course_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `goal_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `planned_window` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_protocol_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `plan_version_id` | `uuid` | O | `clinical.plan_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.care_courses; immutable. |
| `course_kind_version_id` | `uuid` | R | Pinned code family clinical_care_courses_course_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |

### Constraints and transactional guards

- `p_716b79395fb70f8e60_ck` — primary key: id
- `p_12a18850a2f5fb6cdc_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bc8cfc783e2ae3391f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5c423c98fa26b10e15_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_c1e3adc8756789fb26_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b34255d57957a2c3ea_ck` — guard: CODE: course_kind belongs to clinical_care_courses_course_kind at course_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_47c594639455195f7f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fcaceaaf4f6f99cc6f_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d74a0361bb88da1f7f_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_fe2544204dd21b76be_ck` — check: reference_kind_key = 'clinical.care_courses'
- `p_ef19cdc50ae8c6134a_ck` — guard: Code course_kind and course_kind_version_id either both null or same published family clinical_care_courses_course_kind; no caller-controlled family.
- `p_8a2f0d8583b9b69049_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3a369579162465e36c_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_bab9244604ccd01e4b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b02ea49474cdf4b6a7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c4cb2f38818545d4a5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_664654abf3c20287ab_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_75747fe373a37d580a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3808fe02ce4c8873c1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a96d728bf66a876be_ck` — check: course_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25358dadc70f9f4677_ck` — check: goal_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9067ebf9e40f7e0fc_ck` — check: planned_window is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2bf6d495da93525d11_ck` — check: source_protocol_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_851bf2fe944a07b9d6_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0517f3450ac019590d_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f687871c1aec80bd5b_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_21921a63172f65e5c3_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b3f86b3c53e23495d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d6ef9f7755b7911c97_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_800caa6fd95810db68_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b05229a39860341188_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_67a5366dd842249060_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5819ccb00ba4f553b6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0fd97eb04ced4d25d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82cf1fe95b8f844f3f_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7182e54f77f7ce787_fk` | `data_space_id`, `plan_version_id` | [clinical.plan_versions](03-clinical.md#clinical-plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_46bce47a50f7786852_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_163099982d9538090c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b81346f2a5f566f0b_fk` | `course_kind_version_id`, `course_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c8f69d6b8154a02243_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8f5e4dd78908a330cb_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_451663130b0ac880fc_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_44553136b73059f0bb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_29185055d48c74334f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e5308f32f98eaf52d6_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c77fd8552d736cf40d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d1f9e9a963bac5348e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_382be68a932d974dc9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_bb72e7f2dc93456aee_ix` | `data_space_id`, `plan_version_id`, `id` | false | plan_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_63009c2281b74b1b3f_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_8a3376fbd4dcab6782_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_71285aa8bdcdac3122_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-course_session_links"></a>

## `clinical.course_session_links`

One intended or actual session in a course

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CCSL`. **Typed context owner:** yes.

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
| `session_number` | `bigint` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `planned_duration` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_duration` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `duration_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completion_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `course_id` | `uuid` | R | `clinical.care_courses`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `plan_item_id` | `uuid` | O | `clinical.plan_item_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.course_session_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_f58ebd6818db76d001_ck` — primary key: id
- `p_6853e0aaaec10fa960_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7dd428ad2ac515b3d9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7843e6cbe748d96bcd_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_59314590fb6e3365e6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_80a993e202bd20f884_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_94ac4d9695592fbbaf_ck` — check: reference_kind_key = 'clinical.course_session_links'
- `p_a1279f0859098f7781_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_175a8a706e5fcbd219_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b525787a06d37e5bce_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9f8c66f79936ab0d31_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b473831a4abffa6890_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a95cf612a2252961e9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c80f4a1fd03b1a0dba_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb6b9e7586f36d0880_ck` — check: planned_duration is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_b5f96d946dcd477953_ck` — check: actual_duration is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c2031eaaae7bd6a419_ck` — check: duration_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c9bdafb52a06342b7_ck` — check: completion_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_45787f95efe3efb89d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_508e4d634dce55aaec_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9869da498163e52817_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_05318e95874852303e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cb59e25fe9fdbc1d6c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_282b81032150e4fdd0_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f989389d13ef2830c8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a901600f4dbaa4b48_fk` | `data_space_id`, `course_id` | [clinical.care_courses](03-clinical.md#clinical-care_courses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_608e92d9c1d6912bb9_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f949e59263acaf926_fk` | `data_space_id`, `plan_item_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9b443437cbf1892265_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9e532dd7dc926bc3c6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4fb29dfabc64b43a00_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_90d5e4d550999946db_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6c5b9879472ceed4e8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f8d73a4dee0f07f7f0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b4f5223ed8be42b0cb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cdff7ca4280ef6a8da_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6f72897eb3740e4421_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e07714550609ccc546_ix` | `data_space_id`, `course_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: course_id |
| `p_676350d5b29c380ee0_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_b599fb6c62400ed9c5_ix` | `data_space_id`, `plan_item_id`, `id` | false | plan_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_id |
| `p_ae260fdcf09c649bd0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-anatomical_charts"></a>

## `clinical.anatomical_charts`

One versioned chart with source numbering/dentition/laterality conventions

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CAC`. **Typed context owner:** yes.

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
| `chart_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_convention` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `charted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `previous_chart_id` | `uuid` | O | `clinical.anatomical_charts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.anatomical_charts; immutable. |
| `chart_kind_version_id` | `uuid` | R | Pinned code family clinical_anatomical_charts_chart_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6779cc8e60feb1dd4d_ck` — primary key: id
- `p_cf1a0354f1a475b007_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5dc03bad0ed001205d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6d1d91faecb0e5a222_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_69b6aa086d438cd3fa_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1ce648be717976bcb5_ck` — guard: CODE: chart_kind belongs to clinical_anatomical_charts_chart_kind at chart_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_818ec2074c07e44a00_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e14a68832bf452c52d_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e5fcb76e264b267afa_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_4b94d3381721449e62_ck` — check: reference_kind_key = 'clinical.anatomical_charts'
- `p_d5ce2bd0ebdc911576_ck` — guard: Code chart_kind and chart_kind_version_id either both null or same published family clinical_anatomical_charts_chart_kind; no caller-controlled family.
- `p_96e4e0d7b06df56747_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e154b96eb8695d1f96_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_de39eaf502f878ed75_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bcc899e8a2dc10a944_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ea08e445a826d17f9d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f622f1d9d9c33ccc2a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ba9689ffbf1eac0a79_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56e0e35560bd239366_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62f7084c8839f5555e_ck` — check: chart_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4136a9d71f2bf4900c_ck` — check: source_convention is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_511cde9ab6b26d0673_ck` — check: charted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4ac6ed469fc608f20f_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52fc7415659ba7431d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8805145057b8193f21_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_21cd8ad950bb1a3446_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b039dd27579bb86225_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a21647315d585303cd_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_efda908286841fa4db_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f00e744768c3cd9b46_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_86b616e95648015b3d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d8a052c210f32d22d2_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a79a5c899b78401a7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ce53d2b21a00190c7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c1170fcd95e0df68a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a01aba5aea6b41bad1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7322ea4c6cbafb9c9_fk` | `data_space_id`, `previous_chart_id` | [clinical.anatomical_charts](03-clinical.md#clinical-anatomical_charts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ff0fc97ccf62e5c247_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30f64fc20bcce6cf12_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5cb73dcb4dafa29624_fk` | `chart_kind_version_id`, `chart_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_14d9bf61ed64036761_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1f25719f10431bc3f4_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3165ebe0f0b39a078d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_76092041aeb34e3e77_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_424ccc67670061e0b6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3e8cc59b5737c67fd1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_94b61cdbb8fff16f47_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ad52b8a4d01ffaeba5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9de11652c4f3697455_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9ea2f19969e908f430_ix` | `data_space_id`, `previous_chart_id`, `id` | false | previous_chart_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_chart_id |
| `p_fa0f318c95247dd60c_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_75ef052e547cbf2f93_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_0bb708c0cb1bdef40b_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-chart_target_links"></a>

## `clinical.chart_target_links`

One chart target and its independently sourced condition

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CCTL`. **Typed context owner:** yes.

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
| `source_target_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `finding_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `chart_id` | `uuid` | R | `clinical.anatomical_charts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `target_id` | `uuid` | R | `clinical.anatomical_targets`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `finding_id` | `uuid` | O | `clinical.findings`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.chart_target_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_8509021043479a9181_ck` — primary key: id
- `p_1a6cedccca042a8093_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e9c73fd7d7009aa946_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4e8140e5bba4ea0dea_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_175c4fd885fed35481_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9e132d20bc6b0590b5_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_86c9203e46cbb9037f_ck` — check: reference_kind_key = 'clinical.chart_target_links'
- `p_11646a4491f0fb722e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e387717910274c27c9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5524b3213488683b93_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dae00984adf014a9a5_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97a8968b3c1c662a69_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7193008b0e2c3b58c2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6745ca815e15a7c28b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81574c6fda3c10c3cf_ck` — check: source_target_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb002d9d82860c3edb_ck` — check: finding_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b07bbe04affa9674b1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d2e1f33bb28b2c32bf_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c35c3153cbc364b8b8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_31ed475aef684693ef_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c9c1fb007b2c41900_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4ed3480868e36b42b9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eec5b17ad68252ad74_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3137aa5513259165b4_fk` | `data_space_id`, `chart_id` | [clinical.anatomical_charts](03-clinical.md#clinical-anatomical_charts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cf905ca2130562bf73_fk` | `data_space_id`, `target_id` | [clinical.anatomical_targets](03-clinical.md#clinical-anatomical_targets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a792d966e90f12b27e_fk` | `data_space_id`, `finding_id` | [clinical.findings](03-clinical.md#clinical-findings) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cda9ee3e3a3d3132be_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a637979dccdb9f4c70_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bd2c83049cd90a3700_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2f2a97733b791a85bc_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6840b11dd8980b93ca_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_60437e87ef3098b033_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2091fd0ff67a50589e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_37c5f56b6451467c36_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0d49d117c9f7b2853a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_15c502bccabbb976da_ix` | `data_space_id`, `target_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: target_id |
| `p_ae27ef6a93e2b218ee_ix` | `data_space_id`, `finding_id`, `id` | false | finding_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: finding_id |
| `p_71d84d04b31554e479_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_f73ba16e2e4c8177ec_ix` | `data_space_id`, `chart_id`, `target_id` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-patient_context_links"></a>

## `clinical.patient_context_links`

One explicitly asserted family/pregnancy/donor/recipient care relationship, not inferred identity

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CPCL`. **Typed context owner:** yes.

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
| `relationship_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `asserted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `related_patient_record_id` | `uuid` | O | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.patient_context_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_related_subject_context` | `text` | C | Required if related local patient absent; no fabricated donor/partner/newborn identity. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_025759e5df4fe69400_ck` — primary key: id
- `p_5c465df6adc05a685d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a8336b3087afb307a0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_387057f7591625db32_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_c075c1c504e078b846_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e4b153457359953565_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2f222226dd0937abfd_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_82e2eb8a5ec9230a82_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_03b4441062b26d66de_ck` — guard: Distinct known local patients when both supplied; an external related subject can instead have evidence/source context. Relationship purpose and clinical disclosure authority remain independent.
- `p_8b88a9704deaf381c1_ck` — check: reference_kind_key = 'clinical.patient_context_links'
- `p_63285f38018ddaa269_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_588a777b4ced240822_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_c973247669a3537f2e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_159c3e7091a8f630fa_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_baaeda077f5889b80e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fcf7d4916c7751c585_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dcb7d60038b6bdbabc_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d2cd10c365bc16e950_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_83548363dfef86266b_ck` — check: relationship_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0dac02571ec13e6de6_ck` — check: asserted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_72cf73e7dfe6a64bfd_ck` — check: accepted_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06dd1a434859e6321d_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_318c3152da5de8cdc4_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c1c44a6d301d985a16_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fd46e9e5c5e74538f5_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fdceb116d3d0a901a3_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ba67c5acf8a02a2b2_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0fea478788e754fc1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81d92cbbad6ed066a4_ck` — check: source_related_subject_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d159dd2bdba74304f9_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_276854c8b876661ca1_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8f807030c2f4dc913e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dd58774de0936620d5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_28d440cd9ecada6738_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7f3223dabd8ca829d7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a25348073430fcb9fc_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_20cace61375fdf0c34_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a227bde96e3a051cdd_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7b084e8071d7aa702_fk` | `data_space_id`, `related_patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f8b6d04ebf2d621cd_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8617176c726a6b8323_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a8e9e1cb3ed8bcdaf0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d98e53a3672a856ef7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d9c489c22e926c0bf9_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5e9a9e7eac12be7016_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c17d1e56f3a486adab_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7676d3dee74a9c294e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_18917ddb45868be1bb_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c5db24ff42e16ddb7b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8832cb4184fd5d0b3d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f350e3b594dc21a808_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ea06cd3e3b6c14acb2_ix` | `data_space_id`, `related_patient_record_id`, `id` | false | related_patient_record_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: related_patient_record_id |
| `p_8205a66d3f6a867a4b_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e828a85c3a5b8ee3f6_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_ed8d487bde2aa5a187_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_bee09047366b3de4b1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-protocol_version_references"></a>

## `clinical.protocol_version_references`

One source-described treatment/chart protocol version, not executable treatment advice

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CPVR`. **Typed context owner:** yes.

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
| `protocol_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `publisher` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `version_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_locator` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.protocol_version_references; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f39a965b0b0428c7ea_ck` — primary key: id
- `p_fe91ef71ae66dc00d3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_57dc13c842bef7bd16_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a962544050c78fbe0b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_35e9e1cf4665d52c5d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6060f0246230faea96_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_0e6d5dcf97ad7693ff_ck` — check: reference_kind_key = 'clinical.protocol_version_references'
- `p_295006ce45338783eb_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d40339da5545310a59_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_667ba154b12832a565_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c3255b86999869002e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_42fb7c293c723c38a0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_55515033c997f6354f_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0b6bca87cacadc8187_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e85de6ac4d697d60d7_ck` — check: protocol_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6219f0bc756caea7b2_ck` — check: publisher is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b3fa9fd2e50bb9a09_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57433c353682a394f0_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dd403a9d94ec5a7c0e_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4fe23d62e895787f1f_ck` — check: source_locator is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_165353a5e04775c83a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bace5f2b69fb9a9c1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1fba87ab84263378c_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_88b9a7d7b3e2bb9437_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46a020fa123b5d3b04_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7d3c8508d2a7fe9bfc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5b6bacaf321fef393_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5e3bd1dedad7169786_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_03168a88131a36a787_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_36ba4f2fa011c77ead_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab8ab1fe781159c467_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f201a70b97a663f9ad_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c35834c27e3dcea74e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3195dfb551d9353c6b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5c27aa3c0096a4082d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_06de12262bddeb6434_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f701ea8ff35abfb7fe_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_242efbdfab6f31c906_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b74012b949e96364ce_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_547de82abf587993a1_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_aee8664fa561b4bea0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-reproductive_cycles"></a>

## `clinical.reproductive_cycles`

One source-scoped fertility/reproductive treatment cycle, not an inferred pregnancy

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CRC`. **Typed context owner:** yes.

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
| `source_cycle_reference` | `text` | O | Original issuer-local cycle identifier. |
| `cycle_kind_code` | `text` | R | Versioned source/purpose classification. |
| `started_on` | `date` | C | Known civil date only. |
| `ended_on` | `date` | O | Actual known end. |
| `source_protocol_context` | `text` | O | Protocol reference, not executable clinical advice. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `course_id` | `uuid` | O | `clinical.care_courses`; Concrete same-business relationship; source uncertainty retained when optional. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.reproductive_cycles; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `cycle_kind_code_version_id` | `uuid` | R | Pinned code family clinical_reproductive_cycles_cycle_kind_code; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_00f98b1b148c22e0d8_ck` — primary key: id
- `p_0f0947ecd2a836a8f2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_016a1720aec10ee1b5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_def2d676e9ae5b8e4d_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_1b3f1be9bcdd73db9c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f99e64e54fe09b9f12_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ca6926de1be559dbc5_ck` — guard: CODE: cycle_kind_code belongs to clinical_reproductive_cycles_cycle_kind_code at cycle_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_de388d4b5c96060893_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1076df0d2d6f5518b2_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_9e278b6c0aec929cc2_ck` — check: reference_kind_key = 'clinical.reproductive_cycles'
- `p_6ee3ac3ecf9e5cd46b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_568799805ce2b860ba_ck` — guard: Code cycle_kind_code and cycle_kind_code_version_id either both null or same published family clinical_reproductive_cycles_cycle_kind_code; no caller-controlled family.
- `p_911b95706c8edb8c42_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_1a5fb75bf69aa47dd5_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc0b00d865bed6606f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b7b9eda72e595bcb6f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4acf75def32a1f880a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4463ca728308fe333d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c4bbb6a0431e583ab3_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4efae1c5b5b51ef21e_ck` — check: source_cycle_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4db7f93b1ee36c3132_ck` — check: cycle_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad7f166f978fbdeb4b_ck` — check: started_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1677782ceeaca5cdab_ck` — check: ended_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_da16160e9814ef8788_ck` — check: source_protocol_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2609f296408145b9e0_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a7381c6fa116f3ade_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7266658844ddde60ea_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bd4fda93e4f46f975f_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a18ba786a8e410fcdd_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40ab2615cc97d8e192_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_572a95c882b375c333_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a972e0f3092fd9f16a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bac42e0dad705aea1b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0c966a06ef67d8695_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fbeb7263bdaeed83af_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1e5dc591345a206cf2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_078049b96c87058973_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_35f64faaffec86b452_fk` | `data_space_id`, `course_id` | [clinical.care_courses](03-clinical.md#clinical-care_courses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_994ac1dace1a5b9614_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ef6bddea058d460e0e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ca92aa4a52eff94a3d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3ac93dc1c9cbf5b60f_fk` | `cycle_kind_code_version_id`, `cycle_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b1987bef354c637f3e_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_311f9426d090afa37a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_224973fe1f79daad1b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_29f7a36fddf05d128a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4c08a7739e1af42474_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b57ac00ee28fd3ab80_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9eb5d98da719ff273c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2d37816b2dea6585bb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_183ed1a411afcd802b_ix` | `data_space_id`, `course_id`, `id` | false | course_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: course_id |
| `p_31cd7c051c96d91550_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_9aeb5e2d66804f8a34_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_11cd98e2b121b806d9_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-reproductive_material_events"></a>

## `clinical.reproductive_material_events`

One documented gamete/embryo stage, movement, use or disposition event

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CRME`. **Typed context owner:** yes.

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
| `material_event_code` | `text` | R | Source-scoped event meaning. |
| `occurred_at` | `timestamptz(6)` | C | Exact known time only. |
| `stage_description` | `text` | O | Original stage/grade wording, not interpreted. |
| `quantity` | `numeric(24,8)` | C | Known quantity with unit. |
| `unit_text` | `text` | C | Required with quantity. |
| `cycle_id` | `uuid` | C | `clinical.reproductive_cycles`; Concrete same-business relationship; source uncertainty retained when optional. |
| `specimen_id` | `uuid` | R | `diagnostics.specimens`; Concrete same-business relationship; source uncertainty retained when optional. |
| `decision_id` | `uuid` | O | `clinical.scoped_care_decisions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.reproductive_material_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `material_event_code_version_id` | `uuid` | R | Pinned code family clinical_reproductive_material_events_material_event_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3876c2f114d006f2d1_ck` — primary key: id
- `p_be4399ae4281738d88_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cd00faf067657969f3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9a1d2a67b3a0844dc3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d76a715fcc60c170d2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_60addfbfaaa9961fb4_ck` — guard: CODE: material_event_code belongs to clinical_reproductive_material_events_material_event_code at material_event_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_35bcbe029c4b6be2e3_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_167f70fa23a2d5d315_ck` — check: reference_kind_key = 'clinical.reproductive_material_events'
- `p_2e847bacbbfec45508_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_6f8b02365876b6cab3_ck` — guard: Code material_event_code and material_event_code_version_id either both null or same published family clinical_reproductive_material_events_material_event_code; no caller-controlled family.
- `p_edf453d3d5fcc4e7a8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_97779769b539beeea1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_355c427e50a2b4a973_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d04396c8696be7f87_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17ac0cfe108a6a2cf5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b494776ac6ae39f35_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc42736309070c351e_ck` — check: material_event_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a87f696f1bc97fd400_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_616782c03b39c030ee_ck` — check: stage_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e902cdd59a7d5321a_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_7c8a9e47c9d4333526_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ddd95c1233216075bf_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_369c4ba8289adaf025_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6df9f733dceb1c6039_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6373e33db3b7f8d6ec_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a9cd8767af24fa4a0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_98cd3a8871ad9deadb_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_825be7a93dd776e99e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e0daf7d87c97a71756_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb56aadcce88aa2dcb_fk` | `data_space_id`, `cycle_id` | [clinical.reproductive_cycles](03-clinical.md#clinical-reproductive_cycles) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_92669f4542033ab2f5_fk` | `data_space_id`, `specimen_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_be8f1c6af9f0512171_fk` | `data_space_id`, `decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dfee232c75d1f3e6ef_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a86d161e89db759db_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d593257bdc1bef15c5_fk` | `material_event_code_version_id`, `material_event_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f0c720797e30c66372_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_187bf81f78767d7861_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e2bf11bbbf8b23e2d1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_dcff08257e62c21280_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_44a53b1afbd02ff03f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1d27917fca4e1285e5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_386f06801f71c1781a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7a527c377bb909b076_ix` | `data_space_id`, `cycle_id`, `id` | false | cycle_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: cycle_id |
| `p_0b81ed2e2db063cd35_ix` | `data_space_id`, `specimen_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: specimen_id |
| `p_83d9b27ad028709269_ix` | `data_space_id`, `decision_id`, `id` | false | decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: decision_id |
| `p_2bdcba092ccc043fea_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-oncology_stage_statements"></a>

## `clinical.oncology_stage_statements`

One source-attributed staging/classification statement with release and method context

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `COSS`. **Typed context owner:** yes.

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
| `statement_text` | `text` | R | Original recorded classification; no inferred diagnosis. |
| `system_reference` | `text` | O | Sourced system/version. |
| `assessed_on` | `date` | C | Actual supplied date. |
| `certainty_context` | `text` | O | Source uncertainty. |
| `assessment_id` | `uuid` | C | `clinical.clinical_assessments`; Concrete same-business relationship; source uncertainty retained when optional. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.oncology_stage_statements; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3e6d50c9ed52e9ae3f_ck` — primary key: id
- `p_d0efed28ec939283e4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d524119e17ecb70bb3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_af3e9059adee3bfe8a_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_38cf9c2626dc090e7b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b78b2e7b15eedd401e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_72a0da32dcf5192ba5_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ff7e8268042407e75c_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_556f6288944fd36be4_ck` — check: reference_kind_key = 'clinical.oncology_stage_statements'
- `p_9fadf3a59462818385_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_133e914b8cd0e2b8e7_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_97499472610eeffccd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_88ad6ec6ad8a8ae194_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c0a178e0f2de6aa5cc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_80cfade59acbb0738c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d5428fd9ede43d3dd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a325872200566dc15b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a29e7b30378796c40_ck` — check: statement_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d6d1e117bee46c6dc_ck` — check: system_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d916291997203a55c_ck` — check: assessed_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e5dd6f21fab062724_ck` — check: certainty_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbc58fa2abc90a7aef_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd16c4de798c5c3b70_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_716e2085ae65c66d3a_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ffe0c0208080a8434b_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c3525e1a99bc08a192_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b2bd1c06abdb305f7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_35e6739d9360441db7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af2d08d94f15693ffe_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e3e219ff4fbbee0c45_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b22394bcbc3f866ac4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6639f6f6a510baa02b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a0adbc99a67dfbb3a6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_931ba19ff11b63bfc7_fk` | `data_space_id`, `assessment_id` | [clinical.clinical_assessments](03-clinical.md#clinical-clinical_assessments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d4d4de7f657de91afb_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0571f6ae897f203d49_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c0df3639089d62d68_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9acb1b23ca474bc0ba_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10f7d143a40eaf4aa4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_bbbc4f2e929cb76b80_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_016ce31c0cd08aa3e3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4bb8f8e61255c39ad2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7974a7a4a07515c910_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8700077aed214425f7_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c2ef6d2abb32fd8305_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_499e3053dcb8cc4080_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f2be89caf919ff2013_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_30212233b852402e7b_ix` | `data_space_id`, `assessment_id`, `id` | false | assessment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: assessment_id |
| `p_a1b3006daeb7f4fa75_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_dd405df6165134ae9d_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_b48539e9eab0ff9008_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_64fd575aec2ad17296_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-radiotherapy_plan_versions"></a>

## `clinical.radiotherapy_plan_versions`

One exact source-defined radiotherapy planning revision

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CRPV`. **Typed context owner:** yes.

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
| `source_plan_reference` | `text` | O | Issuer scoped source plan. |
| `version_label` | `text` | R | Locally identified exact version. |
| `source_technique_text` | `text` | O | Technique as recorded. |
| `planned_fraction_context` | `text` | O | Original prescription context; no selected clinical values. |
| `course_id` | `uuid` | R | `clinical.care_courses`; Concrete same-business relationship; source uncertainty retained when optional. |
| `previous_plan_id` | `uuid` | O | `clinical.radiotherapy_plan_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.radiotherapy_plan_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_70c6de70480bbab325_ck` — primary key: id
- `p_293930b2828f689e1f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7ba546541209617f26_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_07c434b9fcc65314f5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0ae35b8156ab8b8ed0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2a114e4399baeb8167_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_78b60801ea39ab3954_ck` — check: reference_kind_key = 'clinical.radiotherapy_plan_versions'
- `p_95564218a53e1a175d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f9b6a8c0d98fc9ae91_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_350326c21bf439ceb9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5fedd4adfc92e57fc4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a7833c6d923b757ac_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52e74cf2e13d089143_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc6facc8d934812d5a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d1997b9f5f44ddb7e_ck` — check: source_plan_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ddff4448b4ef0c269_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7f680beabacdfc14a3_ck` — check: source_technique_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_818dc974f98b484417_ck` — check: planned_fraction_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a43951bbe22a877273_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ae7e81d1d9d56841c8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_367b94286201df89c0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e8319f96c4503b848_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7034aa94558183e254_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_53a482d6c728117990_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_de780ff0d7f0b7e314_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6c1ba3f2412b3f1ff3_fk` | `data_space_id`, `course_id` | [clinical.care_courses](03-clinical.md#clinical-care_courses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eab9e833a5fe44835b_fk` | `data_space_id`, `previous_plan_id` | [clinical.radiotherapy_plan_versions](03-clinical.md#clinical-radiotherapy_plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c5c965de3b71b5362_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_164af6314529d48c90_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b32cdae6e20988fd05_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_896e287d3e94045a8e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_836e6fafd672d7d61d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7bbca5467c8004ec20_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_70b7df8be7ca2edacc_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2ee7dae63d23cf0612_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7577b1dc59ae913d9d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_17ce7bdebea5a1a5c0_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_39ee713642220b1342_ix` | `data_space_id`, `course_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: course_id |
| `p_f5018c5ad3d7177819_ix` | `data_space_id`, `previous_plan_id`, `id` | false | previous_plan_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_plan_id |
| `p_b33c4c9de5b3b2767c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_95a194632bed7d8e2e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-radiotherapy_delivery_events"></a>

## `clinical.radiotherapy_delivery_events`

One actually reported delivered/withheld fraction event, not a planned fraction

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CRDE`. **Typed context owner:** yes.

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
| `source_fraction_reference` | `text` | O | Original scoped fraction identifier. |
| `occurred_at` | `timestamptz(6)` | C | Actual known time. |
| `delivery_kind_code` | `text` | R | Delivered/withheld/corrected source meaning. |
| `reported_quantity` | `numeric(30,10)` | C | Source quantity, not a recommended dose. |
| `source_unit` | `text` | C | Required with reported quantity. |
| `exception_context` | `text` | O | Original exception. |
| `plan_version_id` | `uuid` | R | `clinical.radiotherapy_plan_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `work_id` | `uuid` | O | `clinical.performed_works`; Concrete same-business relationship; source uncertainty retained when optional. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.radiotherapy_delivery_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `delivery_kind_code_version_id` | `uuid` | R | Pinned code family clinical_radiotherapy_delivery_events_delivery_kind_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9faaeb38a8237abe19_ck` — primary key: id
- `p_a26bc1b60cb81d7a8f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d5bfa75336cfbe7705_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f1c31634cdb9685eb5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e0e8bc0261b203cfd1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1e2c26e48bc260f2c0_ck` — guard: CODE: delivery_kind_code belongs to clinical_radiotherapy_delivery_events_delivery_kind_code at delivery_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4a88e8bf39355c1da4_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_c18e8cf81f99f6f415_ck` — check: reference_kind_key = 'clinical.radiotherapy_delivery_events'
- `p_2cbe4aa9a305fab0f6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_20e73c98ea16858450_ck` — guard: Code delivery_kind_code and delivery_kind_code_version_id either both null or same published family clinical_radiotherapy_delivery_events_delivery_kind_code; no caller-controlled family.
- `p_28df2acac64080b8f9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9ef10b79fea35b76be_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c227e9588ed84b3b80_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0305866551668c2b4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f61a26857989afc463_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac325da259e17e98a5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3351110a2342bb771c_ck` — check: source_fraction_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8237342e27cc84762_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1f3cf91891dfb515ee_ck` — check: delivery_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a4c9f0eb7f93287d9f_ck` — check: reported_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_3f367288a6c57f1dd3_ck` — check: source_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43bfa715b1f8288552_ck` — check: exception_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1f37637f48803d2b5c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_49f6edb27b98d7f8f1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d6455af3319dc908c4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea4e23aeb69e84818a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c358f289a3ff485d20_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_677bff7dd5b07ab87b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b48bd874c91aabc4dc_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_64d8539e5935e7ae4f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_86471a8d358c735fd5_fk` | `data_space_id`, `plan_version_id` | [clinical.radiotherapy_plan_versions](03-clinical.md#clinical-radiotherapy_plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa738607fc8e0c8b24_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d750bb2d2797f301dd_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a504205f91fd947d6a_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7e3bf4663d5f69567e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7111c53343a249224a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8e2a30776599cb3a6e_fk` | `delivery_kind_code_version_id`, `delivery_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fe66770d474d9c6f9e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_217f5a6ea2c5ed3b02_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_99e7b8351106b0b80b_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_82f257d6fa3260b384_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c6f4fc1058c0d78f54_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3d26104d7935945083_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1ea67e2446163d8186_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e7ed4810d1625ffe72_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_4b7fa0ed69c39121ec_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_f945126245245aeda4_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_943c40744e0150d00a_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_3eed9ba4bd0a1d6600_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-dialysis_session_contexts"></a>

## `clinical.dialysis_session_contexts`

Source-defined dialysis session parameters and completion, linked to actual care

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CDSC`. **Typed context owner:** yes.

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
| `source_session_reference` | `text` | O | Issuer-local reference. |
| `actual_duration` | `numeric(24,8)` | C | Actual duration only. |
| `duration_unit` | `text` | C | Required with duration. |
| `access_context` | `text` | O | Source access description. |
| `completion_context` | `text` | R | Recorded completion/interruption meaning. |
| `course_id` | `uuid` | C | `clinical.care_courses`; Concrete same-business relationship; source uncertainty retained when optional. |
| `work_id` | `uuid` | C | `clinical.performed_works`; Concrete same-business relationship; source uncertainty retained when optional. |
| `device_use_id` | `uuid` | O | `supply.device_uses`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.dialysis_session_contexts; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_c41228d4b76ae49f6c_ck` — primary key: id
- `p_058006bfcbfe13ede2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9e43260b16ad367e48_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b1bb0c8a0c8637ab2a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c86f7aaf48c36d5b3d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7700d8991cacf9998a_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_82bc8726466fee422c_ck` — check: reference_kind_key = 'clinical.dialysis_session_contexts'
- `p_231aac53fec16fe534_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f27f38fc4a1ae2f9a3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d5760a42184757c798_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0d9ba197306b4a7104_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8daba4f540fd2956cc_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_64005e2eb2dec0d9cd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f876195df5eef7708_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1120973ff7e9928ce1_ck` — check: source_session_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_22b9a159a6afc2fa08_ck` — check: actual_duration is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_69ac62566d17c5ffb4_ck` — check: duration_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eaec0d12e43872a1ac_ck` — check: access_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1da3ed12c2308c317f_ck` — check: completion_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb9abaa9b0cef6634d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5d535c08166f7958c8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_924726979f67b6a51a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a2bf4183755fdfc263_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_933271f9a42379097c_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7d21cae0f0a9cb2a7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a9368ef57063305fa7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df6d32d8e7a1d50c87_fk` | `data_space_id`, `course_id` | [clinical.care_courses](03-clinical.md#clinical-care_courses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4702cf2feeb13fd20b_fk` | `data_space_id`, `work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1aedcef2000dd69145_fk` | `data_space_id`, `device_use_id` | [supply.device_uses](05-diagnostics.md#supply-device_uses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3f776c6d9c6d0597ef_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c7752eaa2300a6b9cb_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9aef243faf805eb065_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_36d837c1a386fbf7fe_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9c42cbc444fd07a7a8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0e4e15cb4bb86a8ab2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d6b448b34591734afd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0f890f319bfa3b002c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e89e74ce9cae3e4579_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e32bca3afeeee09164_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0fd54313e5ef4196a1_ix` | `data_space_id`, `course_id`, `id` | false | course_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: course_id |
| `p_a57352d3608e778d3f_ix` | `data_space_id`, `work_id`, `id` | false | work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_id |
| `p_55d528c8c1ab9a3f92_ix` | `data_space_id`, `device_use_id`, `id` | false | device_use_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_use_id |
| `p_92ee17ab2462b68b96_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_b11cdb155a81e68db0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-transplant_pathway_events"></a>

## `clinical.transplant_pathway_events`

One source-attributed listing/allocation/matching/actual-care event; no inferred genetic identity

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CTPE`. **Typed context owner:** yes.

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
| `event_kind_code` | `text` | R | Source-scoped event. |
| `occurred_at` | `timestamptz(6)` | C | Actual known time. |
| `source_listing_reference` | `text` | O | Issuer scope preserved. |
| `recorded_decision_context` | `text` | R | Exact source decision/uncertainty. |
| `patient_context_link_id` | `uuid` | R | `clinical.patient_context_links`; Concrete same-business relationship; source uncertainty retained when optional. |
| `material_id` | `uuid` | O | `diagnostics.specimens`; Concrete same-business relationship; source uncertainty retained when optional. |
| `decision_id` | `uuid` | O | `clinical.scoped_care_decisions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.transplant_pathway_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_kind_code_version_id` | `uuid` | R | Pinned code family clinical_transplant_pathway_events_event_kind_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3251de089cdcc66f6e_ck` — primary key: id
- `p_afed403f332d2e854d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_81b96cd67c3070d13b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cd466aac6917daa3a3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3e7c7c61b477357023_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7accb0a222dc43dc28_ck` — guard: CODE: event_kind_code belongs to clinical_transplant_pathway_events_event_kind_code at event_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2d6df6385255e0caa4_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_ddfb5cc3bc8b96ae95_ck` — check: reference_kind_key = 'clinical.transplant_pathway_events'
- `p_64a9656221f397f98d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c26063230301b7c9f5_ck` — guard: Code event_kind_code and event_kind_code_version_id either both null or same published family clinical_transplant_pathway_events_event_kind_code; no caller-controlled family.
- `p_6b8461f89ce5ca094e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0a23a39dea75f88252_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6bd297de11390209bb_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e3cbbf802307d254f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f6ff741655d1b4f13a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a5b537a4202d293ad_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94629ff6e2e3637715_ck` — check: event_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67398ed002db082680_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3b9e8d1ba243387ccc_ck` — check: source_listing_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f7a7e0a516c0267edd_ck` — check: recorded_decision_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8583d86feb25709435_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f6b7bb968b83e1d85d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d651ac63eac15c1b2c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9ae4fbb3a04d78b4d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a69ae30156fd4fb6d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c92368a1b0402297a9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1b43ba93dec81fe413_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_22b8395d70ab1ca1ed_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f381644ac4f597b904_fk` | `data_space_id`, `patient_context_link_id` | [clinical.patient_context_links](03-clinical.md#clinical-patient_context_links) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6096f9c0a9ced056c6_fk` | `data_space_id`, `material_id` | [diagnostics.specimens](05-diagnostics.md#diagnostics-specimens) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1b2d8b7125927ce6a1_fk` | `data_space_id`, `decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7bd4a369398b799ecd_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9302b7169b8303bc53_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3933a24779261deca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_58172546a44e5dadfb_fk` | `event_kind_code_version_id`, `event_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3db1dd0e2c94a03d7a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_45918dbcf2954d8d86_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ed01144b34cbaaa994_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c45f4c3f21996e71fd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ef9e5d5e1640ff1a89_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3f4c282ac7161ed486_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_32d5adc84a701005fd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_32bc115598a8ef21d7_ix` | `data_space_id`, `patient_context_link_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: patient_context_link_id |
| `p_a8e1e450fddfd31e27_ix` | `data_space_id`, `material_id`, `id` | false | material_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: material_id |
| `p_fabb884fa4700b0ebf_ix` | `data_space_id`, `decision_id`, `id` | false | decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: decision_id |
| `p_69b85678a14075e8c5_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_ee08434bfc1a9cd1df_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-programme_enrolments"></a>

## `clinical.programme_enrolments`

One source programme/screening enrolment scope, not universal reporting consent

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CPE`. **Typed context owner:** yes.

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
| `programme_reference` | `text` | R | Source programme/version identifier. |
| `enrolled_on` | `date` | C | Known source date. |
| `ended_on` | `date` | O | Known end. |
| `programme_scope` | `text` | R | Recorded eligibility/service purpose. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.programme_enrolments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_947e867a4fdd586bff_ck` — primary key: id
- `p_01033dffb3ea855085_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_40dae3daa5340ed95a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_dbd8638a9ce19d64e1_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_3b3860d8607f604211_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7d0243dbd7554322d5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9993c25385b06e6166_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9df9f9a1d679d5aef2_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_6f742d3d82c141759c_ck` — check: reference_kind_key = 'clinical.programme_enrolments'
- `p_1019b22d503279736f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_23f2649ba8192f7174_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_a6a9624985b3bb1eeb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4c5ea79d4fec1b7e49_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_13370e4423e5e36661_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbc1f13b076eff264a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3f4728c7af57b2affe_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c86db99296430207cf_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e423245a9af74f7d7_ck` — check: programme_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c3d0b6f6c4244cb158_ck` — check: enrolled_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6f33822b5758824ae5_ck` — check: ended_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9fed88e2bce075784e_ck` — check: programme_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b3231a6e4d6cead3a_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_baeefebd8719538f35_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b7345fd7b020d33e7_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60a3a2c875a41beb98_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_23e53dc4618b983bf1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8c50877794ee856ca_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_74dca96421f60dd839_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d2fc8a9d8fde7b7eed_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5bb7dbcb81207bac52_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0075710f718d8bd6d9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c75335d6dfae82a17c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_41fc0caaf8a45f7315_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_201c3e982365b099b3_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f0f5e898c66d00e43_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8331068a67590bfccc_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cc8b8c5c2f81d85db6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de9de9b52a417b298b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ba1078792db3c4296c_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d38515235d14657b8f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8597c53faf787e4bf5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_b914b0fc0ca9441b7f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ed6bc54de9f4f24f1e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_46f77be181c5ed8dc3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1d418d4b0b08ee9e36_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_67a2a68b071b62eb81_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_38a75cb3327371d25c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_d47c8229d857f25873_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_f2bc0df012b2ced6e2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_513684c31339be84d4_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-exposure_assertions"></a>

## `clinical.exposure_assertions`

One source-described contact/exposure assertion; not proven transmission

**Ownership:** business. **Coverage:** C12. **Specification wave:** W3. **Registered public-ID kind:** `CEA`. **Typed context owner:** yes.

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
| `assertion_text` | `text` | R | Reported relationship/exposure without diagnostic inference. |
| `exposure_from_on` | `date` | C | Source date. |
| `exposure_until_on` | `date` | O | Source end. |
| `source_uncertainty` | `text` | O | Known limitation. |
| `programme_enrolment_id` | `uuid` | O | `clinical.programme_enrolments`; Concrete same-business relationship; source uncertainty retained when optional. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `related_patient_record_id` | `uuid` | O | `patient.patient_records`; Concrete same-business relationship; source uncertainty retained when optional. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Concrete same-business relationship; source uncertainty retained when optional. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.exposure_assertions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c946e162c9ce881d03_ck` — primary key: id
- `p_183092b4f13e41714e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d0c73ade3ada521fd9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_193b3c10a11bc0d8e0_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_f6940310da75ee4e42_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_fba6b5d170da89bc3e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c61955f0bdbb295335_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c6c0b4489d6f39e62c_ck` — guard: Course/session/chart/source numbering and anatomy/laterality scopes are explicit, optional by specialty. Patient context links do not infer family authority/genetics. Planned versus actual session/delivery/stage remains separate; source protocol is not executable recommendation.
- `p_a9bd86c57aea0ca9fe_ck` — check: reference_kind_key = 'clinical.exposure_assertions'
- `p_53ed9158c1666c2c0c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_aa3d958fef097bdb38_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_899378e0a5353b85d8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_102049a879279826fd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad073e8904f9e2e268_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a5a74b27baf33914e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a758d727704b0cff2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_49f6d3a8f51bb8f20e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c43ce5ab2e175b90aa_ck` — check: assertion_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab30d9796d167fe15b_ck` — check: exposure_from_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b3065531e82a33071_ck` — check: exposure_until_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e6bcf53b4dc501c135_ck` — check: source_uncertainty is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d652a41782d9e6b466_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02592b4c9c1dfe2ad7_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_130aee4124b6f4ee5a_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f77414b174562c37f_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c21ef44e3526b5577_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3481ba9cd68295af3a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_68a2fb4a01d8d8a4b4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a374b0bf005949ff8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c39778e1ff4d084c76_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad47f4082f466e3626_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35a5fb0edeab52a7b5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_89645d4e02fa520355_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8acc886e44cdeb4430_fk` | `data_space_id`, `programme_enrolment_id` | [clinical.programme_enrolments](03-clinical.md#clinical-programme_enrolments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cdb07c1238d5b9de47_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ba9fa1d997ce05cb23_fk` | `data_space_id`, `related_patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ef2d438a800171cc4d_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_85efec9c4047a43445_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ada69757e5ca68be79_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dfc9ec29d765eb2938_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2e1e51bd1c172a9222_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a6a4e16fc4fbc55e32_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5410021619d7ce5ff8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0a01c0f04ca83812ff_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e5b758d44f664022f5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b8a6675ac429eb9996_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ac5719bb70ba06c178_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9d7c6580797ff135ef_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cb085b1595705d344c_ix` | `data_space_id`, `programme_enrolment_id`, `id` | false | programme_enrolment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: programme_enrolment_id |
| `p_ab1530a35e9964f4cf_ix` | `data_space_id`, `related_patient_record_id`, `id` | false | related_patient_record_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: related_patient_record_id |
| `p_5ca04dd702020894b0_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_e274d065b60def594c_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_687583a82dfab18274_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_8e440a5e0bf4f3c60a_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
