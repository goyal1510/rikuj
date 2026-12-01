# Hospital — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [clinical.inpatient_stays](#clinical-inpatient_stays) — Boundary record for an actual stay; not full inpatient subsystem.
- [hospital.admission_requests](#hospital-admission_requests) — One recommendation or request for admission
- [hospital.admission_decisions](#hospital-admission_decisions) — One acceptance, deferral or refusal decision on a request
- [hospital.bed_positions](#hospital-bed_positions) — One ward/bed position at a site, independent of occupied status
- [hospital.bed_allocations](#hospital-bed_allocations) — One administrative reservation/allotment period
- [hospital.occupancy_events](#hospital-occupancy_events) — One actual receipt, departure or movement fact
- [hospital.care_team_assignments](#hospital-care_team_assignments) — One clinical responsibility period for a stay
- [hospital.capacity_observations](#hospital-capacity_observations) — One effective declared/staffed/ready/occupied capacity observation
- [hospital.nursing_assignments](#hospital-nursing_assignments) — One patient/stay nursing responsibility period
- [hospital.shift_endorsements](#hospital-shift_endorsements) — One explicit giving/receiving handover
- [hospital.administration_schedules](#hospital-administration_schedules) — One intended medicine-administration occurrence, not performance
- [hospital.medicine_administrations](#hospital-medicine_administrations) — One recorded administration or specifically described non-administration
- [hospital.administration_clarifications](#hospital-administration_clarifications) — One uncertainty, order-change or non-administration clarification
- [hospital.emergency_presentations](#hospital-emergency_presentations) — One emergency presentation and actual reception context
- [hospital.triage_assessments](#hospital-triage_assessments) — One recorded triage assessment using an identified source method/version
- [hospital.escalation_requests](#hospital-escalation_requests) — One ICU/specialist escalation and receiving response
- [hospital.day_care_occurrences](#hospital-day_care_occurrences) — One planned/actual day-care occurrence independent of IPD status
- [hospital.procedure_bookings](#hospital-procedure_bookings) — One requested or accepted OT/procedure booking
- [hospital.procedure_events](#hospital-procedure_events) — One actual procedure/recovery context
- [hospital.anaesthesia_records](#hospital-anaesthesia_records) — One source-scoped anaesthesia assessment/action/recovery record
- [supply.sterile_sets](#supply-sterile_sets) — One traceable reusable set composition/version
- [supply.sterilisation_cycles](#supply-sterilisation_cycles) — One recorded processing cycle and release decision evidence
- [supply.sterile_set_cycles](#supply-sterile_set_cycles) — One set processed in a particular cycle
- [supply.sterile_set_uses](#supply-sterile_set_uses) — One issued/used/returned set context
- [hospital.discharge_decisions](#hospital-discharge_decisions) — One planned/actual clinical discharge or other exit decision
- [hospital.discharge_summary_versions](#hospital-discharge_summary_versions) — One authored discharge summary version
- [hospital.discharge_handovers](#hospital-discharge_handovers) — One exact paper/record handover to a specified recipient
- [hospital.departures](#hospital-departures) — One recorded physical departure, not the decision timestamp
- [hospital.bed_readiness_events](#hospital-bed_readiness_events) — One vacancy/cleaning/resource check or readiness event
- [clinical.pregnancy_contexts](#clinical-pregnancy_contexts) — One explicitly recorded pregnancy care context
- [hospital.delivery_events](#hospital-delivery_events) — One recorded delivery occurrence and exact documentation
- [hospital.newborn_links](#hospital-newborn_links) — One separately identified newborn linked to delivery
- [hospital.death_records](#hospital-death_records) — One source-attributed death notification or clinical record
- [hospital.certificate_issues](#hospital-certificate_issues) — One source-scoped certificate issue/revision, not the underlying event
- [hospital.body_custody_events](#hospital-body_custody_events) — One physical receipt, storage, release or handover event
- [supply.sterile_set_items](#supply-sterile_set_items) — One physical/product item included in an exact set composition
- [hospital.census_observations](#hospital-census_observations) — One point-in-time census of an explicitly defined population, distinct from declared capacity or inferred occupancy

<a id="clinical-inpatient_stays"></a>

## `clinical.inpatient_stays`

Boundary record for an actual stay; not full inpatient subsystem.

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `STY`. **Typed context owner:** yes.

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
| `admitting_facility_id` | `uuid` | C | `organisation.facilities`; Required for locally entered admission; external/unresolved source stay can retain issuer/source instead of a fabricated facility UUID. |
| `stay_reference` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `stay_reference_issuer` | `text` | C | Required with stay_reference. |
| `stay_state_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `stay_state_code_version_id` | `uuid` | R | Version of stay_state vocabulary; paired nullability, published or pinned valid historic version |
| `actual_departed_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_stay_note` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.inpatient_stays; immutable. |

### Constraints and transactional guards

- `p_67d1b57d739d74dee8_ck` — primary key: id
- `p_634f9ef4570d216a07_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_65f0fc31a061c7b46e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_10c1dc500d15392efa_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_f0ba4bfb0f37b44bbb_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_4b1c415bceb6d61b03_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_8a47989b582284b13c_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_4ea485127348dbe697_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_b7ca165eed53caf688_ck` — check: (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL)
- `p_6820dea9d775cf03fb_ck` — check: (stay_state_code IS NULL) = (stay_state_code_version_id IS NULL)
- `p_c5418e73208bffe1d3_ck` — check: btrim(public_id) <> empty string
- `p_74d9dfe8b643219e9e_ck` — check: btrim(subject_basis_code) <> empty string
- `p_92d1c3e4ac0a9addc5_ck` — check: btrim(record_origin_code) <> empty string
- `p_c56451fa8772f864aa_ck` — check: btrim(event_time_kind_code) <> empty string
- `p_21626c9a0cc3b66a15_ck` — check: btrim(stay_state_code) <> empty string
- `p_092cbd1c78c54719a3_ck` — check: event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at
- `p_3af9d5a2fc3abda254_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_a6b8473c97051d5f19_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_7c63d1c2a8fff24b50_ck` — check: event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity
- `p_b7abe17915fec1b52d_ck` — check: event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity
- `p_059461d901c31a9fe7_ck` — check: event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity
- `p_d5228da62f926afb48_ck` — check: actual_departed_at IS NULL OR isfinite(actual_departed_at); unknown/open uses null, not infinity
- `p_6a1f0e44ccfc6108b5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6f5ad31f9cd6b58063_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bee5be2199f6168d45_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9ba9d3149a469912b2_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e3bbeff37624d55678_ck` — guard: CODE: stay_state_code belongs to stay_state at stay_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c30e6f14dcd967ab0b_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_2532cb94e4c53d40d1_ck` — check: reference_kind_key = 'clinical.inpatient_stays'
- `p_8caff667e9984ab393_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_3c5781728190140656_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_aa524328d1eadf36b2_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_9f1d48c09d639f4771_ck` — guard: Code stay_state_code and stay_state_code_version_id either both null or same published family stay_state; no caller-controlled family.
- `p_e952f0b695b9339c35_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5cce1a765cd6356527_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5488ac22eaa8b746a9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e96387e51ee430e327_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c28a660cba8e8d2f8b_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0af5c38a35519f53c4_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88de3ee3b3d2cd0260_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f16e0eda63c0e24ed4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a301641d998320e64_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da2d6fc49a0acfc71c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e70e6f128b461665d3_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_57953e592a886993a7_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43dc3c78227d2f2fe6_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e587240a8638d1439c_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e071f67b368bf32f70_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1309692c6609d51fc2_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb9c607bc8a2c59894_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_714d4de6e0380425b2_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c4610dddd6f3c07949_ck` — check: stay_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f17d8c827256623fe4_ck` — check: stay_reference_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0d71d8719e09a1cc7_ck` — check: stay_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2226a25f00b3f60b0d_ck` — check: actual_departed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aeffb959cd70a66cef_ck` — check: source_stay_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7128929fce6f7ed33a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_17f21892e03adf71f5_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e939d1f6c28e8c8db0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_32558e1c15a24af1bc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1466a931b6a37fae13_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b9ef843c4763d9c46a_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_915045b9438a17ee38_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_841feb5ef6a6d6f364_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_351ed499af4192353f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_72cd6d363ee79b87d3_fk` | `data_space_id`, `admitting_facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f096d2d16dac26c873_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e999707c86fb31b417_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_536984eac6072005e4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f13cacc5261f8b352b_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1fb9294a59d6e8657d_fk` | `stay_state_code_version_id`, `stay_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5b0c8d0fe330a2dc07_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_277fdd00420109011b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0e261501fdfc3413f1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d7842311aeaa0b5321_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2a0cdc38c1a3f42aa3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d5718876ada5704c46_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_40dd29028a0993e68d_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_316fba2a1e01f0fe5b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0e4f24aaa898e8b3b3_ix` | `data_space_id`, `admitting_facility_id`, `id` | false | admitting_facility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: admitting_facility_id |
| `p_e214da020979a5c9c9_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_35c2505a183ab1e1d4_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-admission_requests"></a>

## `hospital.admission_requests`

One recommendation or request for admission

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HAR`. **Typed context owner:** yes.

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
| `route_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recommended_service` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_start` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.admission_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_31a5322282503f8cd5_ck` — primary key: id
- `p_d7ab9a796c64f023c1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2ee39335e9502cdd70_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_e779a98e12aef4f3a5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_530074e98e5d28aa93_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c0d59471d177f460e5_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_49094728b19d705e27_ck` — check: reference_kind_key = 'hospital.admission_requests'
- `p_81a8bc6cc44c981389_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_766e2d8f759fce32ae_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fe17f2f2c157cec810_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a0d34613bbf8d3518a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9706a90860f3b4200c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eaaccf04a9ed75cbb8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_092398b12585221d80_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35a6d45ef9b6b8e2bd_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4fb06bd00ca4a42b95_ck` — check: route_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe515ec36dc43e17ef_ck` — check: recommended_service is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3a50081fd1dfc1483_ck` — check: requested_start is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2fdc861a26fdbdecc8_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_affc3fb0e436e8466a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d34c19f7f0c562648_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_057060568807f1dba8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d0e452895e2f4c886_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_65515de588e778f117_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1da8f25e22faa0fd31_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b332120a0746f822ed_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f5a4d81d186016e867_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_81c0174de7dc7115f1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9a0686a7c95960ea0a_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f21da4763f27234963_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_967d936d33ec964bbf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ede7fb6d1f2655a5a8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a1a32463e84e0c09d6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c29be10c78bd6028e7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_123b8c66bdc167ecab_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dc35c312c34b39aac9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2d78ce7681fda7da0f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f6643a3e4acaf08759_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_950a4b80a41bbee66d_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_3d95e688da4bf0d109_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_c8c851b809ca9bd33f_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-admission_decisions"></a>

## `hospital.admission_decisions`

One acceptance, deferral or refusal decision on a request

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HAD`. **Typed context owner:** yes.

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
| `decision_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decided_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scope_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `request_id` | `uuid` | R | `hospital.admission_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `stay_id` | `uuid` | O | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.admission_decisions; immutable. |
| `decision_code_version_id` | `uuid` | R | Pinned code family hospital_admission_decisions_decision_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4575dc553bfb9b3764_ck` — primary key: id
- `p_cb4b315f6ef4901e21_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_11295f1786f2fc2886_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6c858c8997129a3668_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_87e9bd906e3d158749_ck` — guard: CODE: decision_code belongs to hospital_admission_decisions_decision_code at decision_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b414bbdb4e45cbf71_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3bb3d85941063adaa5_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_04e70ffd35a3be8a83_ck` — check: reference_kind_key = 'hospital.admission_decisions'
- `p_c901c921473a6b2dbe_ck` — guard: Code decision_code and decision_code_version_id either both null or same published family hospital_admission_decisions_decision_code; no caller-controlled family.
- `p_a34b614d1a9591aa6d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_96d49d92c83a2a5e4e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bb5181d2a6a06021af_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b88a1a099547e2fab2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_428dbfcf3b3c3016a5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e90d567ce8e111de20_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f53036fe8ea394f34_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d224d20f5757b8ae5a_ck` — check: decision_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01a76a17d28d1925f5_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f77ce92a44416700cb_ck` — check: scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78500ebfc66b6c7cc3_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2934e65decc64fbf4d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f6c97cceb198398129_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f3234d6d0d46a30f39_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_67efc1a33c1425ed2c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_11a8cfc81c267a2bc8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_57474b4f0d9fa32a11_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af2efe1c8e0322f5e0_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62715a7512b18bf15a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0b2e01ee3de2b702bb_fk` | `data_space_id`, `request_id` | [hospital.admission_requests](04-hospital.md#hospital-admission_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_04c56b2ee707ff4cde_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f8ca46cfd58f46f85e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8177f4525e4eb242dc_fk` | `decision_code_version_id`, `decision_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5aeda4e898f7594b23_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ea939b717142ec094d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_35c971a5ad54036461_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d6d54b1a9e8c297e58_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_19263c5d6b21e28f36_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bc56e5d82a71d124d9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0c02341acc0463ef84_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3abd9da088993e0890_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_67ccf9f25fbd3552b5_ix` | `data_space_id`, `request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: request_id |
| `p_293e193500b145e4e0_ix` | `data_space_id`, `stay_id`, `id` | false | stay_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_0890d666945a9ab858_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-bed_positions"></a>

## `hospital.bed_positions`

One ward/bed position at a site, independent of occupied status

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HBP`. **Typed context owner:** yes.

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
| `bed_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bed_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `operational_from` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `operational_until` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `declared_capability_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `location_id` | `uuid` | R | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.bed_positions; immutable. |
| `bed_kind_version_id` | `uuid` | R | Pinned code family hospital_bed_positions_bed_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_76082c5dba1b038532_ck` — primary key: id
- `p_ee1067ec5281dd185c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b79a99693def0e04c1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d1f4c20dadbc3bd277_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f2191bffd019dd4ab1_ck` — guard: CODE: bed_kind belongs to hospital_bed_positions_bed_kind at bed_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_be04de18b3a0f33c1d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bad5978d2b28e4020f_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_e121bfd65c31f6f008_ck` — check: reference_kind_key = 'hospital.bed_positions'
- `p_4dd18b0bada32f7565_ck` — guard: Code bed_kind and bed_kind_version_id either both null or same published family hospital_bed_positions_bed_kind; no caller-controlled family.
- `p_51748058c95dfaed7d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8e8fe2dcb9bb869d3c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad5ee83da332552687_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d59cfb394f66d00d87_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c9ce475ca29b92e62_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad642fa549e87654ec_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_869fc5aa4a2aaac56d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac484a6355b6d4905c_ck` — check: bed_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e9b77e7776a6173a39_ck` — check: bed_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_668104170945567359_ck` — check: operational_from is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_07b5bd87b028913a80_ck` — check: operational_until is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c4b6d73b9feb3b5aaa_ck` — check: declared_capability_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01651755843dd915c4_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2a0d89098ac7d8b346_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2760c7b4bd803680a8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c150990103f58a092_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2b82366fb8271d56c7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa21bd03b78d64d600_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c2864e7e173f2c71b7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_656d0f8afeedd6b624_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9684b9dfb153eee9d5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_87538c310db13fcb36_fk` | `bed_kind_version_id`, `bed_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_72edbedff6ea5d34a2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_99edb0db47b803d53a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_70a82fb2e89aa38089_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_36c8bec06df8bd234d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ffdf0fa191674e9f28_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ba90a32890a3018ba3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_34c24da9a9b258cc84_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6ca965939dcafd6505_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_97dc36cc7d21148764_ix` | `data_space_id`, `location_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_b7ccf317d5e815bb41_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-bed_allocations"></a>

## `hospital.bed_allocations`

One administrative reservation/allotment period

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HBA`. **Typed context owner:** yes.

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
| `allocated_from` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `allocated_until` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `allocation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bed_position_id` | `uuid` | R | `hospital.bed_positions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.bed_allocations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_53fafdf5201bc7ab74_ck` — primary key: id
- `p_954c73aefc1b3ecc21_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_91151f8f6730221b0b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_653f6bc03d31dc477a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1cb7ede8f3fbbc41ae_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bf79c09ca7c0dc5ba4_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_02b171c2c349de5740_ck` — check: reference_kind_key = 'hospital.bed_allocations'
- `p_bc34aa4b9a6bb1b077_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_78bdb9f83d9a3bfa15_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c6daec24d8bdd64323_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0865df634397ebd375_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17e219a6a1c947744d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bdd922547315f2e29e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_10f3e255eef73f5b57_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c4375f398b72b3a91_ck` — check: allocated_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4f08b6ec6c6e4ab9cc_ck` — check: allocated_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9fabdb574ece761762_ck` — check: allocation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d31e90c8e703be86eb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb26b31eac9a042010_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fb3d640ab6f619ec12_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0e6a340234b8f8e455_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_27803ee260a9074aaf_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2af9fa2045524cf640_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f5c5351a51eba4519c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3c935e48bcedcb0851_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_91b597c6da21ff51de_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e5b4c895bb3444577d_fk` | `data_space_id`, `bed_position_id` | [hospital.bed_positions](04-hospital.md#hospital-bed_positions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9152e734f827d0cf6d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9badbd06f4c5fee1ab_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1c9bf22f00b81392cf_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_05ea5aca3253054daa_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_64763a5ccf52759539_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d3174e1e048bcce9bc_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_48abd8ec839ba55583_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_854d8268ea583fc154_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b7e9116cd65bdcb0db_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f2b8c118c5204f6e64_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_255469e8fd07e6c5af_ix` | `data_space_id`, `bed_position_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bed_position_id |
| `p_a3e46b9c434cff7cfa_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-occupancy_events"></a>

## `hospital.occupancy_events`

One actual receipt, departure or movement fact

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HOE`. **Typed context owner:** yes.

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
| `source_time_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `movement_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bed_position_id` | `uuid` | O | `hospital.bed_positions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `prior_event_id` | `uuid` | O | `hospital.occupancy_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.occupancy_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family hospital_occupancy_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_379bb516efbcce2521_ck` — primary key: id
- `p_082dc4363460b5ce54_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0aa6a2ea9b72802349_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8c407a3aa68745e428_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8950fa2127f3d0e300_ck` — guard: CODE: event_kind belongs to hospital_occupancy_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_085288074b8c64a3bc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a27f259fd07f73bbb5_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_be5dfee18737ffff88_ck` — check: reference_kind_key = 'hospital.occupancy_events'
- `p_fc0a49c08b2733ef8b_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family hospital_occupancy_events_event_kind; no caller-controlled family.
- `p_6743decf4777348f8d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_57e1873767ee88412a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f775e1c1a86cfc9843_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9d3bffc5a638902e3a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e01f554734fbfb3440_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b4399419dd7481433_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab8cd05c704ead2405_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d3aec026210c63c82c_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_36ce5f7203c4427e9b_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_490afd009912f26a52_ck` — check: source_time_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6aa735ff06b6feb2de_ck` — check: movement_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c15296365b54a7adc2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c88196fcf6b201c5f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3d401949745f9531f2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4c4cc22571109211a5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c045237bd3f1729513_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f3e1711726d482193_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8c63e77a7e521dcd47_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09e717c22b4d9e4f97_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b933e82641b07eb94e_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a08cc740600f4b01b0_fk` | `data_space_id`, `bed_position_id` | [hospital.bed_positions](04-hospital.md#hospital-bed_positions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f10782872f3c99bf2f_fk` | `data_space_id`, `prior_event_id` | [hospital.occupancy_events](04-hospital.md#hospital-occupancy_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_edbc0701f38fd5d8c8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0504ecc44796ed89d5_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0aea83e29725a3b939_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b8cc9df34f77cd40b6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1854d71f669a130597_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c86d5944819f0433a2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c47136e0a9e636df3d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_96ff532263b092cc92_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_de51f9e8e45139a072_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d94c5c3b11ab3eece2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_369b2f2fe58dfc2fc6_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_1ca88cac304d4e9067_ix` | `data_space_id`, `bed_position_id`, `id` | false | bed_position_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bed_position_id |
| `p_62e1b7ff611d867d5b_ix` | `data_space_id`, `prior_event_id`, `id` | false | prior_event_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: prior_event_id |
| `p_6e7b2235fba611a0c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-care_team_assignments"></a>

## `hospital.care_team_assignments`

One clinical responsibility period for a stay

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HCTA`. **Typed context owner:** yes.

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
| `assignment_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_assignment_id` | `uuid` | R | `organisation.work_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.care_team_assignments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_73cf60af36a8abe917_ck` — primary key: id
- `p_c81e779f1164291c57_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_582ee717a0e8ee4ad2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8c30dff0aed92f8696_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1e19bb7f81081da30f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2506f90ad3ac0f87a3_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_e3ff54f7fec8b770f5_ck` — check: reference_kind_key = 'hospital.care_team_assignments'
- `p_de199f2c81a4740fdf_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b8beb22d47f392d7d3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a39bd4e5581e9150b8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_165e3cbdc6ab8e966f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ccb1182181829d931_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8044d236b09aadcc3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_278150314cb6f06546_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a444b9bbd1a3f2c48_ck` — check: assignment_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc6fd2229451185064_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d0893cc36b5fb4af4_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b95ec0379ee7c1fda1_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4a7a2d1db170e43624_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b166308b8fb61539fe_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d10f08c84b318349b4_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_027296368282acc2cf_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6966c7ff6d9dbf2716_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e45b19cfa6733732a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e0dcc94970b052953a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48e2d98d6ee230b53e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_76f6deb39511859ab7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ccfb89828a00db2d7f_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e49dd9f0653d60edbc_fk` | `data_space_id`, `work_assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f9c95cae823dd314a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7cd5d4673d64a53eca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_639fba900e5cc0062a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b67426835502a31293_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2850a55838b3993495_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_568e42ea868502bec2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4c823477256c22f6b1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_71ff2d25bd5c73cbf8_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0ff59e6c800db7ae63_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2ef898d4ad34854658_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_447fcd162c0f334d01_ix` | `data_space_id`, `work_assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: work_assignment_id |
| `p_44d2211438a25407c5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-capacity_observations"></a>

## `hospital.capacity_observations`

One effective declared/staffed/ready/occupied capacity observation

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HCO`. **Typed context owner:** yes.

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
| `capacity_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `observed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unavailable_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.capacity_observations; immutable. |
| `capacity_kind_version_id` | `uuid` | R | Pinned code family hospital_capacity_observations_capacity_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_636f66dbd196aa7c03_ck` — primary key: id
- `p_e8301c54e89ca178ac_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_afc939a240af153f96_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2e603bc11ca99ddbc1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_883c102fcf6830135b_ck` — guard: CODE: capacity_kind belongs to hospital_capacity_observations_capacity_kind at capacity_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2398ffdef36dad91c3_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_62b77b8a9709647172_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_9fdee55fc9d06dc248_ck` — check: reference_kind_key = 'hospital.capacity_observations'
- `p_c944cdf5101e022f6a_ck` — guard: Code capacity_kind and capacity_kind_version_id either both null or same published family hospital_capacity_observations_capacity_kind; no caller-controlled family.
- `p_e4af7c726380b0da81_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a4039f91457fe57512_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c223f7b3949bae3e1e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e7aa361c6d17b8d314_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4210fc0285062c6aae_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b156280e0abd0c6004_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3669c99673676162cb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7fd21dc2758413f780_ck` — check: capacity_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_086e387384eb24799c_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_42600192aa0ed15d75_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d790f03cf8400bc2e8_ck` — check: unit_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f7a0e5a26ab7138085_ck` — check: unavailable_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5805b9138d2e355ea_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bdb3f3206fcd6cfca_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_18e51cc4f6320b7f13_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8107ad7ca4cc7b6b92_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3863b2b2c0b12b67bb_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad94d18ed16ed278d9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5054ffce906b0e0f96_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_13c2b29bec2e47d113_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e128c16e4405ee8f4a_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a48bef339bfa3b32de_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4dd4f6213134800a2e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f854741b5608e69f1a_fk` | `capacity_kind_version_id`, `capacity_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3d1d8e809dfe931a00_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_57472aa5698f4a076b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_6e4549cfe51952712c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1ff3f9313bd1048e37_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_570ce587a37f37334d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_de94966f79a69e0a8f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_add51752f64e340481_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_df7f4ac8f96af2543a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a574899218a26a6351_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_f2dfe4c6bcd813c830_ix` | `data_space_id`, `location_id`, `id` | false | location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_29b9621f0b5a8cea33_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-nursing_assignments"></a>

## `hospital.nursing_assignments`

One patient/stay nursing responsibility period

**Ownership:** business. **Coverage:** C14. **Specification wave:** W3. **Registered public-ID kind:** `HNA`. **Typed context owner:** yes.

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
| `shift_label` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assigned_from` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assigned_until` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cover_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `assignment_id` | `uuid` | R | `organisation.work_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.nursing_assignments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_17d274f9e0471281f7_ck` — primary key: id
- `p_9c6f751aa9e762ce0a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_58a51c62455e30cf55_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d29198353caff43ab3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1e3659e18d0e80fd6a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6b3e0ecf844283037d_ck` — guard: Nursing assignment differs from employment roster; accepted handover is explicit. Administration event references exact issued prescription item/version and actual occurrence/exception. Blank schedule is not a missed/refused dose; order change requires explicit clarification/version.
- `p_1761a4e135ca9f2370_ck` — check: reference_kind_key = 'hospital.nursing_assignments'
- `p_6c9e95da3ee9bab85e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8a33ac37f11735a3b0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7931bea58ab30c7420_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_452025e9d7a8707616_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9b7cd6b39bb51c091_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_206f6de23137e34249_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e334f39084a8c08da6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8938facdedd45242c7_ck` — check: shift_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b611d499b5794adf6a_ck` — check: assigned_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ef8ca0a611ffbb9337_ck` — check: assigned_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_93b7d9595c327297ca_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_75bc139598274725b7_ck` — check: cover_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a825715de0b1cacd7_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e88b1674a0fb93d5d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ecf119bd682d354fff_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1fee0cee7241db4a9a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dad7b07ad78633f24a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_603256fd11b84e52ad_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_606a75631b2dadc664_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1567a48517b9bf83f5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9f555c27937408317f_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ceee2887a32a2779a4_fk` | `data_space_id`, `assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df93a420c287959325_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4284404d9244de4c65_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c1bf1a72cd6b9a8b5c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_18cce2ef20b201e3af_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_73c95a4b093d581cce_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1585db9c0720299d28_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_55f0e65beb96e58434_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_30f6297802dcaec0e6_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5aa4aec7dc03b5e096_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_accb794459f48bacc7_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_e2112cbdae66db0786_ix` | `data_space_id`, `assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: assignment_id |
| `p_43de76aab0beaf92e7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-shift_endorsements"></a>

## `hospital.shift_endorsements`

One explicit giving/receiving handover

**Ownership:** business. **Coverage:** C14. **Specification wave:** W3. **Registered public-ID kind:** `HSE`. **Typed context owner:** yes.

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
| `handed_over_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `received_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `pending_work_summary` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unresolved_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_assignment_id` | `uuid` | R | `hospital.nursing_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `to_assignment_id` | `uuid` | R | `hospital.nursing_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.shift_endorsements; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d7eb4a9775d650e9b8_ck` — primary key: id
- `p_7b5edc9307bba50347_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f2233d1f4620c38760_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_db2126cb806ee3d2f1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4907a6b07d24cb63da_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_64a81d9aa9c5ed9bda_ck` — guard: Nursing assignment differs from employment roster; accepted handover is explicit. Administration event references exact issued prescription item/version and actual occurrence/exception. Blank schedule is not a missed/refused dose; order change requires explicit clarification/version.
- `p_b63aae1a96c0ae5b7f_ck` — check: reference_kind_key = 'hospital.shift_endorsements'
- `p_341eea601bd3725ee5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_da97bde4ec26ee56d0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c341cac46f80a81dd_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_61af7b19406b8b6518_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8a30a372fcf146506_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_283a3d3f7f52479753_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4e2f73f547b3febf96_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dff923bbddf91c8c6f_ck` — check: handed_over_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_786bba75bad6df7f7b_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8fe0974f5d38eee961_ck` — check: pending_work_summary is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eede04fb8a873567ed_ck` — check: unresolved_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a1c6b2d1f9540a66d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9441bfc5b207a3b3a8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3010d20b2e59c56131_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fc598a95648407da32_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_596ff40be80acf3c61_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_45322dbb49e63d586e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_560909590338ea9abb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bddf1d0161c1491a0e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bfdefe5874fafbd7cf_fk` | `data_space_id`, `from_assignment_id` | [hospital.nursing_assignments](04-hospital.md#hospital-nursing_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_78fcc78b4548254035_fk` | `data_space_id`, `to_assignment_id` | [hospital.nursing_assignments](04-hospital.md#hospital-nursing_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fc5c2ccfa314f932a8_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_805a2ac182f22d8065_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6d640dca1049002a95_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_097d808e0290d56dd0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f1b3fe43eb4ec614c8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_404e2e4016331a804d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_909aa11f93d43b4597_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9a0e451a45fff05adc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_bc3fdf867dd6f82581_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9b82a3223a1ca92674_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_fb362189aa3dae1b6f_ix` | `data_space_id`, `from_assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: from_assignment_id |
| `p_62d005a71de63dd8b3_ix` | `data_space_id`, `to_assignment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: to_assignment_id |
| `p_b8f22f9e4c14f112cc_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_eeb58692be1af241f7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-administration_schedules"></a>

## `hospital.administration_schedules`

One intended medicine-administration occurrence, not performance

**Ownership:** business. **Coverage:** C14. **Specification wave:** W3. **Registered public-ID kind:** `HAS`. **Typed context owner:** yes.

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
| `intended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_unit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prescription_item_id` | `uuid` | R | `clinical.prescription_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `stay_id` | `uuid` | O | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.administration_schedules; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_89d523e454825547f3_ck` — primary key: id
- `p_ef1acc43790d0d25f7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_37f3a71111e84865f1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_68f2bfae515c26e2ba_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a4a6a5bfaa274daf5b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0c14921ffca0eb437c_ck` — guard: Nursing assignment differs from employment roster; accepted handover is explicit. Administration event references exact issued prescription item/version and actual occurrence/exception. Blank schedule is not a missed/refused dose; order change requires explicit clarification/version.
- `p_ca47a24c7ac64170eb_ck` — check: reference_kind_key = 'hospital.administration_schedules'
- `p_81baa9f94ab667ec99_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_86a25f744a935ce64a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2160dc120d9330b0fe_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_820d6f4d476c0886df_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef28d40cc8101845f6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f566676f61ecfcde1a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfac2ae9c699f4910e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db48dc5f7b26b6d84a_ck` — check: intended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_bf9d37438cec52199e_ck` — check: source_timing_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2511672c03d5ebe0b_ck` — check: intended_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_5990d1d2184b242c45_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc4181a3e307f3c00c_ck` — check: revision_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40648d39d5c56d1b62_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd220efccca61e08f6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2bc284bf5f90f23c9b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa1eabd14e36ca921d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_68c5aefcbbdf1ffcb5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84a931c1f55cb9c39b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0ce3048a1dff4aa344_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4e1aa3d32185dd80ad_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe7ed8c38f917203e9_fk` | `data_space_id`, `prescription_item_id` | [clinical.prescription_items](03-clinical.md#clinical-prescription_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cd63f31f8966bccce8_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_767c676b1d105a9285_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cd25675983402089d1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e2a0b48447439d4efe_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9e9ca48f1e81e04d8e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8a4fcd3a4dc109ae93_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9849144904d19892f3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3dac3abeac742a5526_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_10333849230e73e6ab_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2e5feb296cd69a4a82_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0c10ee012f0906867c_ix` | `data_space_id`, `prescription_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prescription_item_id |
| `p_4b0f1d06f570e6ead3_ix` | `data_space_id`, `stay_id`, `id` | false | stay_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_55c89fce3ff274be59_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-medicine_administrations"></a>

## `hospital.medicine_administrations`

One recorded administration or specifically described non-administration

**Ownership:** business. **Coverage:** C14. **Specification wave:** W3. **Registered public-ID kind:** `HMA`. **Typed context owner:** yes.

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
| `occurrence_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `entered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `schedule_id` | `uuid` | O | `hospital.administration_schedules`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `prescription_item_id` | `uuid` | R | `clinical.prescription_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `performer_id` | `uuid` | O | `clinical.clinical_participations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.medicine_administrations; immutable. |
| `occurrence_kind_version_id` | `uuid` | R | Pinned code family hospital_medicine_administrations_occurrence_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `dispensed_item_id` | `uuid` | O | `pharmacy.dispensed_items`; Known supplied medicine provenance; administration is still distinct. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2ec45c6e4c5c8a251f_ck` — primary key: id
- `p_d16cf99b2165ecf623_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_46ec5245bf2d908835_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f6e1d3f3a293aba0f0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_285979c177ce607712_ck` — guard: CODE: occurrence_kind belongs to hospital_medicine_administrations_occurrence_kind at occurrence_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e3f1255c7bfc7d062a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_38e74b80c5498892ed_ck` — guard: Nursing assignment differs from employment roster; accepted handover is explicit. Administration event references exact issued prescription item/version and actual occurrence/exception. Blank schedule is not a missed/refused dose; order change requires explicit clarification/version.
- `p_2800573d946bbf49ad_ck` — check: reference_kind_key = 'hospital.medicine_administrations'
- `p_506d196e75e5b0b262_ck` — guard: Code occurrence_kind and occurrence_kind_version_id either both null or same published family hospital_medicine_administrations_occurrence_kind; no caller-controlled family.
- `p_6ce8fbd4b6ea7d8951_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f03677dda2c6adba88_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4776dac97eaba26c18_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2da83282eca95fd96d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e15b96e2ab02aa11af_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0b55120ba9c796ea2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_165b6c5f666c1feea0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9fcc8e8f10b32f6a75_ck` — check: occurrence_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18f5dfe58a7eb6eccd_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3390fdec8b9db1af3b_ck` — check: entered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0cc2f218dfeec30571_ck` — check: actual_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_8b9b3de5b03a06d8cd_ck` — check: unit_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e862aaa0587a628dc_ck` — check: exception_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be6a7b7603c3acff80_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e80f4373246b00986_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_34d857d9d9ec831e90_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a81906cc805ce87e48_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_47e1b2cb4730e2fabe_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1694b4212ebb8fbbe9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1715c960585b4085b0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0d4bfc925125880b7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f74801da607dca7e20_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2125f7ae90a186d23b_fk` | `data_space_id`, `schedule_id` | [hospital.administration_schedules](04-hospital.md#hospital-administration_schedules) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_56f7d48c0a011eb544_fk` | `data_space_id`, `prescription_item_id` | [clinical.prescription_items](03-clinical.md#clinical-prescription_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_183ad211dedf671e38_fk` | `data_space_id`, `performer_id` | [clinical.clinical_participations](03-clinical.md#clinical-clinical_participations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_28d5ac2f6b51a917d8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dc91f1dbb4e3f5e468_fk` | `data_space_id`, `dispensed_item_id` | [pharmacy.dispensed_items](06-supply.md#pharmacy-dispensed_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9ab6ddc7ca7cf140f7_fk` | `occurrence_kind_version_id`, `occurrence_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_aaabe038a5a152d3f0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_216aec92ca12ed3305_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fe33c4f6d758737abb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3a7ad51033e389af6a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_37a950dc9f87c3ea5c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c3dec2a9b42a40337d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d95242f68e173cda5f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4f86994a9c8da5251f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0f71f6b2edc557f0fe_ix` | `data_space_id`, `schedule_id`, `id` | false | schedule_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: schedule_id |
| `p_0380e2e43673a8e085_ix` | `data_space_id`, `prescription_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prescription_item_id |
| `p_ed04637659f757540d_ix` | `data_space_id`, `performer_id`, `id` | false | performer_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: performer_id |
| `p_75c627eec703bd0f9b_ix` | `data_space_id`, `dispensed_item_id`, `id` | false | dispensed_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: dispensed_item_id |
| `p_f05d14f17dd551dd0e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-administration_clarifications"></a>

## `hospital.administration_clarifications`

One uncertainty, order-change or non-administration clarification

**Ownership:** business. **Coverage:** C14. **Specification wave:** W3. **Registered public-ID kind:** `HAC`. **Typed context owner:** yes.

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
| `raised_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `question_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `prescription_item_id` | `uuid` | R | `clinical.prescription_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.administration_clarifications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8587c0fa639376003f_ck` — primary key: id
- `p_fe09228d5d4c9e4b00_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_abde216a3cf528382c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_75936e6e0a8c4ab781_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_752d76f1c9b2135303_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_953eb7567dd1ad81c4_ck` — guard: Nursing assignment differs from employment roster; accepted handover is explicit. Administration event references exact issued prescription item/version and actual occurrence/exception. Blank schedule is not a missed/refused dose; order change requires explicit clarification/version.
- `p_0c7a5fa4120fde10fc_ck` — check: reference_kind_key = 'hospital.administration_clarifications'
- `p_8eb2d035e19062f7e4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a0214c20d2dd259355_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_302f20093df99394b0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9c4f91df267e0221dd_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c2f653418098d507f1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aef3de00bceb14dd79_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab6ff2f1ea925c9599_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb6af4ba43415e14bf_ck` — check: raised_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e75ad75f4bb6c6815_ck` — check: question_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8cd9e4c2a130b97c5_ck` — check: resolved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_16a37fa56b35aaa434_ck` — check: response_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_876e3bb58ef9b3d0c2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52990a39e297de1cb7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4db8b78e962599779f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_14b49daf32b957b116_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_adafefc4eb9e7e3056_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3434d7521a6da95ff_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_173641e73b3d847fa6_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bc1bbe1ea663384638_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e3800d3c25e1d48a80_fk` | `data_space_id`, `prescription_item_id` | [clinical.prescription_items](03-clinical.md#clinical-prescription_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7ec36c041ea3ae9c9_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f3914b9f4791685587_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_16e9ee44193f7cde38_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_63d9b2d9a965dc2724_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a1d957fdc8529ca106_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bdfc4143b21aa36243_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c60bd9cbcd431e8f8d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6988fce9d945327264_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b46113cfe2154a766a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6d759eac9dbc6108c2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eda986005e1dbbe589_ix` | `data_space_id`, `prescription_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: prescription_item_id |
| `p_8093371bd9d0261723_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_c70ee9dfcf24fd5cb8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-emergency_presentations"></a>

## `hospital.emergency_presentations`

One emergency presentation and actual reception context

**Ownership:** business. **Coverage:** C15. **Specification wave:** W3. **Registered public-ID kind:** `HEP`. **Typed context owner:** yes.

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
| `arrived_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `route_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `presenting_information` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_priority_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.emergency_presentations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e24b0df73f3f6a53c4_ck` — primary key: id
- `p_ca0329dfe745a96b23_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e2a65e79a507c688db_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_061ccaf7fec66253c2_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_1ead1d35c518b6ac41_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_84965a586588f1f2a2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5b9560b7f50ce42610_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bc88c8d14b4da052c6_ck` — guard: Presentation/triage/escalation and receiving response are separate source-scoped facts. No new stay is forced for day care or every ICU movement. Source priority is not a selected clinical algorithm.
- `p_c57fe6ff0959f4a040_ck` — check: reference_kind_key = 'hospital.emergency_presentations'
- `p_fe4bf873e54e40824a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_de5e9bcb9b4987a192_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_3d6d3307214c9f2e86_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_347e60a891afab9e7f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_033f8ba684a01cc49c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8199072d76e52e71d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3de06fa96a9e6a2b91_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6def1d144c15e20318_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_76cead4ed57a01b2ac_ck` — check: arrived_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3a5eea3020b05c0ddb_ck` — check: route_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_717d3db8e742b43edb_ck` — check: presenting_information is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9216918dd5a4be1753_ck` — check: source_priority_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_712d1d21b367a00200_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d96bb2b7b2cf48f132_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aca8939a1616cda79a_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c917993054344bb7b9_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ac69d5f63ca3e4060_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b177ebb2354e7609a5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ab84c7d6c55bcd0759_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b4e7b872533a09905_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8b8787545d906e5e12_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c047871200f739b67_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f26f7d1603c36e3f91_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e1d5d787b430209c9c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0177cd58db2603371a_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_709010350d7f59c923_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_43e07c8a0b826490a1_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_98b090f33aa1019f61_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c46d743eff0c743ad7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_85e31f0e1c085c70b3_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_bccf1d98566b53a598_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0be43dce3c60b7de98_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f89ee8d17365f4a0ef_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4d4780de26cfdba65a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_464bb84ab7c2d3216e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_48f4e7d60ffe6b36f7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9e256e0364ba29019b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cc29a94115a3ec87b3_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_002559cf081aa5e002_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_8abefdcf952a856ab8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_5fc6c92289433f268e_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-triage_assessments"></a>

## `hospital.triage_assessments`

One recorded triage assessment using an identified source method/version

**Ownership:** business. **Coverage:** C15. **Specification wave:** W3. **Registered public-ID kind:** `HTA`. **Typed context owner:** yes.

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
| `assessed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_category` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `method_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reassessment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `presentation_id` | `uuid` | R | `hospital.emergency_presentations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.triage_assessments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_fe2c3cca05a812b204_ck` — primary key: id
- `p_32e866f47b93222b62_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bb637e0b1d31e6daac_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2447c6b44e14182adc_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a71e4f2fce83f68530_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_eed58a22533d23c544_ck` — guard: Presentation/triage/escalation and receiving response are separate source-scoped facts. No new stay is forced for day care or every ICU movement. Source priority is not a selected clinical algorithm.
- `p_2964ae07ab9c6d26c5_ck` — check: reference_kind_key = 'hospital.triage_assessments'
- `p_f601782bf8f272d780_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3413b775eb581ccb4b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c2e78186885af73bd3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_46baa7e02eca480ac8_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b7fe473d19b71da8d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d34b35aaa2cf9e9a4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51cd45d0f2951dabce_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_876e0df1d41363d68f_ck` — check: assessed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b6ea922d977692911b_ck` — check: recorded_category is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfea942d9cbee9d167_ck` — check: method_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c1068801b37127e70_ck` — check: reassessment_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e2b124817dd367165_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0504341df528abe710_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_be35c6c215d752dada_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_325e94fe613f36e4d8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_489ca284eef747f9f9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b3a8e2d57f8e42d7b3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3721a991f5b57a4bfb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dd7fbed2baba7cc4b0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4d83fa99f38c09b997_fk` | `data_space_id`, `presentation_id` | [hospital.emergency_presentations](04-hospital.md#hospital-emergency_presentations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2a93bcf951d612177d_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_11f2b00e22a7f6ffb3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf74b9a8a6efd1fd73_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f7842e42c046e8bf7f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c4a95f34f4ec8c821c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e99a636180fbe180d6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_bb39d68972c529ea89_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3a3413bfec26edbc15_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e7cd84398560c246bd_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_66730b1b11a7e6c720_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9773d092ff5c176bf4_ix` | `data_space_id`, `presentation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: presentation_id |
| `p_8bd0826fe1932aadd7_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_3ba4e17dacdf307d79_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-escalation_requests"></a>

## `hospital.escalation_requests`

One ICU/specialist escalation and receiving response

**Ownership:** business. **Coverage:** C15. **Specification wave:** W3. **Registered public-ID kind:** `HER`. **Typed context owner:** yes.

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
| `requested_destination` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `response_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `stay_id` | `uuid` | O | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.escalation_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4f1b8dfac22e40230a_ck` — primary key: id
- `p_87742f32ed362561de_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3b46963d759ce1a4e7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_40ee4cb2bf569edc8d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1845bcf615e916e7f9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_69a6642058cb9ea1c4_ck` — guard: Presentation/triage/escalation and receiving response are separate source-scoped facts. No new stay is forced for day care or every ICU movement. Source priority is not a selected clinical algorithm.
- `p_70b394a089b96fabd0_ck` — guard: At least one actual clinical contact/stay context required; unresolved source escalation retains exact evidence rather than a false accepted destination.
- `p_ec3115515fe7962181_ck` — check: reference_kind_key = 'hospital.escalation_requests'
- `p_e8465e3f126a81268a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1c4237e4ff21d76e85_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1fb480c4ecc6c4f73e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ed4c751d9ddb8c6879_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_25b75aec7b963b796c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97f8cfbef463d322f9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1740b5aad820cb3855_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c464c7664c5e5d9500_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9642af9c0ee21b476b_ck` — check: requested_destination is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa9dd32a370e96aeac_ck` — check: response_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b511a453789228bfe6_ck` — check: response_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e1a5aec9a5e456068e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d97c0acb0532819f8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_dfba01ea8a2b7f90d3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6850dc351bebbdd1ba_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ea4714d447f0107fd0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5ee58a378bf31be8d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de63238e72b71f2a3f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e32e3ed477624d786f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_311cd8899a57389946_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f5e268cad7aed12c6f_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_60c311b6cf528746a8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1a8a74dc0223dec56e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9dc0498dda0825bb35_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_dea709df6544e53654_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_34d9479d63c79d5d8a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5a367dcf5052558eac_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7095c627657e140ead_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0fc92f117c83d25a3d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_69b1b7b2cfc4976e8b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_484aa4765d0ccccf09_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_9319dbc1f7d80fdf60_ix` | `data_space_id`, `stay_id`, `id` | false | stay_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_9bb7e284b346d515c4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-day_care_occurrences"></a>

## `hospital.day_care_occurrences`

One planned/actual day-care occurrence independent of IPD status

**Ownership:** business. **Coverage:** C15. **Specification wave:** W3. **Registered public-ID kind:** `HDCO`. **Typed context owner:** yes.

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
| `planned_start` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_start` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_end` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `completion_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `contact_id` | `uuid` | O | `clinical.clinical_contacts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.day_care_occurrences; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a43dbee75e825ae51a_ck` — primary key: id
- `p_87d310070101b0c529_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_84eff81dd9626a8ca2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b421e7cabbc338263c_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_44109817ea55ad44e1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7e6444edcf5815ea92_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_769c9f69ff63411792_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_71bf05eaf646777075_ck` — guard: Presentation/triage/escalation and receiving response are separate source-scoped facts. No new stay is forced for day care or every ICU movement. Source priority is not a selected clinical algorithm.
- `p_42ea6cc12e74f4d9b7_ck` — check: reference_kind_key = 'hospital.day_care_occurrences'
- `p_e388c8be16d6f69cf1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4367eea50eb18ded52_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_df7fc6765b5e39c72b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6a70a25e23045e9702_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8c9b9854316fd33f7f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f70e784210a5d39cf6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c7952d58e8d1eb32a2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d31810cb51c1d34cfe_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b758bd2395ce2361b2_ck` — check: planned_start is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b9f5baa8be07b6e673_ck` — check: actual_start is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d82ad701415c73f80c_ck` — check: actual_end is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_828755f94fcf0bf18d_ck` — check: completion_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8da6768d55bec5bbfc_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6606c1d59a92394b0a_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2995fcc12fe7093107_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5af92d4c35502f0762_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59723019fe07ea654e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c315572414e0c97789_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_65e588790cd5e564fd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c593eccac9f95fa65c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0536e6f1c80828b76e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2897debbcefb4a9098_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_54ed336c34e9b1dd88_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_49775a582d0f7b0129_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a6b74568df0048352_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c3c9140c99de307cff_fk` | `data_space_id`, `contact_id` | [clinical.clinical_contacts](03-clinical.md#clinical-clinical_contacts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7cd6ffb9af1cac7aa_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9377a123fa5332dc09_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3769469d083bbc16dc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_823677dcbdae65f65e_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f93f5c88a2b81e2d03_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_bfd77d256795e2e879_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a7a06224cfa83fd0ca_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4381a9c1350e327876_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f6e9b0ac40400e5912_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_55a9dc2ac5e25210c3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_109b8ab7425cf5788b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_227131cfbb59587059_ix` | `data_space_id`, `contact_id`, `id` | false | contact_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_id |
| `p_e0647e69a012830618_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_b7d39c303a38d20919_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_6bece30748c2e1d6d1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-procedure_bookings"></a>

## `hospital.procedure_bookings`

One requested or accepted OT/procedure booking

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `HPB`. **Typed context owner:** yes.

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
| `intended_start` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_start` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `procedure_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cancellation_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `order_item_id` | `uuid` | O | `clinical.order_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `location_id` | `uuid` | O | `organisation.locations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.procedure_bookings; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_12081ca4c9928b888f_ck` — primary key: id
- `p_7b864f1eab5c8acb47_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_60641484b0959b482c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_229717beac5919e806_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0568e69a5b11174b86_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_90574c7bcff94b2576_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_bdf323fc22a3409b60_ck` — guard: At least one order_item or explicit source/provenance context required; a future booking is not an actual procedure event.
- `p_a89fc42f81f66b0abc_ck` — check: reference_kind_key = 'hospital.procedure_bookings'
- `p_72bb30c9dc791466ae_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b70245a70ae8f3d9cd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8adfe1d02f2560765f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1bdb539d2f2a9cd2f2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f0e2770e7ea4b6c748_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_791d810a57331bbb14_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_30abeee01fe5ba2ad2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d41ab86769697fa1e_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_426062737f5ea6f6f4_ck` — check: intended_start is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe004a012445200273_ck` — check: accepted_start is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7318cb1ed6386c4df4_ck` — check: procedure_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11bd63c9ad052ebf42_ck` — check: cancellation_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89932ddabc665b98ea_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c98aa11b428ceef7c8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fe07cf8b1ba650b62e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_563cf8712aaac9fc41_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d85e7de22fde436158_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9772f9371422e9115a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e8492532ba3c44a32a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5329caf657588c3aa7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ef89dcf31917c0965_fk` | `data_space_id`, `order_item_id` | [clinical.order_items](03-clinical.md#clinical-order_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aa9283a32dc1f33a2d_fk` | `data_space_id`, `location_id` | [organisation.locations](01-foundation.md#organisation-locations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ef8728a4443c2d167a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f3cb9d83594289d94_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_676a04b50d36b5594f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_ed698d14b1e95de5a5_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0fbec025b9cccc0242_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_797a25f1bede61315e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0734da7805cf9767d5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fee5253960c55081e9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_aab9c114f6920b6029_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b7561d4fcbf825babd_ix` | `data_space_id`, `order_item_id`, `id` | false | order_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: order_item_id |
| `p_daf4a53785dd988101_ix` | `data_space_id`, `location_id`, `id` | false | location_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: location_id |
| `p_10cc1458c719cd321d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-procedure_events"></a>

## `hospital.procedure_events`

One actual procedure/recovery context

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `HPE`. **Typed context owner:** yes.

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
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `actual_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_event_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `booking_id` | `uuid` | O | `hospital.procedure_bookings`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `performed_work_id` | `uuid` | O | `clinical.performed_works`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.procedure_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family hospital_procedure_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2253d7c3da30159bde_ck` — primary key: id
- `p_83f281ec5392184d39_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c55e3ff714622b721e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5e0732934029d7af06_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d8776b648c348ec391_ck` — guard: CODE: event_kind belongs to hospital_procedure_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_637cda47554584a703_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7b93e9b7dd12bd89b4_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_cf1a3b0abae4e11a45_ck` — guard: Actual performed event requires performed_work_id or exact source evidence and actual event scope/time basis; booking optional for unplanned/source work.
- `p_06962cf777c8b7e246_ck` — check: reference_kind_key = 'hospital.procedure_events'
- `p_714464e526e56efb5b_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family hospital_procedure_events_event_kind; no caller-controlled family.
- `p_96c48383a362b0ee14_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c880d1cd36b7a57ab7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e6b2e821c35d08e82_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1f14399379c0ab1469_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce19244b5144711013_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0822170fb99fafad9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec1f37802c25b6b41a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_414a93313b94a2add6_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5673da2147c9b2f33f_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_35a2f396609a338919_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_55e564319d97ca4f4e_ck` — check: actual_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62171d0863d4db2fcd_ck` — check: source_event_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_421b519b8dfb91a52f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d276fdc6eaae10262e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_bfc79efce7760b7504_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ceb075f14595708080_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8eb423bdc319bb5d2d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_15c1e94263ae1b703f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ce0fe0445c513973ca_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_83694683031a829278_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bc0ac41c9be3e75ce7_fk` | `data_space_id`, `booking_id` | [hospital.procedure_bookings](04-hospital.md#hospital-procedure_bookings) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54611e62dc1a56c5fe_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5b48b2f96c6b2b47aa_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_acc0c7402ece69b730_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5814db409e759f188f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_90a058fa3fae9dceca_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_6f0f45fb23c0f1fc96_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_2e97602da7f7304195_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6f27e7cfd53c77a541_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_079c15660e5ae37c6c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b51077bfa288be7254_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f9b778b59580410766_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b7c1322526eefe4515_ix` | `data_space_id`, `booking_id`, `id` | false | booking_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: booking_id |
| `p_8d3cb54a2349b79b11_ix` | `data_space_id`, `performed_work_id`, `id` | false | performed_work_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_40b22de09c5bca8f0e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-anaesthesia_records"></a>

## `hospital.anaesthesia_records`

One source-scoped anaesthesia assessment/action/recovery record

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `HAR1`. **Typed context owner:** yes.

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
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_method_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `procedure_event_id` | `uuid` | R | `hospital.procedure_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.anaesthesia_records; immutable. |
| `record_kind_version_id` | `uuid` | R | Pinned code family hospital_anaesthesia_records_record_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1a7e7e8ce8fda884d8_ck` — primary key: id
- `p_b1ad39b48ef05ce31f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_742d8150ad40347467_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c7f158357f46adbac4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b67dbcf1a2500e2a02_ck` — guard: CODE: record_kind belongs to hospital_anaesthesia_records_record_kind at record_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d3314e7638e4ad6151_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7d4ad833785e918736_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_4c84b52f77de5ea989_ck` — check: reference_kind_key = 'hospital.anaesthesia_records'
- `p_56437f2fe5b55b1421_ck` — guard: Code record_kind and record_kind_version_id either both null or same published family hospital_anaesthesia_records_record_kind; no caller-controlled family.
- `p_eb541ccc097505ab34_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ed98155105408751ee_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e7bf04b6164164b5fb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_77830abf3aaf34c6f6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee68fa1823f23e980f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56740db16cf166fb2d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f8e340917d6db03985_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_175eb56c276d4e11a5_ck` — check: record_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e57356f6da20759788_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8f1c215d4930fd96e2_ck` — check: source_method_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_436221291b551bd342_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5ba4152b3a36b3b12_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_9fb46be9320534f8e8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d367ddbcca29bc1c5b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a192fa6b7bb5d89de_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b819de3bd3885a74ef_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9deb958934357f7e2e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b895123e05701054b4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5f321fe4b1b1c90b9b_fk` | `data_space_id`, `procedure_event_id` | [hospital.procedure_events](04-hospital.md#hospital-procedure_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3e7aea59cacf32f8a3_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fca25bb02ff3095ed_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_21e65a091b0b6ce9fc_fk` | `record_kind_version_id`, `record_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e310d2874e22798279_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5de003bbda525df710_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_179ea24928ce6d3b05_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6ada00d986268ac73a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4b0d84ae5527bd2d89_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8a1c898080e5357989_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b4fb211c785a299147_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_da0f54ad98d7e2ecce_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f58f2d67f1f29aa714_ix` | `data_space_id`, `procedure_event_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: procedure_event_id |
| `p_131463f76c3383e857_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_87b3e490d459858b71_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-sterile_sets"></a>

## `supply.sterile_sets`

One traceable reusable set composition/version

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `SSS`. **Typed context owner:** yes.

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
| `set_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `version_label` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `assembled_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `composition_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.sterile_sets; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d5846daf3c9066520c_ck` — primary key: id
- `p_75421d0a7cb0838548_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_78eac510daa62a34f4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1a079073283f73c418_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a8225f0c076a039570_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9a496a453a33efbf69_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_b88a3edd86c17be094_ck` — check: reference_kind_key = 'supply.sterile_sets'
- `p_c4d696d05e89fdc432_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_07817bf3d6fc68574d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4900590987d9314c58_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_88aedef6578e02e283_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_63d984178c6b333de3_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_75b72aad91c1100b4a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e73ceb8f89d4103db4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27a031ee82e695420e_ck` — check: set_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6284cf188e27b16ec_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f585173aff4c58b627_ck` — check: assembled_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2fc84ce23d23b7c94a_ck` — check: composition_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b2d0d70b3da4b57fe2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1319994309d9c66d04_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_26454c1fd46c763d02_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2ae1955dfd4615699e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6db181822bcb529cf5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_33ac629d8f1cce9fda_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0b8ec9f5c0e9a22898_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1424678de0fbbe97a7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dc2e8a0a42ac99a5b3_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_06dfffc99d30c625f7_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3620c0e362f313322b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_75ad9c116f77d993e6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_78e302869e756d05d1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1a7152a8bacc4f9d36_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_916e2772247acf70ad_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_182fa2d20eda995022_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ecba788ca484cda12a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ac4541babc31b18629_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_828ff6db056cdd4b93_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_3fc91f621301db5c41_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-sterilisation_cycles"></a>

## `supply.sterilisation_cycles`

One recorded processing cycle and release decision evidence

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `SSC`. **Typed context owner:** yes.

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
| `cycle_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `started_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ended_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `release_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `release_recorded_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.sterilisation_cycles; immutable. |
| `release_state_version_id` | `uuid` | R | Pinned code family supply_sterilisation_cycles_release_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6dd0a33eab584616a4_ck` — primary key: id
- `p_8f1b51f8963a9c95be_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7018c80fc628396e3a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_db06fe754750718305_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_120738d1316d3e1f7f_ck` — guard: CODE: release_state belongs to supply_sterilisation_cycles_release_state at release_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9e96a7461ab5816880_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1e3d6a73a2f2acb0f3_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_f905ebed84c44e86e1_ck` — check: reference_kind_key = 'supply.sterilisation_cycles'
- `p_aadb3928cd1d0cf4d4_ck` — guard: Code release_state and release_state_version_id either both null or same published family supply_sterilisation_cycles_release_state; no caller-controlled family.
- `p_df800dfb9b63ed14c6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c79ff44edbe1059ff1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e684b01d4f86ec64e8_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_37b3b8e812791b763f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6424f9bcab51307b52_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5376c94f7393f3fce_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c60747ffda71c746bf_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a6c1150699b9cf117_ck` — check: cycle_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1f4a1cff03135d768_ck` — check: started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d0aa452f6775502e0c_ck` — check: ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_85e1bda18fb5662622_ck` — check: release_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aa258ad9ff8c6ec258_ck` — check: release_recorded_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a02a7fabf02067494f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52b7cb80815a7397b4_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ff3e36dd3ad3b73bfc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e72f5d81cc9165f39_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e81d8daa8c41f98712_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb387dd326953af8cf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1fb40712dc71f01cbe_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30d333a5658fa91df0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_96818324e1fadec8d3_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54e566422f816578ad_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f87dc6d9efb58a29ed_fk` | `release_state_version_id`, `release_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_229b62dbb420b0be51_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a3bee051aa771fc3a9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8da99e751555e91836_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c73929be1c09da10f7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_525f8a0a68b0d36320_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f72f6249ed7d28b748_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6e0c46289dcf151c35_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_fba67f365236f14408_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7f7bcaf836ab5afdc1_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_3e77f21891e81f9546_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-sterile_set_cycles"></a>

## `supply.sterile_set_cycles`

One set processed in a particular cycle

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `SSSC`. **Typed context owner:** yes.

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
| `released_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `set_id` | `uuid` | R | `supply.sterile_sets`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `cycle_id` | `uuid` | R | `supply.sterilisation_cycles`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.sterile_set_cycles; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ec1803c351918a5ad7_ck` — primary key: id
- `p_94f29c91103389f1a7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_d56b5742d13b02b94a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_55e21ceb2f622e51d1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_959a8421d674a5d81a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_508ccddf91c9dfc806_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_068583881d44c1eada_ck` — check: reference_kind_key = 'supply.sterile_set_cycles'
- `p_f12eef2b9aeee48b07_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a6b50f6b59d1a3a454_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6851ec32743321dbd3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_877a709ea3371cff25_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_66a06db6f147aad718_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbeac23fa64abc4aaa_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0e6296b90e551c9a5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5e5122d4703e80486_ck` — check: received_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_78f0fff0667ec75787_ck` — check: released_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4edb6586e720f09c0f_ck` — check: exception_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a6db5ad92ad289a2d5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_058e93926aa20429b6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_03490e739e3b7d045c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d1339fc0e4000a9be_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1988ee17119287b29_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d3f0fd184170fc014_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aab8f2e8e8cdc8476c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c39da59e760b20d183_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a39c4f8a2b6392b341_fk` | `data_space_id`, `set_id` | [supply.sterile_sets](04-hospital.md#supply-sterile_sets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5e89dec62d6538b5c5_fk` | `data_space_id`, `cycle_id` | [supply.sterilisation_cycles](04-hospital.md#supply-sterilisation_cycles) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bdd8bca219266c2ed0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_34c59c6cffc854ec1c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b02f7ca33281976ae2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7a82eceeb51adf1b0f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3f26b15dfe7ee15497_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_240712a1a9c35531b5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d91d7b5ea83df1088e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b3ece36364efd429e2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d036405e52f158495d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a56f69cadb82b09aaa_ix` | `data_space_id`, `set_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: set_id |
| `p_a9a499c951c9cdf1f5_ix` | `data_space_id`, `cycle_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: cycle_id |
| `p_e5a03892dacfbf3dc1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-sterile_set_uses"></a>

## `supply.sterile_set_uses`

One issued/used/returned set context

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `SSSU`. **Typed context owner:** yes.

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
| `used_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `returned_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `return_condition` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `set_id` | `uuid` | R | `supply.sterile_sets`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `procedure_event_id` | `uuid` | O | `hospital.procedure_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.sterile_set_uses; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c7d4b4f7723c016d06_ck` — primary key: id
- `p_cbff007430704b1816_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_37f26cda0e9df41ea0_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ef3356e6d9216ec1f8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6593d67301eb762f72_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0618ab258cf06e3a9b_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_6901ce6d194e370517_ck` — check: reference_kind_key = 'supply.sterile_set_uses'
- `p_dae367d693ac911bf8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_712afa17f9c233c22e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b68844c363095fe226_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d96c9f3bcb3b08952_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ad29b7825c1e08ab5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4242c8766bac840fe1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e86fbde2f84bbc3566_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8500dec3e725130d24_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9f323b1cd238e8b307_ck` — check: used_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f0a96388a05070e7a4_ck` — check: returned_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_56f0a3e4e316ec02a6_ck` — check: return_condition is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc78133239e1e6891f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a2753a63843ac0ef8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_97db2d997c019c8b37_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_28b018f1b33bb2b20d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12fd2ff6da9a8a2454_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fdbed00f1f2589ce1d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46e793bb4e775f2ee9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_10a46b1ed6050c41cf_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e1ed508141cc4e56bc_fk` | `data_space_id`, `set_id` | [supply.sterile_sets](04-hospital.md#supply-sterile_sets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e87c8ef668d5549281_fk` | `data_space_id`, `procedure_event_id` | [hospital.procedure_events](04-hospital.md#hospital-procedure_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3e1c1d3636aa46fc9a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4fc56af93dcd5a3ee0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fde18d1d935a1cc5b7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4b244582014cfa4450_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_55553bdf1df9feff53_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5e7570751b5ed22b72_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e5d20a325996ad5874_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9a545e573aa2cfa52c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7ba59f56902b1f998a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1ec233124e45a13859_ix` | `data_space_id`, `set_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: set_id |
| `p_bb277f2ba09271e119_ix` | `data_space_id`, `procedure_event_id`, `id` | false | procedure_event_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: procedure_event_id |
| `p_7642dca5ebbf7986a3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-discharge_decisions"></a>

## `hospital.discharge_decisions`

One planned/actual clinical discharge or other exit decision

**Ownership:** business. **Coverage:** C17. **Specification wave:** W3. **Registered public-ID kind:** `HDD`. **Typed context owner:** yes.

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
| `intended_exit` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_disposition_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `care_decision_id` | `uuid` | O | `clinical.scoped_care_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.discharge_decisions; immutable. |
| `decision_kind_version_id` | `uuid` | R | Pinned code family hospital_discharge_decisions_decision_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2d7a2d13b7bc619721_ck` — primary key: id
- `p_4154fcf6557a1f722a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_21b8b69b2a0db9f420_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2f48317709ce74b02e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f0c92d2d1e9cf39584_ck` — guard: CODE: decision_kind belongs to hospital_discharge_decisions_decision_kind at decision_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fef8d56079270e8bf2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7d32807393dad493eb_ck` — guard: Discharge decision/summary/signing/handing paper/physical departure/vacancy/readiness timestamps are not interchangeable. Pending report has an accepted later reviewer; original summary is immutable. No paid-before-departure rule is imposed.
- `p_c165ee723945c0b6b9_ck` — check: reference_kind_key = 'hospital.discharge_decisions'
- `p_efb099b38dcdee8e55_ck` — guard: Code decision_kind and decision_kind_version_id either both null or same published family hospital_discharge_decisions_decision_kind; no caller-controlled family.
- `p_ae339a7fc48b4bfc3a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0e5a17bb7e6537c141_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_80a46561f34b34447b_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_acddfaf19260d24cbd_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aba2ec71e4eb1fd65e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e317ae2022a5a40278_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f205fdee49216b9d2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_079c6bba411b294ec7_ck` — check: decision_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b86ebdbf088688cd1_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5a752150f04b38e4a7_ck` — check: intended_exit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_14dba9f6cbb8fe3d5d_ck` — check: source_disposition_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8425b254d1552742ea_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb0599ce29344066be_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_889d4e05cee2bb3112_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf88e58a0fa59a8775_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d54321d302611ff842_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_70a5370b6ea14f4d3f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_38be9bc14911858a11_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d29d986aaa82320f93_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6f2e0af0e3366c3139_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_94a1eb4a8d724f6705_fk` | `data_space_id`, `care_decision_id` | [clinical.scoped_care_decisions](03-clinical.md#clinical-scoped_care_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33eb9318750ea63db8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3e445d7ca6274ed7e2_fk` | `decision_kind_version_id`, `decision_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_86ff5519ac344f433e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_15ca61c23c8e3a9fd6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fa77e97bc2c85070d3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bab195728ea06880cf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d0e1a7cc4bb5fc0015_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_51159fdf4b09653bd0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_98cb7d322dc24f0851_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f0ef62b5138ed5f1fd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8a7b47bff63defde64_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_6553767ff298e28467_ix` | `data_space_id`, `care_decision_id`, `id` | false | care_decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: care_decision_id |
| `p_ebab1175f731e6b4c2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-discharge_summary_versions"></a>

## `hospital.discharge_summary_versions`

One authored discharge summary version

**Ownership:** business. **Coverage:** C17. **Specification wave:** W3. **Registered public-ID kind:** `HDSV`. **Typed context owner:** yes.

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
| `authored_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `signed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `summary_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_summary_id` | `uuid` | O | `hospital.discharge_summary_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.discharge_summary_versions; immutable. |
| `summary_kind_version_id` | `uuid` | R | Pinned code family hospital_discharge_summary_versions_summary_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_124349312269385f5f_ck` — primary key: id
- `p_b23c27c91fdc3d8045_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_67ea79dfd26548794f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a66276cb7e0cc037cb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e35cdfa3fa6a571300_ck` — guard: CODE: summary_kind belongs to hospital_discharge_summary_versions_summary_kind at summary_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cc1782fa5eac1b12e6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_dc89b19ea27f89e564_ck` — guard: Discharge decision/summary/signing/handing paper/physical departure/vacancy/readiness timestamps are not interchangeable. Pending report has an accepted later reviewer; original summary is immutable. No paid-before-departure rule is imposed.
- `p_16deee958261edc530_ck` — check: reference_kind_key = 'hospital.discharge_summary_versions'
- `p_f15101baee68d4f5a8_ck` — guard: Code summary_kind and summary_kind_version_id either both null or same published family hospital_discharge_summary_versions_summary_kind; no caller-controlled family.
- `p_a7ce60247fc3458a47_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_bd80d65dd64ec19934_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_96dd178de89ff0e281_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5d8a34325f47d7bfb9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_47169daee4cbd13c38_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51b4085a93618e10da_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8287284b8133b7014a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_088b4bdc967f03c755_ck` — check: authored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8400b95f95438316ff_ck` — check: signed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_754625c3af8b2c40f6_ck` — check: summary_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c52cfbd96d0dba00cd_ck` — check: revision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb1119ea98faaec200_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12694823811778a979_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2cf9314355b7554699_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a8f60072b4efc7258_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9214baa851fd8f9296_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3935aa10c991c94f3b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1d2a30628e393c64d5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9dc35cfd6c15333363_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_282d5a074862cd8bd1_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e353c2f066d8278c1e_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_81fbe9512622321c02_fk` | `data_space_id`, `previous_summary_id` | [hospital.discharge_summary_versions](04-hospital.md#hospital-discharge_summary_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c81fefc1db6890aa3d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7840aa50e7193ee4a8_fk` | `summary_kind_version_id`, `summary_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_81f018465357170a75_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_681b513c58a531fe6e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_92fa135930098da307_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7e698f0cff686f07bf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e7039c4ae47018526f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_eb3a5573767bdd9b1d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_96cdf5f1f70eb21b06_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2fcba2441812b7f330_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ff74827681dcad3785_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_123dfc1bba80dc4aae_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_a89a135755b5595c6c_ix` | `data_space_id`, `previous_summary_id`, `id` | false | previous_summary_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: previous_summary_id |
| `p_f13f5226ad4fe72816_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-discharge_handovers"></a>

## `hospital.discharge_handovers`

One exact paper/record handover to a specified recipient

**Ownership:** business. **Coverage:** C17. **Specification wave:** W3. **Registered public-ID kind:** `HDH`. **Typed context owner:** yes.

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
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `acknowledged_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `summary_version_id` | `uuid` | R | `hospital.discharge_summary_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.discharge_handovers; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_bd4252736d9e279c26_ck` — primary key: id
- `p_5202b0b9890b009a32_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_68128444789b0ded3c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1f624e813081500dae_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4fe805a6b238571b16_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2240380b29bdd5e100_ck` — guard: Discharge decision/summary/signing/handing paper/physical departure/vacancy/readiness timestamps are not interchangeable. Pending report has an accepted later reviewer; original summary is immutable. No paid-before-departure rule is imposed.
- `p_0beba6beaf6f6eb355_ck` — check: reference_kind_key = 'hospital.discharge_handovers'
- `p_0233f73382ce0b76d1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c14f0c7ffba760e22e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a5b67c343110e5dd8c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6d644d2b07cf9d33c6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac2a0279e2a302b29c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b63c5ce08b3667a35_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13057806dd45229c35_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9d89848b1e51af9eb_ck` — check: delivered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eab0764bb9e230457e_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_89fba956fcb0a1ccc4_ck` — check: acknowledged_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_69919a77025cd10a8b_ck` — check: delivery_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a25975b79b95d1d7ab_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c798471324cee163e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6bcc6f23650b2bd4aa_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0dc182cb86728c184b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_290ad4e3fb20279671_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_312ed0b14fc173c188_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cd4837b9048c5f5fe4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_141c57762869971a20_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_38aba1bf100b67cb73_fk` | `data_space_id`, `summary_version_id` | [hospital.discharge_summary_versions](04-hospital.md#hospital-discharge_summary_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_535520f9e22acc2d98_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c6ba3f3d31e416ea3b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9ee805ce1b0b14da38_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_14e335c09516c6dd7c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e59c897f2b30046fcf_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3614b74c599b5c6d8a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_e6b678377b1f6004c2_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_aebf8808e37d54ae38_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f733a9e855b92168a5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_395285990315066fcb_ix` | `data_space_id`, `summary_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: summary_version_id |
| `p_5fc940f585c5395c01_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-departures"></a>

## `hospital.departures`

One recorded physical departure, not the decision timestamp

**Ownership:** business. **Coverage:** C17. **Specification wave:** W3. **Registered public-ID kind:** `HDD1`. **Typed context owner:** yes.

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
| `departed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_time_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `departure_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unresolved_work_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `stay_id` | `uuid` | R | `clinical.inpatient_stays`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `decision_id` | `uuid` | O | `hospital.discharge_decisions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.departures; immutable. |
| `departure_kind_version_id` | `uuid` | R | Pinned code family hospital_departures_departure_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7742bfeb3e02a4f73d_ck` — primary key: id
- `p_54fe28ce7d0d5d5257_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3cfb3f82e3adf10fee_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b27c960f6e5a257ec0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a242e97e400e84411b_ck` — guard: CODE: departure_kind belongs to hospital_departures_departure_kind at departure_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b161ca4eb3be2a81aa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_933a67623a50b427af_ck` — guard: Discharge decision/summary/signing/handing paper/physical departure/vacancy/readiness timestamps are not interchangeable. Pending report has an accepted later reviewer; original summary is immutable. No paid-before-departure rule is imposed.
- `p_7c7e887d5eaf6f3510_ck` — check: reference_kind_key = 'hospital.departures'
- `p_148c43cef58c9d894c_ck` — guard: Code departure_kind and departure_kind_version_id either both null or same published family hospital_departures_departure_kind; no caller-controlled family.
- `p_a0ded3973b394d733c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0ceba3bbdc18201403_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_246cefa07ab6e7621a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_034997022bf94939de_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_506284339a8671e21c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f289b6bf437e6b5ebf_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_21748b82efb1746ca0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec07116085d379a80d_ck` — check: departed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd993a9fb5614a5553_ck` — check: source_time_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1ae5efd7c6ff56bd4_ck` — check: departure_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0469a1483329ba8497_ck` — check: unresolved_work_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a801a08802e7485883_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ccdc0d765c90fa416_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_bd5b8ed7de7f49ecad_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eebe149f582bcb16a5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_75e9f276c71b413945_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d20daad499e97990a5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_00219c68fd8e9bcf7a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_607aee38806aced166_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5219a8b4be6e3016d2_fk` | `data_space_id`, `stay_id` | [clinical.inpatient_stays](04-hospital.md#clinical-inpatient_stays) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0a5557059bd39474c7_fk` | `data_space_id`, `decision_id` | [hospital.discharge_decisions](04-hospital.md#hospital-discharge_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1bca3dc48fec7c32cd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e46decd7ffef35c98_fk` | `departure_kind_version_id`, `departure_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6d786d748f4c1bf972_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0e41f15927ee97cd7c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_78c6ff15757aba3f46_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ea1bba71c77ae0d35a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_10758d19bd87afc2a1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2a91ad758674955e33_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c3c2679f5c7481b7d9_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_cf7552e0459186899c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2f056eee5fb55c425d_ix` | `data_space_id`, `stay_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: stay_id |
| `p_00d6f22de5450a94ba_ix` | `data_space_id`, `decision_id`, `id` | false | decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: decision_id |
| `p_3d2f8cf21526f733bc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-bed_readiness_events"></a>

## `hospital.bed_readiness_events`

One vacancy/cleaning/resource check or readiness event

**Ownership:** business. **Coverage:** C17. **Specification wave:** W3. **Registered public-ID kind:** `HBRE`. **Typed context owner:** yes.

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
| `check_result` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `limiting_resource_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bed_position_id` | `uuid` | R | `hospital.bed_positions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `support_request_id` | `uuid` | O | `support.service_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.bed_readiness_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family hospital_bed_readiness_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_945a722cf08155536f_ck` — primary key: id
- `p_9beb8bdfd1a5bb8c5d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5b9e96b76d6913fc9b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6a1742a074f6b0eb53_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8ff23a725b1fb14bcf_ck` — guard: CODE: event_kind belongs to hospital_bed_readiness_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c858418cc63a300486_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cc719a5f12430fdb58_ck` — guard: Discharge decision/summary/signing/handing paper/physical departure/vacancy/readiness timestamps are not interchangeable. Pending report has an accepted later reviewer; original summary is immutable. No paid-before-departure rule is imposed.
- `p_4b99338d252f2393a0_ck` — check: reference_kind_key = 'hospital.bed_readiness_events'
- `p_46e962768dfa84c832_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family hospital_bed_readiness_events_event_kind; no caller-controlled family.
- `p_93f402c488b761dd50_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3bd41e00d105b463a6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4e63b9f68900dd0af5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fc557f343b249aa561_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_643483a0d1f148a04e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0dff78ce807d32ec99_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_50de5bd98411a66564_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95e3c0179882a85e6d_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1c6a8b2ac486336ea_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f3fbed104ba7f9175e_ck` — check: check_result is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2769d8cd3272e632fe_ck` — check: limiting_resource_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97d400e7cbb8824f99_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aeb54bfb249429f90f_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_94dd62d9d6acbb36ae_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f5f681af4075a8676c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ae7f9193ca1e1c570_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_01b08d222a2efaaeed_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d24601779bf4a6e008_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_64558454ca2b52a372_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b14a82136a19e5f0a9_fk` | `data_space_id`, `bed_position_id` | [hospital.bed_positions](04-hospital.md#hospital-bed_positions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d3177a6ff48a0836e_fk` | `data_space_id`, `support_request_id` | [support.service_requests](09-connected-support.md#support-service_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab682928f50be31411_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c4670f26df47752cb7_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0b9795618566d3d53f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_98bcc3c99a2907026d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_917553f3d3d1732f49_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_48724fbd5da98cf3c7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_56ecce3c3bc2815a7b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_edebc867b91e179320_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3d804e0a3064339c48_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_01289e5924caf987f2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8bd6daf2c9577e7f0f_ix` | `data_space_id`, `bed_position_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bed_position_id |
| `p_9930ba4733dbddc1d6_ix` | `data_space_id`, `support_request_id`, `id` | false | support_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: support_request_id |
| `p_69f2704fb4e1ef5876_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="clinical-pregnancy_contexts"></a>

## `clinical.pregnancy_contexts`

One explicitly recorded pregnancy care context

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `CPC`. **Typed context owner:** yes.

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
| `source_pregnancy_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_start` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `estimated_dates_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closure_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals clinical.pregnancy_contexts; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |

### Constraints and transactional guards

- `p_4fc513a69e0ad13a9b_ck` — primary key: id
- `p_d5f47e6d57b5d57e21_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6fd3fca74f5460320d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a562945437332341aa_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_3383388d376b86c463_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8b09ec343134ad9ce8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_621f784788614cb59f_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4ee7d23c9a0d64ebbf_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_f30de631759b604eb6_ck` — check: reference_kind_key = 'clinical.pregnancy_contexts'
- `p_8bd2d17953098ef5fe_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_67c35211299dbaec3b_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_e1bda2f13f879b3be1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5207641452b8e4eb4e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9cf6502912358812a2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b308eea80c821aad79_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c38f22f09cd65221f4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6bfad7f8f95ca30946_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f369b5b93e19f512e_ck` — check: source_pregnancy_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6745bbffd0a8a91f25_ck` — check: recorded_start is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3822a03637c15eea61_ck` — check: estimated_dates_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d632d80b1a36da8397_ck` — check: closure_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3da18e581dfcd9f121_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d958ef8c32bd3a4432_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12962a3c2858fc6ada_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_602b9f3ba9b4e5ec84_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3e2db4c92e4bfe7911_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_61757a491319644694_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a61a3de4c4d9c033f6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c22ba96b17b94cb58_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_393b03cde41de1dedd_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e55af4e6b3668e1fad_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7268a3a95cefaf79b5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7c1181026f6f04c72_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aad59f5e9f6336f87a_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5bd6a5c1138d5d7134_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_09db02ea3b06b90b6d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a340e44ac5cc9e8fe8_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_033ba23f700a6a9cf7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_35fd971f208d3f3cca_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_74678d6dff22d8b285_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c7f77a200a1d9cbe30_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7ffb5d4d032ce6e99b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b30c8b419d67bf69ff_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_6044ccf23c83614729_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8805cb2de6f002ea45_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_858d23aae80f9772c0_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_8666f1e0e4e3480d6f_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-delivery_events"></a>

## `hospital.delivery_events`

One recorded delivery occurrence and exact documentation

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `HDE`. **Typed context owner:** yes.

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
| `source_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_outcome_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `pregnancy_id` | `uuid` | R | `clinical.pregnancy_contexts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.delivery_events; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_df1dff0f6701b66d68_ck` — primary key: id
- `p_3973345d40dd8dc201_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0602228c00da10435e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_dd4a320fdf6a4bdb2b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2a1bc639d69accfadd_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8872f4e9f053c84afc_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_3db370ee3e60b9379e_ck` — check: reference_kind_key = 'hospital.delivery_events'
- `p_74f96d29f9d642b217_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5318d61b38f8b0a27f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6e3bdf05fd4f8fff06_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_409422ce85b96b503f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb4fb77a1abcb58a35_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1796c55c58fde896e4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca34f6b87f85aee3ad_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e921dc9bf508e35cda_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_751cdf863ea03456f2_ck` — check: source_timing_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c3f06c14f8781af923_ck` — check: recorded_outcome_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ec5c3efc10c7a34bb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03df8be846568e89a0_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_145ba44883ed6c13ed_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec0f48285547e69c90_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1b943f441976d9a686_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e88f45bf3f17e3a0c9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d5eac2f673e8ffd1e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3688ace5b6f5a86d91_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_766dace2454344cbbf_fk` | `data_space_id`, `pregnancy_id` | [clinical.pregnancy_contexts](04-hospital.md#clinical-pregnancy_contexts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_683909a133a92a3b7f_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dcd8e99edc95a7d453_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6703e77b848f20c944_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_fdec815ab4b2d329de_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3b386683b232a02861_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_102f98bff80b386985_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1ef10ae38034ca1cf5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0f9c40f4e0ded3cedc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_da2f92e1a3cebc62df_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_05bb1ae6907bd5847e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_61e7dfe110372b719a_ix` | `data_space_id`, `pregnancy_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: pregnancy_id |
| `p_98d3779d49a336ac98_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_2d460a25b396b78f13_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-newborn_links"></a>

## `hospital.newborn_links`

One separately identified newborn linked to delivery

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `HNL`. **Typed context owner:** yes.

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
| `source_birth_order` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `relationship_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `linked_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `delivery_event_id` | `uuid` | R | `hospital.delivery_events`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `newborn_patient_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.newborn_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b059bf6d530e0ed4ec_ck` — primary key: id
- `p_fd10a3fbfb0cca0b92_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c12c03be95249b58ed_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9c6e8fb876a82d82d6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3cd75fea9aa04b74eb_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bca4bf171a39b6d5ba_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_382012ea3ed23d2497_ck` — check: reference_kind_key = 'hospital.newborn_links'
- `p_9c056d239ab6a5fdf0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_99cb7af80d7de56e93_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b010b015ce7c0510df_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b2d54fe6a90b4033a4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0fb0985e2dc1767d71_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6c43ca0212b3c4b61_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_938d3575e7d0f78d64_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_83af887a12bf4d39b6_ck` — check: source_birth_order is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12ec975db398cdcbc0_ck` — check: relationship_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b28f2cbddb71ad8c39_ck` — check: linked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_18b5ca56b585dcd8a6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d248e6e892749ec17a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_beb6bba996728dd4f2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2f9fd6e348e0cd0c48_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8a40b0492124232b44_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_286d0db7278cd09434_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_68bf7854927acc4de0_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4b9dbb5a38d671d186_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3efab5a01aa42c9a7a_fk` | `data_space_id`, `delivery_event_id` | [hospital.delivery_events](04-hospital.md#hospital-delivery_events) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4e17cb9a2acfe6b0e6_fk` | `data_space_id`, `newborn_patient_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_23fe724e66edf619d0_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9facbf264d31b095d7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_7f056cd375b2b4d8dd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8ce57ccb693640ad16_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_392fc168b0018290a1_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_5cd1fe6473827a03f1_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f774f128bdd1d69ce4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a249998814648b34a3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_bd75f4284e0c62247b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2b95c3bd868bb50f22_ix` | `data_space_id`, `delivery_event_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: delivery_event_id |
| `p_5081cc4845126d033b_ix` | `data_space_id`, `newborn_patient_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: newborn_patient_id |
| `p_11a7da1a1ed7b1c544_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-death_records"></a>

## `hospital.death_records`

One source-attributed death notification or clinical record

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `HDR`. **Typed context owner:** yes.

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
| `recorded_death_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `time_uncertainty` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `record_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.death_records; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_bf7959327eec2cde14_ck` — primary key: id
- `p_e125961c5089f30cc2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fc30a7ee7b336b410c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_031aab16e29cf4d26e_ck` — guard: SUBJECT: local_linked requires patient_record_id; other bases preserve actual source description/ref plus issuer/evidence. Nonlocal basis grants no cross-business lookup. Local operational registration-dependent commands require a permitted local patient before their actual execution, without making emergency documentation depend on identity proof.
- `p_4980937ba56d44c553_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9d6acbd0131450e170_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a353dca7bc0efdff64_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_81800b912e13debf13_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_406b4a6741268ff5f2_ck` — check: reference_kind_key = 'hospital.death_records'
- `p_45d48d6d2d5262d4c5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2b7a4b4918df31744e_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_241495db070c8e2890_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e4433141fcbd5ae8e9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_53af885a9a1462b8da_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6fd4f520533c595a4b_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_313bea510f727bf7db_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ee6677dbd3832f672_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_872e988a9fbe164b60_ck` — check: recorded_death_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6ec5ae52b68be57a23_ck` — check: time_uncertainty is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4489f6ed242a583355_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62a32e26f69874a765_ck` — check: record_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_871eada3da9ea76e8a_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03c8e492064684eb8d_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_571b3d838a872f502b_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_958970283a12dc88d6_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_363b2821b25209e928_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5071ca8d45c66cd1e7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_3160f162357be12f09_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c382a3ac76a65b49e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_886ebc106ca7750274_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aef5ad2fc2d2efc750_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cc1b0a169889c5b5c9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_23fed550650e12502a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_85b38578515ba47447_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ea1e27809cbe3e45f_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f0579611ee5a114369_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db2551d56af7601402_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35a5ba832b7eace657_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f555633fb65954ea85_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9c51e6a86426fffc85_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_cfeb516d173f2d55cb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_33559b619c9f3289a6_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2bec99e01b37a1c28b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8398543b17ef03f812_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8a277486814bbc18e0_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4d57f3259b2b47a5e0_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0e8d659a4c2f264beb_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_a5f54919eaeccac775_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_9a9e9e028cebf50b76_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_adf9e3e81477f38ce8_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-certificate_issues"></a>

## `hospital.certificate_issues`

One source-scoped certificate issue/revision, not the underlying event

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `HCI`. **Typed context owner:** yes.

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
| `certificate_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `death_record_id` | `uuid` | O | `hospital.death_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.certificate_issues; immutable. |
| `certificate_kind_version_id` | `uuid` | R | Pinned code family hospital_certificate_issues_certificate_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f40f2855e350965666_ck` — primary key: id
- `p_983bd1a03e8917a0b2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7a68284793293125dc_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f2fd827d65d3ba78bb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4cff9fb95063da47c4_ck` — guard: CODE: certificate_kind belongs to hospital_certificate_issues_certificate_kind at certificate_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bfbccdc540b7a990be_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bf0b7d808fecc1a29b_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_ecbecfc9f1d383bb46_ck` — check: reference_kind_key = 'hospital.certificate_issues'
- `p_b2e3164cc27187f4a3_ck` — guard: Code certificate_kind and certificate_kind_version_id either both null or same published family hospital_certificate_issues_certificate_kind; no caller-controlled family.
- `p_f5d78b2678f1d9ef2f_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_65acc26d5f5365b505_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eb36d0d5611b58c3b6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3cfc61f94a2b032851_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cc5bb0d64e7621d6ab_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8da3b2ec9fe4158b33_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_38382b4ecb3b02a61b_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f7c2d00e323ba17a8_ck` — check: certificate_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6417c681322d46066_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0f2807d5a2ef8246f7_ck` — check: issuer_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6f394db7640e76ffa9_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_85754f0b15fb16b3c2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da3955e78153db497a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2064061b9939d7cbc9_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e96d7b731fadc9d083_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f04fa879f13afdee05_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a97d955dee0462a105_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_787d91d4a704254bb7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_85c2a814d326d68ec0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ced1e4b51110f78cb7_fk` | `data_space_id`, `death_record_id` | [hospital.death_records](04-hospital.md#hospital-death_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_370b2fc996c33a59d5_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bfe4191fb7cd2f4619_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ffc2c7003a286e6b22_fk` | `certificate_kind_version_id`, `certificate_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e5703eb7ff3bf662ee_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c8f43b3f8695fd0843_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_45556662631c7f2e50_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d8c74ebc710b5f8784_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0fb8029c924e13c66a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_616501599c59264d8c_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_26b02fd81d8bc4afba_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_af91adc22197e76e8b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ccc9bcd3b4e4cf1b48_ix` | `data_space_id`, `death_record_id`, `id` | false | death_record_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: death_record_id |
| `p_788d3c717bb5010c63_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_6ec39af5c8cfe4a649_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-body_custody_events"></a>

## `hospital.body_custody_events`

One physical receipt, storage, release or handover event

**Ownership:** business. **Coverage:** C18. **Specification wave:** W3. **Registered public-ID kind:** `HBCE`. **Typed context owner:** yes.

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
| `from_custodian` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_custodian` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `death_record_id` | `uuid` | R | `hospital.death_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.body_custody_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family hospital_body_custody_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a99d259b5f0fb3520b_ck` — primary key: id
- `p_dc473d6b8a00316eda_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_37c83c954f18103728_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ac3e384a538252d01d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_04d001cdf61329ed83_ck` — guard: CODE: event_kind belongs to hospital_body_custody_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ee751526a11413edd6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4e2b65a5377a039ded_ck` — guard: Each newborn remains its own patient; maternal/delivery link is explicit. Death record/certificate/body custody have separate purpose/authority; source certificate issue is not proof of actual handover.
- `p_eeb81a5e51f7354fd9_ck` — check: reference_kind_key = 'hospital.body_custody_events'
- `p_7da76a22ef90fc72f0_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family hospital_body_custody_events_event_kind; no caller-controlled family.
- `p_680e5f8a81d8636aa1_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_86aaf550c8ab18b483_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5b7dd3090cf00b7dc7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_54ab130152762c3170_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_47ac7d7fd73850836f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f4593924244bad8b8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d61c6facb034837e8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6013c41997aafd076a_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6aed2701f85f3d4c17_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c34770768078a6b20_ck` — check: from_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_250d6d50812a8fa8a0_ck` — check: to_custodian is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7224a669aaa74d44fd_ck` — check: authority_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f46c4664505c0abe97_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_173115228d0f8d2958_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_369691f585fd2a01ff_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_796bc39c33f367d7ac_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c796f46e30ff5d443f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aff847d3e4bc0b3ac9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d56d76a62da4ea9d0_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_344718aa0fe8bc57e1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62304f26681122c8fa_fk` | `data_space_id`, `death_record_id` | [hospital.death_records](04-hospital.md#hospital-death_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ccc27733a54f516623_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_54f3694a4fa2a3e3cc_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_558829ba501020138e_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3512507350732c90dd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_69edfeeef7f59a3504_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_9bf1ded4479159cb76_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_1948bf745e16160171_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ae1240f676aab26688_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_450b162d8f55a45250_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4dd99c1c6d126fe7b2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a9399d88c2203bdf43_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_eb731ed394417a0833_ix` | `data_space_id`, `death_record_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: death_record_id |
| `p_24ade5d8f52e15e448_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_628ebfa5d07ba92bc1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="supply-sterile_set_items"></a>

## `supply.sterile_set_items`

One physical/product item included in an exact set composition

**Ownership:** business. **Coverage:** C16. **Specification wave:** W3. **Registered public-ID kind:** `SSSI`. **Typed context owner:** yes.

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
| `quantity` | `numeric(24,8)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `included_from` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `removed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_item_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `set_id` | `uuid` | R | `supply.sterile_sets`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `device_unit_id` | `uuid` | O | `supply.device_units`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `product_id` | `uuid` | O | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals supply.sterile_set_items; immutable. |
| `unit_code_version_id` | `uuid` | R | Pinned code family supply_sterile_set_items_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6ee61615e9e02ace3e_ck` — primary key: id
- `p_e84a4d2e1bf45cd5b2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6d3c16e47f3c4cf06e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b1afd5fc24d7f62ea4_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_db13e4468526f80bbf_ck` — guard: CODE: unit_code belongs to supply_sterile_set_items_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0a80ef0f97b7588e94_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7defc91652f92421f9_ck` — guard: Procedure actual event cannot be created by booking alone. Set item/unit belongs to exact set composition; cycle release evidence required before claiming processed release. Issued/used/returned quantities and custody stay distinct.
- `p_63c4710a3d4fcd62e1_ck` — check: reference_kind_key = 'supply.sterile_set_items'
- `p_b013b50c31535699c2_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family supply_sterile_set_items_unit_code; no caller-controlled family.
- `p_d3cf0091bb37bb8ff9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f00120d896d90f3deb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6610e3ced9b74a7c51_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_799de27d4456a067e9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da7cde75d288f6b145_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9547a4b0f9f15e865b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a2b3ea5c00906f322d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_660e966af13fc762f7_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_60fc4738933dabecf9_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3110609a0df3f4b10d_ck` — check: included_from is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e692739559eefc1b73_ck` — check: removed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ec47aa3a64f9eba6a4_ck` — check: source_item_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b1b0f10785da9b9aa6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a91a87b34e180cd41_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_acaadb9f001f65d7f0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f82e9dc53782d3c291_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_183528443032f6f735_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_69f84163e0173889c7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_239ca8c038087b08e7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1a6ddd466a43050a60_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5376307ad888e4ac0a_fk` | `data_space_id`, `set_id` | [supply.sterile_sets](04-hospital.md#supply-sterile_sets) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fd2f9f1a29ae8f985c_fk` | `data_space_id`, `device_unit_id` | [supply.device_units](05-diagnostics.md#supply-device_units) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1592f0d08aba3902c_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8b5fe2e4f72da9e6b8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_855b241fa5f9428bbc_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_bdea1b643d54d46c1e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a3dea03dbba464cfd8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8c91111b3b414a65fa_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_966cb4894fd445a924_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c0d17ca39ae5b8ed07_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5f73fea00a86799ca2_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ea835799d2fa37f218_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3e2124d150c3c38983_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3cc9d8875c79f581ad_ix` | `data_space_id`, `set_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: set_id |
| `p_6315ea441b45458b0c_ix` | `data_space_id`, `device_unit_id`, `id` | false | device_unit_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: device_unit_id |
| `p_86411b289e50a49d78_ix` | `data_space_id`, `product_id`, `id` | false | product_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_4df6089f30698725a4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="hospital-census_observations"></a>

## `hospital.census_observations`

One point-in-time census of an explicitly defined population, distinct from declared capacity or inferred occupancy

**Ownership:** business. **Coverage:** C13. **Specification wave:** W3. **Registered public-ID kind:** `HCO1`. **Typed context owner:** yes.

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
| `census_date` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `population_definition_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `observed_count` | `bigint` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_scope` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `missingness_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `definition_version_id` | `uuid` | O | `analytics.metric_definition_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals hospital.census_observations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7d44d09fd498ff7b4d_ck` — primary key: id
- `p_8e0b00e54844f44ff9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ff4ab86afcd0e241c5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_74b68156bde1195418_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5e9373604489f5ebaa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_32936ed841d1e4dc7d_ck` — guard: Administrative allocation is not occupancy. Lock affected bed/stay for active occupancy changes; one configured exclusive bed has at most one current occupant, actual movement links same stay. Capacity kind and census population are never interchangeable.
- `p_39b1dd3a185f849cdf_ck` — check: reference_kind_key = 'hospital.census_observations'
- `p_87439a2eaa4f5b80a5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9e4b8bfce238ddc92e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0d51826b323e2db3ea_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_081496e7bc43cc51e2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32fd78381ae73a48c8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_690b293cb7eda0b3b4_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_10b96ec982a7fe2d05_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_895fb422ac1358cef1_ck` — check: observed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f38dc59df29be595b9_ck` — check: census_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_949aad1f1f590e5a15_ck` — check: population_definition_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1fdb4a9f74e589c150_ck` — check: source_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1a326c5847db34a13b_ck` — check: missingness_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_545ecd6b8c6e0f5675_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51e60bf53cda18c6b5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_97fe8180a5cd87f20e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cc03311888e498f5b2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b80e116903f7ff060b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_969fe298cb3fcc6fc0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a3f9bc2f27ec065105_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_84f890f3bcda89e320_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7dfeaf01bbd8277a5_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb9286c84deaa6e760_fk` | `data_space_id`, `definition_version_id` | [analytics.metric_definition_versions](10-platform.md#analytics-metric_definition_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2678475bc8711d3690_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_61f391dff848633d3e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d121c8de898143cbf1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5368d5183cb6d58803_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a2d24a2619f60f02f1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bd025219a21665b45f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_34ec27d41b4846dc85_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c8583e237812cdeeb4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0a3a8c6709285a8fb2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_03736afc8585730b71_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_afbe9a8136da95cfd7_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_bdfa098cf9ba7284d8_ix` | `data_space_id`, `definition_version_id`, `id` | false | definition_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: definition_version_id |
| `p_67def7265f7649fc68_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_5b849b277dfead35b8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
