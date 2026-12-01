# Patient Access — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [patient.patient_records](#patient-patient_records) — A particular issuer-local patient registration and recorded particulars.
- [patient.patient_related_persons](#patient-patient_related_persons) — Purpose-specific patient/booker/helper/emergency/financial association, not an authority grant.
- [patient.patient_particulars](#patient-patient_particulars) — Optional additional source-labelled particulars within a local registration, not a second patient master.
- [scheduling.service_sessions](#scheduling-service_sessions) — Dated offered service availability, not a patient booking.
- [scheduling.session_offer_links](#scheduling-session_offer_links) — Optional exact association from existing service_session to a service offer.
- [scheduling.appointment_requests](#scheduling-appointment_requests) — Requested care before confirmed arrangement.
- [scheduling.appointments](#scheduling-appointments) — An actual or revised patient arrangement, not attendance.
- [scheduling.attendances](#scheduling-attendances) — Actual arrival/check-in occasion separate from care.
- [scheduling.appointment_session_links](#scheduling-appointment_session_links) — Intended service/session context for an arrangement.
- [scheduling.appointment_attendance_links](#scheduling-appointment_attendance_links) — Actual supported appointment-to-arrival association.
- [patient.registration_revisions](#patient-registration_revisions) — Immutable typed current/historical snapshot of local registration particulars, not an independent patient.
- [scheduling.appointment_date_preferences](#scheduling-appointment_date_preferences) — Ranked requested dates without treating them as confirmed slots.
- [identity.source_associations](#identity-source_associations) — Physical mapping of source_association; canonical business meaning remains in docs/domains/clinical-care/dictionary/people-and-access.md
- [coordination.communications](#coordination-communications) — Physical mapping of communication; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md
- [coordination.follow_up_items](#coordination-follow_up_items) — Physical mapping of follow_up_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [coordination.handoff_records](#coordination-handoff_records) — Physical mapping of handoff_record; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [coordination.follow_up_plan_item_links](#coordination-follow_up_plan_item_links) — Physical mapping of follow_up_plan_item_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md
- [patient.identity_review_cases](#patient-identity_review_cases) — One uncertain match or suspected duplicate review
- [patient.particular_change_requests](#patient-particular_change_requests) — One source-attributed proposed local correction
- [patient.identifier_associations](#patient-identifier_associations) — One accepted source-reference association, not a global identity assertion
- [patient.communication_preferences](#patient-communication_preferences) — One purpose/channel/recipient preference period
- [scheduling.resource_calendars](#scheduling-resource_calendars) — One schedulable service/location/staff context
- [scheduling.availability_intervals](#scheduling-availability_intervals) — One offered or unavailable interval with original local-time context
- [scheduling.reservations](#scheduling-reservations) — One requested or accepted reservation against a resource
- [scheduling.booking_changes](#scheduling-booking_changes) — One cancellation/reschedule/source-confirmation event
- [scheduling.queue_definitions](#scheduling-queue_definitions) — One site/service/counter routing queue
- [scheduling.queue_entries](#scheduling-queue_entries) — One attendance/request participation in one queue
- [scheduling.queue_events](#scheduling-queue_events) — One recorded call, skip, redirect or leave event
- [coordination.work_items](#coordination-work_items) — One specific responsibility/next action independent of the underlying record state
- [coordination.assignment_events](#coordination-assignment_events) — One work-item allocation, acceptance, cover or release event
- [coordination.blocker_links](#coordination-blocker_links) — One blocker with exact clearing evidence and resolution
- [coordination.conversations](#coordination-conversations) — One purpose-scoped conversation context
- [coordination.messages](#coordination-messages) — One attributed message or immutable correction
- [coordination.message_audiences](#coordination-message_audiences) — One message recipient/capacity and effective disclosure basis
- [coordination.message_attachments](#coordination-message_attachments) — One message-to-evidence association with a separately checked audience
- [coordination.work_queues](#coordination-work_queues) — Business-owned module/team queue; membership does not grant record authority
- [coordination.queue_memberships](#coordination-queue_memberships) — One actor allocation eligibility period in a work queue, not a capability grant

<a id="patient-patient_records"></a>

## `patient.patient_records`

A particular issuer-local patient registration and recorded particulars.

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PAT`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `issuing_facility_id` | `uuid` | R | `organisation.facilities`; No additional requiredness condition; preserve actual source meaning. |
| `person_id` | `uuid` | C | `identity.persons`; Optional: do not require a global person for provisional care. |
| `identity_state_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `identity_state_code_version_id` | `uuid` | R | Version of identity_state vocabulary; paired nullability, published or pinned valid historic version |
| `local_reference` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `reference_kind` | `text` | C | Required with local_reference; UHID/IP/CR are not interchangeable. |
| `recorded_name` | `text` | C | Required if known; otherwise identity_description. |
| `identity_description` | `text` | C | Required when no recorded name known. |
| `date_of_birth` | `date` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_value` | `numeric` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_unit_code` | `text` | C | Required with reported_age_value. |
| `reported_age_unit_code_version_id` | `uuid` | C | Version of age_unit vocabulary; paired nullability, published or pinned valid historic version |
| `age_as_of_date` | `date` | C | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. |
| `age_source_text` | `text` | C | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. |
| `current_revision_id` | `uuid` | R | `patient.registration_revisions`; Exact same-registration snapshot of current tuple |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.patient_records; immutable. |
| `reference_kind_version_id` | `uuid` | C | Pinned code family patient_patient_records_reference_kind; code and version either both present or both null. |

### Constraints and transactional guards

- `p_cf14182358d42100c5_ck` — primary key: id
- `p_eefb7c8f4129f98644_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4f1fab2e0ec8a2d4c9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_66138e7e9fe50f330f_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_9326018b11a704b2f1_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_edc4e2b5b1675fb55c_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_1e26edb810a0ec90e1_ck` — check: (identity_state_code IS NULL) = (identity_state_code_version_id IS NULL)
- `p_26a0a7286595fec46a_ck` — check: (reported_age_unit_code IS NULL) = (reported_age_unit_code_version_id IS NULL)
- `p_e71d0df5681492c1de_ck` — check: btrim(public_id) <> empty string
- `p_43d918ea09c8fa62f0_ck` — check: btrim(identity_state_code) <> empty string
- `p_d593dd9daf03d05267_ck` — check: reported_age_value IS NULL OR reported_age_value >= 0; no invented medical upper-age threshold
- `p_48f00319c5e1314c6a_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_d864322d91e9c7d8a6_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_9ab75dafa3832af008_ck` — check: date_of_birth IS NULL OR isfinite(date_of_birth); unknown/open uses null, not infinity
- `p_fe85b7bc3ace883dce_ck` — check: reported_age_value IS NULL OR value is finite (exclude NaN and +/-Infinity)
- `p_b0022e98060dcbd117_ck` — check: age_as_of_date IS NULL OR isfinite(age_as_of_date); unknown/open uses null, not infinity
- `p_36cc9332d824df15bd_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6c0ee2a09203a1a988_ck` — guard: CODE: identity_state_code belongs to identity_state at identity_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1e465fbae161ca1cc6_ck` — guard: CODE: reported_age_unit_code belongs to age_unit at reported_age_unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_48f9bd20f056c5593c_ck` — guard: CODE: reference_kind belongs to patient_patient_records_reference_kind at reference_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e63dac7c43a2fa7734_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_a75672edd3ef75c88b_ck` — check: reference_kind_key = 'patient.patient_records'
- `p_9315b8ab8ed11580a7_ck` — guard: Code identity_state_code and identity_state_code_version_id either both null or same published family identity_state; no caller-controlled family.
- `p_5e18bddabc5a104460_ck` — guard: Code reported_age_unit_code and reported_age_unit_code_version_id either both null or same published family age_unit; no caller-controlled family.
- `p_47a4f29703ac94f398_ck` — guard: Code reference_kind and reference_kind_version_id either both null or same published family patient_patient_records_reference_kind; no caller-controlled family.
- `p_7e2adf17518cfa961a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_418eb045f67104f98d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0e292131fb920fef8a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_add7ca9be827e7a1d1_ck` — check: identity_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f7e71fe69bd8b3737_ck` — check: local_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_07affef29c21eb7c4d_ck` — check: reference_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17c15e62121669e7c8_ck` — check: recorded_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2e497f84e88cdde59_ck` — check: identity_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60fec03ea8ada950ce_ck` — check: date_of_birth is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_625e41ee8c6a8a862c_ck` — check: reported_age_value is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_4503e00adaf1340a92_ck` — check: reported_age_unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_504a0fb5713488b303_ck` — check: age_as_of_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eb988c418506be6f4e_ck` — check: age_source_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b9fec0338dc22352f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_868b9b6960f07d368d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_70a3c5b755ff51ab2d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f17381b95389b1283d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0569923109f7c383d3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0d149c90eb85f75f77_fk` | `data_space_id`, `issuing_facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8bd6559b910883551d_fk` | `data_space_id`, `person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80efb047d6cb4519dd_fk` | `data_space_id`, `current_revision_id` | [patient.registration_revisions](02-patient-access.md#patient-registration_revisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d225ca260acb16dbcd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_089b635b374e19c2e2_fk` | `identity_state_code_version_id`, `identity_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_251fca946e6c9122be_fk` | `reported_age_unit_code_version_id`, `reported_age_unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1ed212447342642372_fk` | `reference_kind_version_id`, `reference_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_429c9ad3e67b9c1a94_fk` | `data_space_id`, `id`, `current_revision_id` | [patient.registration_revisions](02-patient-access.md#patient-registration_revisions) (`data_space_id`, `patient_record_id`, `id`) | covered by declared referencing/prefix/unique index or reviewed PK-owner composite |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d4c63848e09aafccc0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fdaa3af2d56d9a240d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_47c818ddbf64b9b010_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0e29721a151e799ac3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_cc3f44012661098c66_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1f0ac4c535d3fd92bb_ix` | `data_space_id`, `issuing_facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: issuing_facility_id |
| `p_1a7b1a646aa53d912d_ix` | `data_space_id`, `person_id`, `id` | false | person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: person_id |
| `p_eea6b2b23bdca1e324_ix` | `data_space_id`, `current_revision_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: current_revision_id |
| `p_5405c6c10ba10b6c5c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_560ac39369b1960c3b_ix` | `data_space_id`, `issuing_facility_id`, `reference_kind`, `local_reference` | true | local_reference IS NOT NULL AND reference_kind IS NOT NULL | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-patient_related_persons"></a>

## `patient.patient_related_persons`

Purpose-specific patient/booker/helper/emergency/financial association, not an authority grant.

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PRE`. **Typed context owner:** yes.

**Canonical input:** [contact-and-identifier-dictionary.md](../../../../domains/patient-access/contact-and-identifier-dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `patient_record_id` | `uuid` | R | `patient.patient_records`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `related_person_id` | `uuid` | C | `identity.persons`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_person_label` | `text` | C | Required if no related_person_id; no fake person. |
| `relationship_purpose_code` | `text` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `relationship_purpose_code_version_id` | `uuid` | R | Version of patient_relationship_purpose vocabulary; paired nullability, published or pinned valid historic version |
| `stated_relationship` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `contact_use_id` | `uuid` | C | `identity.contact_uses`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_from_on` | `date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_until_on` | `date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `association_limits` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.patient_related_persons; immutable. |

### Constraints and transactional guards

- `p_671aeeeb251ca90dc5_ck` — primary key: id
- `p_f68f2657af002785fe_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_bb9cbc1d34f9d776be_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_869dd24da7d055139d_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_ce8a6350d63e486403_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_bd388a057f499e0436_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_e8ab6c49c0b8114187_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_776582008f2cd8a455_ck` — check: (relationship_purpose_code IS NULL) = (relationship_purpose_code_version_id IS NULL)
- `p_f164ba665dfa832d85_ck` — check: btrim(public_id) <> empty string
- `p_952e35bef275a8b470_ck` — check: btrim(record_origin_code) <> empty string
- `p_98d14beb8177b59e8a_ck` — check: btrim(relationship_purpose_code) <> empty string
- `p_e7ad04dd49bb2bdfe7_ck` — check: effective_until_on IS NULL OR effective_from_on IS NULL OR effective_until_on >= effective_from_on
- `p_3de40fb7ba50c0cc16_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_0a8f671e2532c2f406_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_83d8ee383e96f7eb1b_ck` — check: effective_from_on IS NULL OR isfinite(effective_from_on); unknown/open uses null, not infinity
- `p_43717fc3a15cb17698_ck` — check: effective_until_on IS NULL OR isfinite(effective_until_on); unknown/open uses null, not infinity
- `p_6e2fe877f02aec3be8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_deb5fbc95a9765d83f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0657a0bb90a1ca48e9_ck` — guard: CODE: relationship_purpose_code belongs to patient_relationship_purpose at relationship_purpose_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_81bd9aec98dd200e6f_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_155bea7a701bda7ebf_ck` — check: reference_kind_key = 'patient.patient_related_persons'
- `p_2d5e08d8ebb71c1fad_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_54c728d522af90ba9e_ck` — guard: Code relationship_purpose_code and relationship_purpose_code_version_id either both null or same published family patient_relationship_purpose; no caller-controlled family.
- `p_8eaef2154cad6c0573_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1d317ffc4a1bffce65_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4a9ef98e9f4d23f6c3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00821f4050f26931fa_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_405d48d535486df26e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f1e8cecd41ff0714ba_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c2a1a33dfba7faf3bc_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cdc689b5360b5ea47_ck` — check: source_person_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1637a2d3788febb4a8_ck` — check: relationship_purpose_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6698d9fe0a3e749b03_ck` — check: stated_relationship is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_290067cb8b9b30b9ff_ck` — check: effective_from_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_58947dc8a112c22c68_ck` — check: effective_until_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b10745a5eae2089cba_ck` — check: association_limits is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b08a7232d46d5b0996_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e66f1a7fc3c3bb109e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fcbb1a146ac4f82b46_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe90b8988450413c62_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e054bd40d75c60458_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4e2221db5a96ad3c91_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_88aec0648fffe549e7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0ad058b06305ca406_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0fbd38cf535a5c373b_fk` | `data_space_id`, `related_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f82690683d694096de_fk` | `data_space_id`, `contact_use_id` | [identity.contact_uses](01-foundation.md#identity-contact_uses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_40832ecca3127d9d14_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5c25a8ca9ea3d4f7ff_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fc7d0c7db0855e98d8_fk` | `relationship_purpose_code_version_id`, `relationship_purpose_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4ac45bf9bf2b37cba6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d7b0f7de9f06652f02_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3ac7526dc2b9756303_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d592fe361f03880e82_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_824753630d2ac1e906_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_cf0e7df04b21819a8c_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_536fa20e5bdf9bd98b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a2a2f90fb2628dbc3b_ix` | `data_space_id`, `related_person_id`, `id` | false | related_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: related_person_id |
| `p_3cd74f534c9febd7bf_ix` | `data_space_id`, `contact_use_id`, `id` | false | contact_use_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_use_id |
| `p_62c7fd923035b037cf_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_84b25192c4d673cb0c_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-patient_particulars"></a>

## `patient.patient_particulars`

Optional additional source-labelled particulars within a local registration, not a second patient master.

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PPA`. **Typed context owner:** yes.

**Canonical input:** [contact-and-identifier-dictionary.md](../../../../domains/patient-access/contact-and-identifier-dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `patient_record_id` | `uuid` | R | `patient.patient_records`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `preferred_name` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_sex_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_gender_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `preferred_language_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `communication_assistance_note` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `recorded_as_of_on` | `date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `supersedes_particulars_id` | `uuid` | C | `patient.patient_particulars`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.patient_particulars; immutable. |

### Constraints and transactional guards

- `p_6660f3a8b93121798c_ck` — primary key: id
- `p_8ad2bdac65634496ab_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7a8765e39e7c7c1757_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a81e98683f696e27d7_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_9f4653054d3a21b2c0_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_a1f0ac322432e50e3d_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_87bc2a0a2dccb57a1b_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_1d5695c2adb7b157aa_ck` — check: btrim(public_id) <> empty string
- `p_080b37c9403027b483_ck` — check: btrim(record_origin_code) <> empty string
- `p_48d5768718e0e7f0ca_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_2c64334efce0c126ef_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_326d98bd557254cc78_ck` — check: recorded_as_of_on IS NULL OR isfinite(recorded_as_of_on); unknown/open uses null, not infinity
- `p_e986cceb7fd29b74ab_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_deae52cfeaf01aa2da_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4a155d8c2b2c908fa3_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_7b3ae0f57244de925e_ck` — check: reference_kind_key = 'patient.patient_particulars'
- `p_8e018cfb90fc34d509_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_364495bcca118bc495_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1a5ee7d342d617aaa5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_05eaeaf4e76304bb6d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d5abafc4a93172a21_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8dc8edc877cddab12_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7e1ec47f8a0890232_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b33f744a4f3d7f0068_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e33f8abff7ef1e7049_ck` — check: preferred_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b8a1e7c7ad7387e825_ck` — check: source_sex_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b456e6aa19fcb1cab_ck` — check: source_gender_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c227d8bca090d1fa18_ck` — check: preferred_language_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70a3508b6c5d070924_ck` — check: communication_assistance_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_765e81dd5c5d719319_ck` — check: recorded_as_of_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8f12e7a6c772c2c906_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_73bd71a47f7b0e81f4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8c32c1b86bb15c36ad_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f86891c4a8a0b7f3e4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35124be3791a86933b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5761ad442ac452da0e_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_71eacd6171f8f6c0f2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_43d7ea33211bb7b2e5_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_13cd0b9b931c4b32f6_fk` | `data_space_id`, `supersedes_particulars_id` | [patient.patient_particulars](02-patient-access.md#patient-patient_particulars) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_46a1f90598c3709f30_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_92ae3f1da574f73e62_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2f4fa6eadd49310027_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1da49cff118f4594bc_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ab4a873c918b9bea95_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_218d63da733e2511f4_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_fab5e3381f6a51148b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d51e57da6ccf65be75_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_f88f141b03ef6fa446_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_77e4ebab86f9451104_ix` | `data_space_id`, `supersedes_particulars_id`, `id` | false | supersedes_particulars_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: supersedes_particulars_id |
| `p_d00a8d7f9ee88ca43d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_624850c54a6df9d0eb_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-service_sessions"></a>

## `scheduling.service_sessions`

Dated offered service availability, not a patient booking.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SES`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `facility_id` | `uuid` | R | `organisation.facilities`; No additional requiredness condition; preserve actual source meaning. |
| `site_id` | `uuid` | C | `organisation.sites`; No additional requiredness condition; preserve actual source meaning. |
| `service_description` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_start_at` | `timestamptz(6)` | C | Use scheduled_local_date if only a date is known. |
| `scheduled_end_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_local_date` | `date` | C | Require exact start or date, not invented midnight. |
| `availability_note` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.service_sessions; immutable. |

### Constraints and transactional guards

- `p_2b3c65583931ac6cd3_ck` — primary key: id
- `p_c3da5f4eba92fe9025_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_2faa91975aa8fa3ce2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2d39cd6d2f8f519de3_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_0db6957f61167c31ea_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_2f77f850fcff4a6159_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_50c2566903bcf2170c_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_17183840b416b5c705_ck` — check: btrim(public_id) <> empty string
- `p_9e77bb422243a57808_ck` — check: btrim(record_origin_code) <> empty string
- `p_ae11d0141652d14f91_ck` — check: btrim(service_description) <> empty string
- `p_a5b98014b69d8603e9_ck` — check: scheduled_end_at IS NULL OR scheduled_start_at IS NULL OR scheduled_end_at >= scheduled_start_at
- `p_7e2daf9c3040adcac1_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_9540a1d53463569cd1_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_42bfd244b72397d1ae_ck` — check: scheduled_start_at IS NULL OR isfinite(scheduled_start_at); unknown/open uses null, not infinity
- `p_ae5fa6bf3d50c0bceb_ck` — check: scheduled_end_at IS NULL OR isfinite(scheduled_end_at); unknown/open uses null, not infinity
- `p_60895447b8a1ea204b_ck` — check: scheduled_local_date IS NULL OR isfinite(scheduled_local_date); unknown/open uses null, not infinity
- `p_bba7b8920f7e1fdab6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d580a4e341fdb07998_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fcd133c70e22d7bd86_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_9b2895f615c30b6961_ck` — check: reference_kind_key = 'scheduling.service_sessions'
- `p_58bcf75605841f7af5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e7518d9e11ec691905_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ed29ea7caffe75a18e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_367ac9947a6d5f9ba2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8d3a4f0d79cb82725_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3198297092a7a3be3a_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c82c43cbc17da970a5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c29dea750510a37a36_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_972c95dad650b8f81d_ck` — check: service_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dead2e611c5998c7eb_ck` — check: scheduled_start_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_46a0edb0ea335ae9b0_ck` — check: scheduled_end_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_176751f284e03ed857_ck` — check: scheduled_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fcf80c35180f3ccbbc_ck` — check: availability_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d0dfa450fa32afef6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f9163544fa614b62be_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3e3163ae10b84eeee0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7affb4f0bf2e43d949_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ff373ee199ed004fe7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0cba9fc55f4ffd24a_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_88965ec8e6208d69b1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_24cd8b5e48cd3f1120_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_04118a6ec507411625_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0954041031fa64b5af_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f348526239ed0d8292_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_383379e7bf72ead5f0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f260ab84ea3d26e690_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_80e72bcceffb4890e0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c9beb8ad424b52d7c5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_31c2d8a23317b9709f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7cfb58a65cd7702f78_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_1c78af36c5d4f16077_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4d4d52ddabaf142bf0_ix` | `data_space_id`, `facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_9dd42779790b126beb_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_dbf484dae3679672b7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-session_offer_links"></a>

## `scheduling.session_offer_links`

Optional exact association from existing service_session to a service offer.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SOL`. **Typed context owner:** yes.

**Canonical input:** [dictionary.md](../../../../domains/organisation/dictionary.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `service_session_id` | `uuid` | R | `scheduling.service_sessions`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `service_offer_id` | `uuid` | R | `organisation.service_offers`; No extra condition; preserve actual source/uncertainty and record rule below. |
| `association_basis` | `text` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `intended_scope_note` | `text` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.session_offer_links; immutable. |

### Constraints and transactional guards

- `p_9c9d6cc42524f5d1be_ck` — primary key: id
- `p_c3be98ce598b518e65_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_cca5381d486add6928_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5d2f02e3dd38c62eaf_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_a7b355cde0a645c7a6_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_23e6534f8d581dc802_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_7ad7e4af354c10d628_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_ec4c96faa2e1947c47_ck` — check: btrim(public_id) <> empty string
- `p_ac9a2d551c7f6c77f7_ck` — check: btrim(record_origin_code) <> empty string
- `p_b8f1f712f3ef1db5bb_ck` — check: btrim(association_basis) <> empty string
- `p_a6cc977fb3c30c0289_ck` — check: btrim(intended_scope_note) <> empty string
- `p_4c50e8810e8983de03_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_c9554054c4d56ee9e4_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_2b0d8ff50a88b39856_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6bb414390f1d9e3257_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_34ab3cfda5630ee823_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_802ef1be7f87f6275e_ck` — check: reference_kind_key = 'scheduling.session_offer_links'
- `p_7c8eedd0db69a96f71_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0f2f6ef54429fee18a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6ca1a6f4316b2031de_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6ebb75468a966339bc_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5e2eb1305721c86df_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb16a85dc6b1822b2e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7829063a6b5a72a9f9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1860b16a70d6e03e3e_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2288223703f39a44f0_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87ceba8bdd7a5e47f4_ck` — check: intended_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f85911762a44f2a4a6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d12a938812059d523c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_71813f5cd472930ef4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af65b6029b8e25a384_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12370ca6ddd125476a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_13dfe9fd2eb331837a_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_835a37dbbd92cb9645_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1fde66a71717ba26f0_fk` | `data_space_id`, `service_session_id` | [scheduling.service_sessions](02-patient-access.md#scheduling-service_sessions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c8b84ddf1a12806f5d_fk` | `data_space_id`, `service_offer_id` | [organisation.service_offers](01-foundation.md#organisation-service_offers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d0a5431fa68a6cf12c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b4991cc441ae921423_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_36fbcc97de24937e4a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_f5316b068b5bf31dbb_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_346355512a6b414659_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_396924f00d78a9148d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6a960a759824639c2f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_08044b3ad68ff9d988_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_84d84df96b9dd387a5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4f8f78fe1873628304_ix` | `data_space_id`, `service_offer_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: service_offer_id |
| `p_e2a709d4964d3da8bf_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_cdebf2797ef0a08297_ix` | `data_space_id`, `service_session_id`, `service_offer_id` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-appointment_requests"></a>

## `scheduling.appointment_requests`

Requested care before confirmed arrangement.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `APQ`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `requested_facility_id` | `uuid` | C | `organisation.facilities`; No additional requiredness condition; preserve actual source meaning. |
| `requested_service` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `requested_person_id` | `uuid` | C | `identity.persons`; No additional requiredness condition; preserve actual source meaning. |
| `requester_name` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `requester_person_id` | `uuid` | C | `identity.persons`; No additional requiredness condition; preserve actual source meaning. |
| `request_channel_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `request_channel_code_version_id` | `uuid` | R | Version of request_channel vocabulary; paired nullability, published or pinned valid historic version |
| `requested_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.appointment_requests; immutable. |

### Constraints and transactional guards

- `p_f63596d6b76bcbc842_ck` — primary key: id
- `p_83bcf87352fbb41a22_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a63d12cffab67e40a9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7161742afb0ee5fb9c_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_99ccfc8f6c18d0b118_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_03a79ef52cde6f0d0d_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_096b73a63d7c3b5c8e_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_3455af0c5b56d570e7_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_2fc69368b17219684e_ck` — check: (request_channel_code IS NULL) = (request_channel_code_version_id IS NULL)
- `p_73b1fd0447fc37cbb9_ck` — check: btrim(public_id) <> empty string
- `p_10c5404bd6ec3d480e_ck` — check: btrim(subject_basis_code) <> empty string
- `p_b00c7788a5f42f17b3_ck` — check: btrim(record_origin_code) <> empty string
- `p_0dd2426115cfa5e4c7_ck` — check: btrim(requested_service) <> empty string
- `p_15701edf00259afe3c_ck` — check: btrim(request_channel_code) <> empty string
- `p_e8a55b93d001f83014_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_0be69622b49cebb3a5_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_ddf7383e048ec29631_ck` — check: requested_at IS NULL OR isfinite(requested_at); unknown/open uses null, not infinity
- `p_843b3a084e448c464b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cf8e802d406c4c9b83_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3e984f7e6103500c71_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fdd78d1d343aa7432b_ck` — guard: CODE: request_channel_code belongs to request_channel at request_channel_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8c3853029c80a73cb3_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_72ddcf5cf176a65bdf_ck` — check: reference_kind_key = 'scheduling.appointment_requests'
- `p_145d61558c001c8154_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_fa15601ea13ed6067b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2b8bb79e3e4ad1ea79_ck` — guard: Code request_channel_code and request_channel_code_version_id either both null or same published family request_channel; no caller-controlled family.
- `p_1a1b403d49f684d887_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b8327d75a6feae614a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6464e57e1cedbdf091_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53b0400dc4caf7c74d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab0c2b444af2f67ded_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9855730ed7e6ca43d2_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20308519d348861005_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5cf1436a01889f9970_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b170cf844a3f8e6128_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f056e0681aba979a90_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f3e569a8e53bd98135_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00ca1f07b5cb38487f_ck` — check: requested_service is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_62cb29cd53be0fd8cf_ck` — check: requester_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_635a754e161271bb67_ck` — check: request_channel_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51d6bdf42a34f47706_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ad453afab95940226_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_830b055e55a9346302_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_50ce3eb8297217ecae_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0445492399ad0f2310_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_397de065e53eb0274e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af94098ba117a36051_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_979633e052b60b6279_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a53ac9a3fb4b3bc382_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f5b0e97f76aa77fd55_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30caae2fc91aaedc5c_fk` | `data_space_id`, `requested_facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_acdf06cc4cb6a7d3c3_fk` | `data_space_id`, `requested_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e0fc35f3a913a09629_fk` | `data_space_id`, `requester_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1dc9ba4c4171af5712_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a60a2f63827cbcb67d_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_865e1cc169ba670ee3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_598a59c1625b60e6d6_fk` | `request_channel_code_version_id`, `request_channel_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9278e99dbd91e8a1e2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_25cda0c16db8cd8130_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_53ac04bb664df79f02_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_afae214fa5ca313512_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5f11c13c3ef5c81a18_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c2e95ffd70ead3b9e3_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_ab8ef0b41425207f4c_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_04529fa827e8ff99b5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_daf5dbbbc28284f51d_ix` | `data_space_id`, `requested_facility_id`, `id` | false | requested_facility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: requested_facility_id |
| `p_8336aac309fb2ba3bd_ix` | `data_space_id`, `requested_person_id`, `id` | false | requested_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: requested_person_id |
| `p_674cf43d0933adcbc6_ix` | `data_space_id`, `requester_person_id`, `id` | false | requester_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: requester_person_id |
| `p_03398af857bdf7edfc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_9de3b69411aaef55c0_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-appointments"></a>

## `scheduling.appointments`

An actual or revised patient arrangement, not attendance.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `APT`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `appointment_request_id` | `uuid` | C | `scheduling.appointment_requests`; No additional requiredness condition; preserve actual source meaning. |
| `prior_appointment_id` | `uuid` | C | `scheduling.appointments`; No additional requiredness condition; preserve actual source meaning. |
| `arrangement_state_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `arrangement_state_code_version_id` | `uuid` | R | Version of arrangement_state vocabulary; paired nullability, published or pinned valid historic version |
| `scheduled_start_at` | `timestamptz(6)` | C | Required only for a source arrangement actually specifying an exact start; confirmed source can instead have actual date/session timing or original source_timing_text. Do not manufacture an instant. |
| `scheduled_end_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_local_date` | `date` | C | Required for a confirmed date-only arrangement only when its actual date is supplied and no exact start is recorded. Confirmed source with only supported session timing or source_timing_text does not require a fabricated date. |
| `change_reason` | `text` | C | Required for changed/cancelled where actually known; original source uncertainty retained. |
| `confirmation_evidence` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `intended_service_description` | `text` | C | For confirmed source require supported service-session scope, this source description or source_arrangement_note explicitly preserving what is known/unknown. |
| `intended_site_description` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_arrangement_note` | `text` | C | Required when a confirmed source has no supported service-session or meaningful intended-service description; must preserve actual source uncertainty, not fabricate missing service/site. |
| `source_timing_text` | `text` | C | Required for source-confirmed arrangement without an actual exact start/date or supported session timing. A source-confirmed label does not establish an exact locally bookable slot. |
| `scheduled_person_id` | `uuid` | C | `identity.persons`; Arranged clinician when actually known; not the requested doctor or actual performer |
| `scheduled_service_offer_id` | `uuid` | C | `organisation.service_offers`; Known agreed service offer; source-only arrangements can retain text |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.appointments; immutable. |

### Constraints and transactional guards

- `p_1cd76939e7e2683ade_ck` — primary key: id
- `p_b2fdfdbd8c79a6c652_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5aa136265a7e29d7dc_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_58718216cb57109c47_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_7b0f7c9705b1812608_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_daf022cbbcddbfc161_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_57213d16c36c47eb01_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_cf5451031dd5aa5cb0_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_529697d987a5a6f7f8_ck` — check: (arrangement_state_code IS NULL) = (arrangement_state_code_version_id IS NULL)
- `p_e402cd970b4662d158_ck` — check: btrim(public_id) <> empty string
- `p_bc38ca485f6a1ee424_ck` — check: btrim(subject_basis_code) <> empty string
- `p_5a91f019e223d9edbb_ck` — check: btrim(record_origin_code) <> empty string
- `p_06ee2311b52086bd51_ck` — check: btrim(arrangement_state_code) <> empty string
- `p_1ecf1054f75641a8ac_ck` — check: scheduled_end_at IS NULL OR scheduled_start_at IS NULL OR scheduled_end_at >= scheduled_start_at
- `p_8e072f0d29f7b82726_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_e4b7f9cbc8965a83a9_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_30b6720693221f147c_ck` — check: scheduled_start_at IS NULL OR isfinite(scheduled_start_at); unknown/open uses null, not infinity
- `p_b79c03498be38c3315_ck` — check: scheduled_end_at IS NULL OR isfinite(scheduled_end_at); unknown/open uses null, not infinity
- `p_69aeefc7b9d3c32c16_ck` — check: scheduled_local_date IS NULL OR isfinite(scheduled_local_date); unknown/open uses null, not infinity
- `p_20c4d0ec97c51ef805_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_01cb4fa86cb87edc8c_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cc28a90efbd1bf2e37_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8518269c082b3c62ea_ck` — guard: CODE: arrangement_state_code belongs to arrangement_state at arrangement_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_17dd1890c90b1e538c_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_8e557870b78e1e70aa_ck` — check: reference_kind_key = 'scheduling.appointments'
- `p_73e772724883909fda_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_a59fb758e772092083_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_6ceeb84866a981b576_ck` — guard: Code arrangement_state_code and arrangement_state_code_version_id either both null or same published family arrangement_state; no caller-controlled family.
- `p_9fb08e8ddd5a8dd491_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cd296b96cb659d67ca_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0f0f3154d1828f4fa6_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92246f0e846767d8de_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fe12ca7870d55cb5a5_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_128a3d6c7218b03a1f_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f8e5518e4c8206c403_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08c85da0f3165a97c0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e87de91bd950c5f93_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1f0c14bda4aef2e457_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_08f5995dc4e6d3d2eb_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be1cfc1ca33521ad94_ck` — check: arrangement_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9bd7c10009a48ef7d8_ck` — check: scheduled_start_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a42afecc08101ab4d6_ck` — check: scheduled_end_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f123056897ee432bc7_ck` — check: scheduled_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d4b35296980163044a_ck` — check: change_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_14bae9b160809f7c24_ck` — check: confirmation_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d9f6ce0eaabd028c88_ck` — check: intended_service_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e50afe08f9c702e3c_ck` — check: intended_site_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4559586feaeeda7a1a_ck` — check: source_arrangement_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92963c0813c06d4915_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f0aa5787f49ac36b1_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_d55c002d143b15e2ff_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f09507b067b584686a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2883635ae11d272a4e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5678dabd4aec376e83_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b5e5accd717822c26_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2b587e725f74108672_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b84ee6fdb8bbcf79c4_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_77cdb145b17e674355_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_72769463f2f518ec79_fk` | `data_space_id`, `appointment_request_id` | [scheduling.appointment_requests](02-patient-access.md#scheduling-appointment_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_26079f53a0d1cf7f77_fk` | `data_space_id`, `prior_appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f2b7ac6cdcd3e174a7_fk` | `data_space_id`, `scheduled_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1b99b74d4d8245b183_fk` | `data_space_id`, `scheduled_service_offer_id` | [organisation.service_offers](01-foundation.md#organisation-service_offers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d03e7330a41a8eaa91_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bca8005cba5145928f_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0ee00081b5f8cd12c3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9a6581af1c38049dc3_fk` | `arrangement_state_code_version_id`, `arrangement_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_98250aef963c05110e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c006d1de5737cdbd55_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_153d85f11fc5e7be98_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d491ece0350b7fc07a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9a68479dcc68a5f622_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5dc0b62e2b7ef88949_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_7172cf77905205d2f9_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_fdf12311d1036e6d18_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b1c7ab6df12716d7a7_ix` | `data_space_id`, `appointment_request_id`, `id` | false | appointment_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: appointment_request_id |
| `p_cddea9dbe1eaea8230_ix` | `data_space_id`, `prior_appointment_id`, `id` | false | prior_appointment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: prior_appointment_id |
| `p_5c8dedade8831bd688_ix` | `data_space_id`, `scheduled_person_id`, `id` | false | scheduled_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: scheduled_person_id |
| `p_a10cc7ac2525ebb087_ix` | `data_space_id`, `scheduled_service_offer_id`, `id` | false | scheduled_service_offer_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: scheduled_service_offer_id |
| `p_e5e4d2d4ca6d927216_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_fc19000cddcde0b4b7_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-attendances"></a>

## `scheduling.attendances`

Actual arrival/check-in occasion separate from care.

**Ownership:** business. **Coverage:** C07. **Specification wave:** W2. **Registered public-ID kind:** `ATT`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `facility_id` | `uuid` | C | `organisation.facilities`; Required for locally entered attendance; outside source records may lack a resolved local facility but retain provenance and actual source context. |
| `site_id` | `uuid` | C | `organisation.sites`; No additional requiredness condition; preserve actual source meaning. |
| `check_in_at` | `timestamptz(6)` | C | No additional requiredness condition; preserve actual source meaning. |
| `entry_route_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `entry_route_code_version_id` | `uuid` | R | Version of entry_route vocabulary; paired nullability, published or pinned valid historic version |
| `routing_description` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `departure_without_care_note` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.attendances; immutable. |

### Constraints and transactional guards

- `p_1da63629eb700b536d_ck` — primary key: id
- `p_f2381dca55283d9f15_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_21aa7b3b72d2cc129d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5c76e467c965ccb5ee_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_08ccedc5daa7fd18bf_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_02d7aafbb04f012f98_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_bc5ebf74543cf18ced_ck` — check: (subject_basis_code IS NULL) = (subject_basis_code_version_id IS NULL)
- `p_ef74518569f09743b1_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_10874b19d4bea3cd8b_ck` — check: (event_time_kind_code IS NULL) = (event_time_kind_code_version_id IS NULL)
- `p_5a459326a39cac0007_ck` — check: (entry_route_code IS NULL) = (entry_route_code_version_id IS NULL)
- `p_11b35bd0c9b841a87d_ck` — check: btrim(public_id) <> empty string
- `p_1f5d22b3515b161cfc_ck` — check: btrim(subject_basis_code) <> empty string
- `p_19ae938da5cc55087f_ck` — check: btrim(record_origin_code) <> empty string
- `p_34e0f9f84ea7c9eb52_ck` — check: btrim(event_time_kind_code) <> empty string
- `p_651de5b72f722f093b_ck` — check: btrim(entry_route_code) <> empty string
- `p_235ec9a3d4b62e336d_ck` — check: event_ended_at IS NULL OR event_started_at IS NULL OR event_ended_at >= event_started_at
- `p_1baffacf0ed15faa4f_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_219cc39b3653482892_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_c2ff871e539f3c66e8_ck` — check: event_started_at IS NULL OR isfinite(event_started_at); unknown/open uses null, not infinity
- `p_ee81bbb649d13cc108_ck` — check: event_ended_at IS NULL OR isfinite(event_ended_at); unknown/open uses null, not infinity
- `p_553db4f9b5c926d3a5_ck` — check: event_local_date IS NULL OR isfinite(event_local_date); unknown/open uses null, not infinity
- `p_cb06ed2c8d69caacc8_ck` — check: check_in_at IS NULL OR isfinite(check_in_at); unknown/open uses null, not infinity
- `p_e1bad419328e2ea4b1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3f518ba3bef90a3380_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_28432d3bea862f023e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2de70873921033144b_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a16472e40f95a604e4_ck` — guard: CODE: entry_route_code belongs to entry_route at entry_route_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_11f45e7083631b5bc2_ck` — guard: Counter and clinical queue definitions/tokens remain distinct; token uniqueness is per issuer/queue and real service day/session, not global patient identity. Events preserve call/redirect/leave history; reprint creates no attendance.
- `p_6a554798f41d4cf4f0_ck` — check: reference_kind_key = 'scheduling.attendances'
- `p_6e33e8b280b1de0f77_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_d3f2d6e3c39d85fff8_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_522f182bb002ec4623_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_2048f4492fcb3e54dd_ck` — guard: Code entry_route_code and entry_route_code_version_id either both null or same published family entry_route; no caller-controlled family.
- `p_bf9697417384e9915e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_605ead7f5504d012e0_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_16b1c5523cefc4af5a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f9bd8b4ea235dc315d_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c59b651229a8a5bda1_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e855368084c86c7a16_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8c9f76ddc0d4f9c050_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12ba871a98e2cdf231_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_877d5953521a956865_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7aefbb3a519bbef99a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6dfe5baf8f6d65a53_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d340170955f0444465_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f5c1ef875b9fa643be_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_008b8accda62fe6100_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4756b02a0634017583_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_43377d30e2cea2596a_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97c4387b3e940902c2_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ca2a3c18ad58e50636_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27084ef7d19c611c7e_ck` — check: check_in_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4774fb478b8a1ffb19_ck` — check: entry_route_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ba78b8be91666161f_ck` — check: routing_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1e62c63c09bc1bbefa_ck` — check: departure_without_care_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_293088f5d92f1931eb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_453b2366f48d6c14da_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f415040f3521809a7e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_21819e6e8840e53012_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b2764ffbe638ce6e5b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eb3e09c5e9a2be3ecb_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6aa55f1103fe4ab00c_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3086dfcca85c0b7f74_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f8941d03bb51772386_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_005f4930d220b78d6f_fk` | `data_space_id`, `facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9af558f490001159e9_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b50202cf893a7f39da_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6242a8859458224833_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_29868e17927547a36b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_50a1cd11b0137de05d_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_18936a89c0df6101dd_fk` | `entry_route_code_version_id`, `entry_route_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_7ce4e3b74580280e7c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0290339991bd88c730_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_49cb6d792463e6a01c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b88aa05a2fb7c443ab_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2c967cae0e5946ff9a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b629db469cd48f5228_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_6e53604b764599f86d_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_1c7351835eadb29b92_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_65cabe781ecf0e5ab8_ix` | `data_space_id`, `facility_id`, `id` | false | facility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: facility_id |
| `p_bc0bea97f2464a69a8_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_ce469ad3aaa9d5931f_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_d3cd6c2288d03539a1_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-appointment_session_links"></a>

## `scheduling.appointment_session_links`

Intended service/session context for an arrangement.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `ASL`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `appointment_id` | `uuid` | R | `scheduling.appointments`; No additional requiredness condition; preserve actual source meaning. |
| `service_session_id` | `uuid` | R | `scheduling.service_sessions`; No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `intended_scope_note` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.appointment_session_links; immutable. |

### Constraints and transactional guards

- `p_48927e5aaab96ef2a5_ck` — primary key: id
- `p_5bf2dc43806712ba7d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_213e71f578714325ed_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_969b7edf1cd58175c4_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_9f84bc80bff4e6edcd_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_4bff624608ac026b85_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_99e641d4fdb3a02be0_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_28db6af2b34d8ed133_ck` — check: btrim(public_id) <> empty string
- `p_800c87c5ea5d379682_ck` — check: btrim(record_origin_code) <> empty string
- `p_f2c88e7fb447902fd7_ck` — check: btrim(association_basis) <> empty string
- `p_9bb2222f9513feb39c_ck` — check: btrim(intended_scope_note) <> empty string
- `p_5ccb3e9b4dd5efcdbc_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_90d0c674e7c6c022af_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_f78e7a0d0b567cb8c2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_c9d7d262f58b8156aa_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_03536a720775d8d429_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_1a313cc5c2b86165ce_ck` — check: reference_kind_key = 'scheduling.appointment_session_links'
- `p_d5fbd5218e77642767_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_94c412f5782d6173ce_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4eadd9cde5f1bed3f3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_12138ca53ab787fa72_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_994ed20fbc4572f293_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74b06bc9dfdb8a3e08_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d8696d1c9031d1011_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3bdabc4271bd354036_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77707afc16d8c9144f_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c201bc03fcf0388714_ck` — check: intended_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cab8d179cfd3c10e7d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2efc47a68ff6501ca6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e84077c9731f4d46b5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f3560b85095dd18fe_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_619411782d2604df78_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5967fb61dcc9fabf57_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_20971623d51c29e8f4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f63fec819af7e249b6_fk` | `data_space_id`, `appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3568787127356e0f70_fk` | `data_space_id`, `service_session_id` | [scheduling.service_sessions](02-patient-access.md#scheduling-service_sessions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3a424a6a3106d78d6a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_656cf2aea45410e439_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ad1958115112ce30aa_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1a78124d6e9b9d824f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e41dfdb53958022484_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_da2c8fbbeccb9601dd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8e6f662188d7108db1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1646f8623aa940c474_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_4b80608142c0199c60_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c0e96f522fc014ed08_ix` | `data_space_id`, `service_session_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: service_session_id |
| `p_194fc24966db336a53_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_628ddc9b78d47d1cf5_ix` | `data_space_id`, `appointment_id`, `service_session_id` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-appointment_attendance_links"></a>

## `scheduling.appointment_attendance_links`

Actual supported appointment-to-arrival association.

**Ownership:** business. **Coverage:** C07. **Specification wave:** W2. **Registered public-ID kind:** `AAL`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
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
| `appointment_id` | `uuid` | R | `scheduling.appointments`; No additional requiredness condition; preserve actual source meaning. |
| `attendance_id` | `uuid` | R | `scheduling.attendances`; No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `association_result_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `association_result_code_version_id` | `uuid` | R | Version of appointment_attendance_basis vocabulary; paired nullability, published or pinned valid historic version |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.appointment_attendance_links; immutable. |

### Constraints and transactional guards

- `p_53b77c2f5e5cbb40c4_ck` — primary key: id
- `p_c8eadb498682e681b9_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e3a34f57ec81561780_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a61eaf2691e16575a2_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_6dbf2c26bcfc14ea91_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_6a9264fcafcf6edc5f_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_80fe974f2e5b952654_ck` — check: (record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)
- `p_6c66cf6ec184631295_ck` — check: (association_result_code IS NULL) = (association_result_code_version_id IS NULL)
- `p_7d786b50adbb506636_ck` — check: btrim(public_id) <> empty string
- `p_e8634a2fc4914593d5_ck` — check: btrim(record_origin_code) <> empty string
- `p_5ff202c25e021774d2_ck` — check: btrim(association_basis) <> empty string
- `p_7d43114b3e75f68bdd_ck` — check: btrim(association_result_code) <> empty string
- `p_ff83192aac8c603859_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_4082176ac99042ebed_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_bec08089c5360e9418_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_04ea7b3b99b7191aa4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9273d4f1778847ddb5_ck` — guard: CODE: association_result_code belongs to appointment_attendance_basis at association_result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5886b52ad5c62fc916_ck` — guard: Counter and clinical queue definitions/tokens remain distinct; token uniqueness is per issuer/queue and real service day/session, not global patient identity. Events preserve call/redirect/leave history; reprint creates no attendance.
- `p_c150bef619e49f552b_ck` — check: reference_kind_key = 'scheduling.appointment_attendance_links'
- `p_06c8611b870998583b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b920b28851a6dcc1e9_ck` — guard: Code association_result_code and association_result_code_version_id either both null or same published family appointment_attendance_basis; no caller-controlled family.
- `p_f680db053b4f01f381_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a7845a7fa06cf06c25_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b13c9785b98c935322_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_180fa1e6aa07d1aa67_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c68265457fcd5ab256_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90e79b0bf1434d7776_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06cd3bfbd185dc533d_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4a20885167b0c0f5c7_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_104bac3b0af404e0b3_ck` — check: association_result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92cc915e60b5f4c194_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_de1ea94c1e76dba650_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8e1dc21f869afc1d7a_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_90ea4f0dda9dd27e5e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_46c3404a9444ff9eaf_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2233b256a0a9f9906b_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6345107f42b2ccbf85_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_13478f861d12254a6f_fk` | `data_space_id`, `appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_92b29261842689c06f_fk` | `data_space_id`, `attendance_id` | [scheduling.attendances](02-patient-access.md#scheduling-attendances) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d3e9dfe2e32250fbb6_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_68eabac7716c3a32d0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f2fa22f9ee65565024_fk` | `association_result_code_version_id`, `association_result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2b1158ebc1b3be7990_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2b3d84ca25c65f1407_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_6e60292837cf436eb7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_70a862ffa57802f471_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_31721dc7b4a635a086_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_37be18099be5af89b9_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_9f92d754ab6dcde7b6_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e93cc2d611c66b24a9_ix` | `data_space_id`, `attendance_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: attendance_id |
| `p_270f22543bc248cad6_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_07a03f81c7bf49d0c8_ix` | `data_space_id`, `appointment_id`, `attendance_id` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-registration_revisions"></a>

## `patient.registration_revisions`

Immutable typed current/historical snapshot of local registration particulars, not an independent patient.

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PRV`. **Typed context owner:** yes.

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
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Required for business target; null only for explicitly platform-owned record |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Owning local registration |
| `revision_number` | `bigint` | R | Matches parent current row version for each actual change |
| `supersedes_revision_id` | `uuid` | C | `patient.registration_revisions`; Prior revision of same registration |
| `change_reason` | `text` | R | Registration capture/correction source; not a clinical addendum |
| `issuing_facility_id` | `uuid` | R | `organisation.facilities`; No additional requiredness condition; preserve actual source meaning. |
| `person_id` | `uuid` | C | `identity.persons`; Optional: do not require a global person for provisional care. |
| `identity_state_code` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `identity_state_code_version_id` | `uuid` | R | Version of identity_state vocabulary; paired nullability, published or pinned valid historic version |
| `local_reference` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `reference_kind` | `text` | C | Required with local_reference; UHID/IP/CR are not interchangeable. |
| `recorded_name` | `text` | C | Required if known; otherwise identity_description. |
| `identity_description` | `text` | C | Required when no recorded name known. |
| `date_of_birth` | `date` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_value` | `numeric` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_unit_code` | `text` | C | Required with reported_age_value. |
| `reported_age_unit_code_version_id` | `uuid` | C | Version of age_unit vocabulary; paired nullability, published or pinned valid historic version |
| `age_as_of_date` | `date` | C | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. |
| `age_source_text` | `text` | C | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.registration_revisions; immutable. |
| `reference_kind_version_id` | `uuid` | C | Pinned code family patient_registration_revisions_reference_kind; code and version either both present or both null. |

### Constraints and transactional guards

- `p_586d2753dcdf931527_ck` — primary key: id
- `p_3e9d27d3e4cdc1a7f1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b5912ab50aaec1138f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_36499bce78963fa358_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_a324923fd31a1f5e3e_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_e841c104d981a88dab_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_5cc5b1298fe352c895_ck` — check: btrim(public_id) <> empty string
- `p_bb63d27f543af7ca18_ck` — check: btrim(change_reason) <> empty string
- `p_1a044f0486126b45fe_ck` — check: btrim(identity_state_code) <> empty string
- `p_fe3d47d3985dab8140_ck` — check: revision_number > 0
- `p_7570c6955ef106c7af_ck` — check: reported_age_value IS NULL OR reported_age_value >= 0; no invented medical upper-age threshold
- `p_b5565610d56484a1ee_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_b760a34840efce891c_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_bd4681bd81b19bcbeb_ck` — check: date_of_birth IS NULL OR isfinite(date_of_birth); unknown/open uses null, not infinity
- `p_7a41254ed3c6173e5b_ck` — check: reported_age_value IS NULL OR value is finite (exclude NaN and +/-Infinity)
- `p_a6f079a4815431582c_ck` — check: age_as_of_date IS NULL OR isfinite(age_as_of_date); unknown/open uses null, not infinity
- `p_0dfde6e42fc1e114ce_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_86cc513d71682623a1_ck` — guard: CODE: identity_state_code belongs to identity_state at identity_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0335cfd0eb46cf0d22_ck` — guard: CODE: reported_age_unit_code belongs to age_unit at reported_age_unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f23ab082e48911db2a_ck` — guard: CODE: reference_kind belongs to patient_registration_revisions_reference_kind at reference_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fed9a35117f2439f10_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_c18c161b6f34a17d63_ck` — check: reference_kind_key = 'patient.registration_revisions'
- `p_ed86ca40846f6a2186_ck` — guard: Code identity_state_code and identity_state_code_version_id either both null or same published family identity_state; no caller-controlled family.
- `p_5d5af2b5b762e0641f_ck` — guard: Code reported_age_unit_code and reported_age_unit_code_version_id either both null or same published family age_unit; no caller-controlled family.
- `p_3a0f7c644ae7f98380_ck` — guard: Code reference_kind and reference_kind_version_id either both null or same published family patient_registration_revisions_reference_kind; no caller-controlled family.
- `p_18b7dfad6e2795f646_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_47f246476a78defa97_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_49ab20be097b8fb1c4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a76209a6aef6b2a155_ck` — check: change_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb64444c5a0764ede8_ck` — check: identity_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_224119ffb3fdafe010_ck` — check: local_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1205835f95a87b3ee1_ck` — check: reference_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_422239ceafd873749e_ck` — check: recorded_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_77c904e9f669693bbc_ck` — check: identity_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f7446a8e7595a91c01_ck` — check: date_of_birth is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b5ad29dd5ceb91a757_ck` — check: reported_age_value is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_07b534d6d76f2829d0_ck` — check: reported_age_unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_337b09e52093612d0d_ck` — check: age_as_of_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ac1e9014d479576686_ck` — check: age_source_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_860a090b51041d37ea_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f16312986fd9109475_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bf6d8e40d80b637054_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c13998e37d9c8bc87_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c983bd8b1b8d94d729_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bfa234286600858499_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f1571ec125b619c46_fk` | `data_space_id`, `supersedes_revision_id` | [patient.registration_revisions](02-patient-access.md#patient-registration_revisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a292033aaaf0303b79_fk` | `data_space_id`, `issuing_facility_id` | [organisation.facilities](01-foundation.md#organisation-facilities) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ebf1824f8b46cca96f_fk` | `data_space_id`, `person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b6087f223148a2cef5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_17820a30c56decccfe_fk` | `identity_state_code_version_id`, `identity_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_16485de08d12b6f23d_fk` | `reported_age_unit_code_version_id`, `reported_age_unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_89caca3a0a1d1fbe4e_fk` | `reference_kind_version_id`, `reference_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1ab0fbeb6528d17e2c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_5e368da9cd7f2c4a77_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c432a1b5b8e1c1375d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_46f14e22afcf649943_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_fc24bc74729d63b084_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a2e302784308e292a6_ix` | `data_space_id`, `supersedes_revision_id`, `id` | false | supersedes_revision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: supersedes_revision_id |
| `p_aa0518f6a2d29315d8_ix` | `data_space_id`, `issuing_facility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: issuing_facility_id |
| `p_d540ff32c23c40269f_ix` | `data_space_id`, `person_id`, `id` | false | person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: person_id |
| `p_bc0379651d0fad65e4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_ed02a47761298d06c6_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |
| `p_ae9a416c25fb8d1817_ix` | `data_space_id`, `patient_record_id`, `revision_number` | true | none | business uniqueness |
| `p_e7e49b7ae7de271da2_ix` | `data_space_id`, `patient_record_id`, `id` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-appointment_date_preferences"></a>

## `scheduling.appointment_date_preferences`

Ranked requested dates without treating them as confirmed slots.

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `ADP`. **Typed context owner:** yes.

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
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Required for business target; null only for explicitly platform-owned record |
| `appointment_request_id` | `uuid` | R | `scheduling.appointment_requests`; Owning request |
| `preference_rank` | `integer` | R | Positive rank; 1 is the logical preferred_date |
| `preferred_date` | `date` | R | Actual requested civil date; no UTC midnight conversion |
| `preference_note` | `text` | C | Actual preference qualifiers |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.appointment_date_preferences; immutable. |

### Constraints and transactional guards

- `p_12f9f862ea7334040d_ck` — primary key: id
- `p_3aaa7e385989c42057_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_62d85379677527e743_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5ef8b23ae18db567cd_ck` — check: id has UUID version 7 and RFC variant; no nil/default v4 local primary ID
- `p_e37cef660d978af042_ck` — check: public_sequence > 0 AND row_version > 0 AND updated_at >= created_at
- `p_f9f7682a2dbd38b5fc_ck` — guard: public_id exactly formats immutable namespace code + registered table kind + canonical minimum-eight-digit sequence; IDs/creation fields immutable; verified DB actor/time guard mandatory
- `p_7b254c48580536dcb2_ck` — check: btrim(public_id) <> empty string
- `p_0ee304a5c81a8280d7_ck` — check: preference_rank > 0
- `p_f90d2fe4b5a5d07966_ck` — check: created_at IS NULL OR isfinite(created_at); unknown/open uses null, not infinity
- `p_56db57bc9e190542e2_ck` — check: updated_at IS NULL OR isfinite(updated_at); unknown/open uses null, not infinity
- `p_b2eba87e587dfaa011_ck` — check: preferred_date IS NULL OR isfinite(preferred_date); unknown/open uses null, not infinity
- `p_cee02c223e753a9313_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_97eafc0f1be3990446_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_b717c7f56b00574def_ck` — check: reference_kind_key = 'scheduling.appointment_date_preferences'
- `p_3cb13fefbf5036df5b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e707dfa4855c7188d9_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f0aea13c110b5e2a7d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f2d4aa5a2f60b663ee_ck` — check: preferred_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_988ce99284ab8c750f_ck` — check: preference_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fdcc5da6e8d95fba60_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f910e485c86f8cd6ef_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bd1185fea802352b51_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5f3d20d70a8804172a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bbb88e94b1984e44f6_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_56007716b097b5b937_fk` | `data_space_id`, `appointment_request_id` | [scheduling.appointment_requests](02-patient-access.md#scheduling-appointment_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_92216ab5df4c15bb99_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0677a8a539995874a0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_376edafed069dc3c07_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3358b6a7015258b5aa_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_28e5ee370538055c6b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_817ac3855d8e6ae571_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a22e567b7a22c10857_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_37a47442f8256c9171_ix` | `data_space_id`, `appointment_request_id`, `preference_rank` | true | none | business uniqueness |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="identity-source_associations"></a>

## `identity.source_associations`

Physical mapping of source_association; canonical business meaning remains in docs/domains/clinical-care/dictionary/people-and-access.md

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `ISA`. **Typed context owner:** yes.

**Canonical input:** [people-and-access.md](../../../../domains/clinical-care/dictionary/people-and-access.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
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
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Candidate local record being considered. No additional requiredness condition; preserve actual source meaning. |
| `external_subject_ref` | `text` | R | Original subject/record reference being considered. No additional requiredness condition; preserve actual source meaning. |
| `external_subject_issuer` | `text` | R | Original issuer/scope of that reference. No additional requiredness condition; preserve actual source meaning. |
| `association_state_code` | `text` | R | Proposed, checked, uncertain, rejected or superseded assessment. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Actual supporting evidence/basis and uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `reviewer_person_id` | `uuid` | O | `identity.persons`; Known reviewing person; not audit writer by default. No additional requiredness condition; preserve actual source meaning. |
| `reviewed_at` | `timestamptz(6)` | O | Actual check time if known. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals identity.source_associations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `association_state_code_version_id` | `uuid` | R | Pinned code family association_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6193e92b9f1466303a_ck` — primary key: id
- `p_7f85672a9fe6d4c24c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9df66b082c6c2ec8f1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_47c41474097c9201ee_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2fbfb8af2b8e2aaf65_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d2c43eb35fefd45106_ck` — guard: CODE: association_state_code belongs to association_state at association_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_088f49df72860e57c0_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_5d1f74e2e4b312ad12_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_64a9ee7410ba236afa_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_aaf5d86ad6370c34e1_ck` — check: reference_kind_key = 'identity.source_associations'
- `p_51448f53de8d4d495e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7dca29f01cb0e5dd79_ck` — guard: Code association_state_code and association_state_code_version_id either both null or same published family association_state; no caller-controlled family.
- `p_c3efe8bd333a439680_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b42d6fe2dc27512ec_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1b8f80122673d64798_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ad9d88ac7344a9ad6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f3bd1bcdedc09bfc2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc9e838d67da0db638_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a64844004cfa7b7ba2_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12462dfdd1f776c90b_ck` — check: external_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_927cfa0a730247c1d4_ck` — check: external_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c3e41d4a5663b1fb8_ck` — check: association_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_11525f8de0fdfdf8eb_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4348a834b4879621f3_ck` — check: reviewed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_040d6885c019f84dbd_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_770b7269458f565626_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cac286430c3f6dd401_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_59e078b10ca2e51ffc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a83caa66ed7137f9c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c77274b1c399c32747_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6a4d715b27915cecae_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9af2e1d470c6f0fae0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b6f224ed3b392ba373_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4d9fc457f04bee9a0d_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_76bafaf9f75b4b180f_fk` | `data_space_id`, `reviewer_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9c7257932f9b5247af_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f6c03a99aeaab5bca_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b3ecf005ddb381879d_fk` | `association_state_code_version_id`, `association_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c025ff772038db4f2d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4b51852c3bb8cd8cd0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_64f664b97c11d55670_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1f8a4d9e63b7bdc3fb_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_06a2e7daf4228cd187_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f635bc870b0e9ecb09_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b2563d4f942cfb138a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_fc36b11dfa69971aa4_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_1d5039c3957e1e671a_ix` | `data_space_id`, `reviewer_person_id`, `id` | false | reviewer_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reviewer_person_id |
| `p_49fe918ff60ea11f35_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_666b3d0e2ff6ef3537_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-communications"></a>

## `coordination.communications`

Physical mapping of communication; canonical business meaning remains in docs/domains/clinical-care/dictionary/decisions-and-communication.md

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CCC`. **Typed context owner:** yes.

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
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `purpose` | `text` | R | Why this communication exists. No additional requiredness condition; preserve actual source meaning. |
| `intended_recipient` | `text` | R | Who was intended to receive it. No additional requiredness condition; preserve actual source meaning. |
| `channel_code` | `text` | R | Actual channel/source. No additional requiredness condition; preserve actual source meaning. |
| `communication_result_code` | `text` | R | Draft/sent/delivered/acknowledged/failed/unknown documented result. No additional requiredness condition; preserve actual source meaning. |
| `content_summary` | `text` | R | What was communicated, including version/scope. No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact document/version sent if applicable. No additional requiredness condition; preserve actual source meaning. |
| `receipt_evidence` | `text` | C | Actual support for delivery/acknowledgement. Required when asserting such result; no automatic comprehension/acceptance. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.communications; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `channel_code_version_id` | `uuid` | R | Pinned code family communication_channel; code and version either both present or both null. |
| `communication_result_code_version_id` | `uuid` | R | Pinned code family communication_result; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ffda6670cbe4461d8e_ck` — primary key: id
- `p_1e2850e295a118cfb7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7d7e7d051aa568f8b5_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d729c0a5893a1e4e26_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_243331bbbca518702f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bf51824a6cba8a7e81_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_78f5012b497cedef87_ck` — guard: CODE: channel_code belongs to communication_channel at channel_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9a2c724a2514618953_ck` — guard: CODE: communication_result_code belongs to communication_result at communication_result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_69be99440b94c7d832_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_65779c03243b60920d_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_6edc45d9304f79bb17_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_044e701612885a3b0c_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_1072510f089b24d207_ck` — check: reference_kind_key = 'coordination.communications'
- `p_c6b7ebc46374cdccc7_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fea55f52ca24183f66_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_5b0f4d5f060f125609_ck` — guard: Code channel_code and channel_code_version_id either both null or same published family communication_channel; no caller-controlled family.
- `p_324a900bdf3c245e9b_ck` — guard: Code communication_result_code and communication_result_code_version_id either both null or same published family communication_result; no caller-controlled family.
- `p_4e769cfafdda5ef66b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f83b1eec01a08151c4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a2a1a1bb9aaf95ee57_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_12f36b49aa83230ea9_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbfe5fd9f577b47a51_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c989f0e222e544d973_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_031c70e9a612084104_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0d2b8d8d3e6d721426_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb0728260043deeec9_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_82292dcbb93189b4bd_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6885765c7d7f84f8d2_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5e8223b11e5356e899_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf6c8a9ccec081f827_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b0fd2b413c34e4e90_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_328184f0dcdbac8196_ck` — check: purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_91c4acc58f90bc6f5c_ck` — check: intended_recipient is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_898d9897a119c67c4a_ck` — check: channel_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e3aa33f99bed5e7a8_ck` — check: communication_result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82494f72bba6c2fbf4_ck` — check: content_summary is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_013eb291da2e1ad21d_ck` — check: receipt_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73398dce179ec1649d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7fffda48e145081fa5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c2dc1985ca45fc2dc8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4768cdd3ee5903a08e_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee3e1de2dc91ccdbac_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6caf6f8d2cc6b6ef46_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c67b0528750dd493d9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_17bc656df35daccaf1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1c9820fbf00de1330c_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_08aa6f4df8bc4110c4_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1d672377a7f9a1fb73_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ac21307973d7fb157_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0dd59ded48b87353b8_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e4ef30e2e1c0a8b677_fk` | `channel_code_version_id`, `channel_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_67a982a63aa1d9c402_fk` | `communication_result_code_version_id`, `communication_result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c0e2f2cde39d1bf06e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2b76fa00cf45a3bc2f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_46cbda487ff6419aaa_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_695fd44debc8a76faa_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d2655e462b9541d7fb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_91b740d00c38b3a70b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0ce40f7537bc87eff5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_65529c5cf0f6d70c53_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_68003c0341bf55a8aa_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_d3f6d26b0add3839f7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-follow_up_items"></a>

## `coordination.follow_up_items`

Physical mapping of follow_up_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CFUI`. **Typed context owner:** yes.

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
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `proposing_review_id` | `uuid` | O | `clinical.clinical_reviews`; Review that left the item where present. No additional requiredness condition; preserve actual source meaning. |
| `action_description` | `text` | R | Specific unfinished/proposed work. No additional requiredness condition; preserve actual source meaning. |
| `follow_up_state_code` | `text` | R | Proposed/accepted/in-progress/resolved/deferred/cancelled/unknown documented meaning. No additional requiredness condition; preserve actual source meaning. |
| `reason_text` | `text` | R | Why this item exists/remains. No additional requiredness condition; preserve actual source meaning. |
| `maintaining_function` | `text` | R | Last attributed responsible function/source, not a legal ownership conclusion. No additional requiredness condition; preserve actual source meaning. |
| `intended_receiver` | `text` | O | Proposed next receiving function/person. No additional requiredness condition; preserve actual source meaning. |
| `intended_review_on` | `date` | O | Actually stated timing, not inferred urgency. No additional requiredness condition; preserve actual source meaning. |
| `resolution_evidence` | `text` | C | What supports claimed resolution. Required when resolved; money closure alone not sufficient. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.follow_up_items; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `follow_up_state_code_version_id` | `uuid` | R | Pinned code family follow_up_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b10790847f43306028_ck` — primary key: id
- `p_a41343bf04e76d4998_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_83dabaaa2d684bae9c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a2a834133c7bd60d30_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b022c56495524a2500_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fbe0b9d889ea94cb9c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f36dc7e1da49c59ff3_ck` — guard: CODE: follow_up_state_code belongs to follow_up_state at follow_up_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4316629629195e8ffd_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_a165359758733e662e_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_1b3d6ba2fa5b539113_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_1f3d4dc054cd459fda_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_3324f874ca0dfdf4d4_ck` — check: reference_kind_key = 'coordination.follow_up_items'
- `p_b4f9510410fb50d570_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_08a5036cc8da018b80_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2c6150406e235376cc_ck` — guard: Code follow_up_state_code and follow_up_state_code_version_id either both null or same published family follow_up_state; no caller-controlled family.
- `p_c00a31ada7f4febde3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e58c8eb897456a242f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b73f7142ef3f09531d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e78d6a12588b874240_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_93feb0c78d1fbed9d7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd9faffa55f6ce640a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_445bd87058500d9690_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74f9ba04cd1fb6f152_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_883f69025f704f3566_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69b415740f0d7c5b94_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1db87dc1190f777758_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c7a1937928549917e_ck` — check: action_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_673f2d6bc6fe1b49b4_ck` — check: follow_up_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bfe9b6c2a1d929501_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17b7c58acceb267b93_ck` — check: maintaining_function is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbab3e4946ab629200_ck` — check: intended_receiver is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea36761379bee1b9bb_ck` — check: intended_review_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b32ba854d8b9c3da77_ck` — check: resolution_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc8dea6a37d42da437_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d966e01b8d6f544c74_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f372373630a85088bf_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f8d749d3f285cdc78_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7b4f6c1b70fb563f7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4d7d2f6f61262119ba_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aec6019248431cc4d3_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_61c1377bf0c60f29dd_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0810aa3d124992b086_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7da111e29746826429_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1f0e2d1b34f734f0d5_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7e28a77101e278253_fk` | `data_space_id`, `proposing_review_id` | [clinical.clinical_reviews](03-clinical.md#clinical-clinical_reviews) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d9e87f7ce30804a1f3_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19c9f08a9d0181bf4d_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_822a4106c146887c26_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2453d68913807e8905_fk` | `follow_up_state_code_version_id`, `follow_up_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3180ffa8fd3941e47f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4a4705253a41d3a14a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_990137f21888dcd57c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8ce518ff3d10e9436f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1be714515b39e1ca82_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_727ff7afd5bc880c6d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_922a51b2bed0f5be63_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8ac5db86e70652c27b_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_f850564289d493fcd3_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_00df4041408a930376_ix` | `data_space_id`, `proposing_review_id`, `id` | false | proposing_review_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: proposing_review_id |
| `p_511ee04654ee3f703e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_40cfca6ae997f3d3a9_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-handoff_records"></a>

## `coordination.handoff_records`

Physical mapping of handoff_record; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CHR`. **Typed context owner:** yes.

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
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `follow_up_item_id` | `uuid` | R | `coordination.follow_up_items`; Exact remaining action. No additional requiredness condition; preserve actual source meaning. |
| `sending_function` | `text` | R | Who sent/proposed the work as recorded. No additional requiredness condition; preserve actual source meaning. |
| `intended_receiving_function` | `text` | R | Proposed destination. No additional requiredness condition; preserve actual source meaning. |
| `handoff_result_code` | `text` | R | Proposed/sent/received/accepted/declined/unknown; not universal statuses. No additional requiredness condition; preserve actual source meaning. |
| `actual_receiving_function` | `text` | C | Receiver actually evidenced. Required when accepted/declined if known, otherwise source uncertainty note required. |
| `acceptance_evidence` | `text` | C | What supports actual acceptance. Required to label accepted; a sent message is not acceptance. |
| `limitation_note` | `text` | O | Remaining uncertainty or work. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.handoff_records; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `handoff_result_code_version_id` | `uuid` | R | Pinned code family handoff_result; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1c03a3aaed472fafba_ck` — primary key: id
- `p_55a2ab4f8e4636fc54_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3f64350035db6ef0fe_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5aca185a74867c3db7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3d98d0e82663bff0e2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5ed5ce6408f9004c1c_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c2c86bbbfc1aea4a27_ck` — guard: CODE: handoff_result_code belongs to handoff_result at handoff_result_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4933efdd013c45ea94_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_ef4a28c0acef02ab1f_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3c9214d40302c4b394_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_5223865d32757f2a11_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_3ac201e0ea88cb16c1_ck` — check: reference_kind_key = 'coordination.handoff_records'
- `p_a2729a0b6a5448c672_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9c56f677e42b021a79_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_996e0983a2801ad227_ck` — guard: Code handoff_result_code and handoff_result_code_version_id either both null or same published family handoff_result; no caller-controlled family.
- `p_86c8f27e4f35105ae8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_eb0723b51b42d4eff1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d9bffaa3488b2a176b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6212889343037e7fcd_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f0c397c87727938e25_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_680eaf4907f7e50bb4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b04c17b9d50fc4c57e_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e08a56672bac368109_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b51e0b9f94a0847bb_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_45a4da71e953acf153_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc835659b844c6d5c3_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1a9683a9a40795ac7e_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_faa936012c52aff24d_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b633bd00fa6a0a003_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1aec93eeec290a2d3_ck` — check: sending_function is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3ca2b1c359846ea26c_ck` — check: intended_receiving_function is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_446a5af6bc214d8791_ck` — check: handoff_result_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_65be26e284f66bfa13_ck` — check: actual_receiving_function is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2baac7843316bd2558_ck` — check: acceptance_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f7734aafe200dddbb_ck` — check: limitation_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_31f41b31a648691064_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a639931742dc16d68_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6a58701ac3c106472b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_646d724a1b2f893646_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b062ac95ecb7be5dab_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb11dcee42b26505ae_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4380bcde7e37b1e8a4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_06733855e6d646ac68_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_503d2950753ff546ac_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_40158b6257dfddc87e_fk` | `data_space_id`, `follow_up_item_id` | [coordination.follow_up_items](02-patient-access.md#coordination-follow_up_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6c08de24754d7689b5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_10a1e7637fe7d63b58_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2e3554e9368fddd33d_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_21812f5bfcc180965a_fk` | `handoff_result_code_version_id`, `handoff_result_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5031b05dc960cde801_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c97f920439627b3e00_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_691d1853c8c964ee90_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_df40d6b7a0130cd2ac_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_528c0df48db0605d9d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7258877d7f0984b9de_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c777ad2c1e75eed573_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ec149a0283067b03e8_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_b49bbbe61bbfb4532e_ix` | `data_space_id`, `follow_up_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: follow_up_item_id |
| `p_cc348c27b02c37edef_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-follow_up_plan_item_links"></a>

## `coordination.follow_up_plan_item_links`

Physical mapping of follow_up_plan_item_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/plans-and-work.md

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CFUPI`. **Typed context owner:** yes.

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
| `follow_up_item_id` | `uuid` | R | `coordination.follow_up_items`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `uuid` | R | `clinical.plan_item_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `remaining_scope_note` | `text` | R | Which intended work remains and its actual decision basis. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.follow_up_plan_item_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_d97218f0720288232b_ck` — primary key: id
- `p_dad008caf4c2b8637a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_89baf8d1a9a9a1c1ab_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1e31b63bf1c373702a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1b78fece5f8f076380_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6371cb996b97abf6a0_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_13730f267582691796_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_6c460ca50411382757_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_9fd8d57b53ca922bc2_ck` — check: reference_kind_key = 'coordination.follow_up_plan_item_links'
- `p_8c0f28fd7d52e32db0_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e35b3cba01257da62c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_55afedee5d67c3dda5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_627fc885dbe3c3b38f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8e2d4492685ac74a2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da64e702ab1aaec0c5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fabd44a11f11d3d175_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a6e3a4bfc76e573f06_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_68aff0fc9f4c95b449_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e7564a74d3f89cd09_ck` — check: remaining_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e6b82062cfc3d7046_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e261e50a036a41ae08_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e71ea1e973552d715_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22ef6629f64411fedb_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25caab3d3096ac5c5f_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3805f3e3b5c5006bf7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ec21fb9bf95bc33a40_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f12c7d25d5621c7ca6_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b59900140835d6ac7b_fk` | `data_space_id`, `follow_up_item_id` | [coordination.follow_up_items](02-patient-access.md#coordination-follow_up_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a20c96fab280b5a88c_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d5ba3bcd77f53e64ff_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_197b3f093f1eec8f1e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2ff460cabf060a46f2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_75295fdd0b4bdc9b3c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_aa0da5e6e0b55fe23f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b202ec0d932229e236_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_dd2fea2daae3aa1d4f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b394c2540c7947ce09_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_42c6d08d3c2e3eb9b5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c5768f7b25e9b4eaad_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_ba120abb9652d2751c_ix` | `data_space_id`, `follow_up_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: follow_up_item_id |
| `p_6c50eb09f559dad52c_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_dd1094ea09307eb4b3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-identity_review_cases"></a>

## `patient.identity_review_cases`

One uncertain match or suspected duplicate review

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PIRC`. **Typed context owner:** yes.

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
| `review_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `original_particulars_summary` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `match_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `other_patient_record_id` | `uuid` | O | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.identity_review_cases; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_915bee6f8694bb6af6_ck` — primary key: id
- `p_3558b6010f516cae02_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8b5dba90b4ea4df1f3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5f53832d1c91b97188_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_dc7fd54a92c1b8c5dd_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cda822eeb26941b975_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_69568045b0570a9711_ck` — check: reference_kind_key = 'patient.identity_review_cases'
- `p_74db8910daf846967e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_937a347cb15780001b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_58a9b0202392251ee7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b5f7052358d5f65dc7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9ca373fa5b33ecc06d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd9c8312a5450e75b3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97c6b4fe627b2d5cc4_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d5c86802ba11ace87_ck` — check: review_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bddb5a057846df668b_ck` — check: original_particulars_summary is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e0d2bc19df5e4471c_ck` — check: match_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_09bf56e026d5bbddf5_ck` — check: resolution_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d43684a60f0e419226_ck` — check: resolved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1e8e468ce7af97b0f0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61e33d8f655bd7a660_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_286ac27041364f862e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_50eaf9735cfc1ba3b4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84f6c0a079c2d34c56_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ef163b32e53a3ca8be_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5be2790d31bb66ba82_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1b74b3c994e4fd9df1_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ae23bf85b5c88f5d01_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3db53cfd344a72fc65_fk` | `data_space_id`, `other_patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2d978e38a2c3b7269f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fe6d8784472bf6bbb1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_24e5def2e374a6997c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3894eed5a8820a87dc_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3be533e80ac4aec122_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a6754b9a9276e313bd_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_4f7cb29f956736db73_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a74440e150b041d0be_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5ce77db7bd84fecbdf_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_67fdc92ce271fd6b69_ix` | `data_space_id`, `other_patient_record_id`, `id` | false | other_patient_record_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: other_patient_record_id |
| `p_a1b24223a42cc580ae_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_893217f89d25040912_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-particular_change_requests"></a>

## `patient.particular_change_requests`

One source-attributed proposed local correction

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PPCR`. **Typed context owner:** yes.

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
| `change_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplied_value_summary` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `previous_revision` | `bigint` | O | Positive exact expected local material revision; source-only old labels stay in evidence, not a coerced integer. |
| `requested_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_request_id` | `uuid` | O | `iam.authority_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.particular_change_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_f66d95dfa9f634776c_ck` — primary key: id
- `p_510ec6b133fb4de3f1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_72532ffbc508cb135e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1e14d91dd76695ef0a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_d28bfb4aa1965be8c4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1aefb6f05e2f77b728_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_923ae2d7905ef7ec1c_ck` — check: reference_kind_key = 'patient.particular_change_requests'
- `p_df5706bd98ca514e74_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2f9b69276036eae456_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c1511522649364d3d4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d86918d9499ad551db_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f3d95fbf6e5ee34347_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7cf3ccd676f9184fd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ac6a8298c9c15faf2_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_78e128d0e4d11c46ba_ck` — check: change_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81d76b9cc49369eb50_ck` — check: supplied_value_summary is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_333acaae4428ce90ed_ck` — check: requested_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5822e5be32f39585f0_ck` — check: decision_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5070ae4fd6aa1db703_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b53b577c7fe4f174a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f88d210fec309516d6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7661f08caa85eab34_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a441c3d017d6b3f51b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_738a0c0785a5ca7456_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_35232d5af4edc0ed74_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb9958fc2315a3cfa0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c037a46ccabd514de7_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_031c94ff09d494e1cf_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_61f6de6869de946121_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_16fd553ee47ab15fc8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_404896b23d50472b7b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6589c29932c15dd85c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d739c275ab976423a1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_dcc63b3d8917e67f78_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_075ec4c8bdf60a93f9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_7d882388173c21c051_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5828c16b253be9f83c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1afa3810986bbb1e34_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a117743a1bbb23dfe3_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_00d333656d3587796e_ix` | `data_space_id`, `authority_request_id`, `id` | false | authority_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_9d70d2c72701c70000_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_29d8f1e24bcd2a7735_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-identifier_associations"></a>

## `patient.identifier_associations`

One accepted source-reference association, not a global identity assertion

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PIA`. **Typed context owner:** yes.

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
| `association_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `confidence_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `issuer_identifier_id` | `uuid` | R | `identity.issuer_identifiers`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.identifier_associations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b4f6e179b29797b020_ck` — primary key: id
- `p_3259dd5ed74695673e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_fe9e6e31559ee524dd_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_26ac45ce078d081577_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7a25e4f36afeb03441_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7a8163b60acbc18be8_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_652d6f74dbfeba1660_ck` — check: reference_kind_key = 'patient.identifier_associations'
- `p_fb76f4183cae0e9044_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f37f196ba2a1df04f9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f334920b318c011aff_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fde842818e460279a2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e4d0cb39c37c006ad_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d0027172604a53a46_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b639759a47b89fa13_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_41efe000b0738b5d6e_ck` — check: association_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_752c9a64dba1c0db7d_ck` — check: issuer_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9fae2512ff87f3a8e8_ck` — check: confidence_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ac79d1282e0a10f43_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_83da5fbabfc38ef616_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9cdca984af3562cb21_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d699e983cb1ced2840_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_52367032c3b69fd3a7_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_84d4cb422bcc36e645_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_902eab14bdb977d532_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6cc43e0165bc70e0f8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_382429cb40e6efdfea_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_151ab7024d49da4abe_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2df846d8dd724207c8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_311d89a5192aeb5651_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_531d8e0977276d795b_fk` | `data_space_id`, `issuer_identifier_id` | [identity.issuer_identifiers](01-foundation.md#identity-issuer_identifiers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8e0531c745e509ad9f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_42bee966c33b50ae26_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_eb0257ebbab9b85851_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1a389276f4eb4d28d0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_524a9e02230db59f58_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3c025014f10e6889ce_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a43b67cc44be056e8f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3e88e3adb8a0f595b1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a7de9e59b6ad9acc2a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_77d0ef0961ded94046_ix` | `data_space_id`, `issuer_identifier_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: issuer_identifier_id |
| `p_f1213f9c0a77be13e4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_8a1e10d33ab1e0784f_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="patient-communication_preferences"></a>

## `patient.communication_preferences`

One purpose/channel/recipient preference period

**Ownership:** business. **Coverage:** C05. **Specification wave:** W2. **Registered public-ID kind:** `PCP`. **Typed context owner:** yes.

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
| `channel_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `preference_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `contact_use_id` | `uuid` | O | `identity.contact_uses`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals patient.communication_preferences; immutable. |
| `channel_code_version_id` | `uuid` | R | Pinned code family patient_communication_preferences_channel_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_77bc35b0194480e3a0_ck` — primary key: id
- `p_3f4575a49c2f439bea_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_254477af5ccbc6d15b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8bddde84457dfa4338_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6d288c026dbfb378da_ck` — guard: CODE: channel_code belongs to patient_communication_preferences_channel_code at channel_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bca7c130d1678cf11c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_688b7cbcb76296dfa0_ck` — guard: Source identifiers are scoped to issuer; shared values are not unique identities. Change requests bind original patient revision; accepted correction produces a new revision and does not rewrite downstream signed facts.
- `p_382eebd023b4081192_ck` — check: reference_kind_key = 'patient.communication_preferences'
- `p_646c42f21b7bad7a52_ck` — guard: Code channel_code and channel_code_version_id either both null or same published family patient_communication_preferences_channel_code; no caller-controlled family.
- `p_9a09827cd720fdb7e5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_94589285bba737247e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_060a8e602141d667bb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f4bf53bb99e454f86a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a93cb48722cc0a83c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb78fd6d80d8c53eb0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c13ed133ac585e5a9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06782842332bd71a22_ck` — check: communication_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a538defb5ffc7ae2f4_ck` — check: channel_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa3a9dfe9b3d9659ea_ck` — check: preference_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_130e78a1432defa683_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e9faa878f553a24708_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_90cf7f66a2c8ce6848_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_383ecc515ee71171fd_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da88f051fe9d66a187_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ce4291e851e5c3c3cd_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7800bee185cccd14ff_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b6e54cb4bc63aa51a7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5e22a49b89296d82b8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7ffb77d5853107c2db_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0b1f1e2b2a7b4b2484_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7903a430d6ff7f4c9f_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0699ee5d2b4ec009cc_fk` | `data_space_id`, `contact_use_id` | [identity.contact_uses](01-foundation.md#identity-contact_uses) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_07e419c0294d3ad3e5_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2659295cc78f2bbd36_fk` | `channel_code_version_id`, `channel_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3a9e3776d7613660a6_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c79759dcb9ed125929_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a83dff2ad15570a57c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_518c6d3d3ee24a7024_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2f56960ec2d64c5363_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3d189fe77a28034c84_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_13ad5825fe14244ed2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_41fdffc3916a5989bb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_37166091403ff8659c_ix` | `data_space_id`, `contact_use_id`, `id` | false | contact_use_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: contact_use_id |
| `p_1fbbe724fdd3280459_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_47933831a461d35f69_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-resource_calendars"></a>

## `scheduling.resource_calendars`

One schedulable service/location/staff context

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SRC`. **Typed context owner:** yes.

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
| `resource_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `time_zone` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scheduling_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | O | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `assignment_id` | `uuid` | O | `organisation.work_assignments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.resource_calendars; immutable. |
| `resource_kind_version_id` | `uuid` | R | Pinned code family scheduling_resource_calendars_resource_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8185ecb5665d9ef982_ck` — primary key: id
- `p_8fd16b9dea117eb97a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_85a815c2cb56ccc732_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7e2925d04f6ffbd63b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ac988b2fb548bcab35_ck` — guard: CODE: resource_kind belongs to scheduling_resource_calendars_resource_kind at resource_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5945f03f8601a5b5b0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_15d56b8a8232a420e9_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_58b776561e5066f083_ck` — check: reference_kind_key = 'scheduling.resource_calendars'
- `p_3bf0da20d636638ad0_ck` — guard: Code resource_kind and resource_kind_version_id either both null or same published family scheduling_resource_calendars_resource_kind; no caller-controlled family.
- `p_571ddbf61315a738c5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a4feb6470d8aaf1885_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2dd0ab8bc8c0acff42_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_799d91c0e997e53aae_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da20b44d546739fdd5_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_883859b42056ab0d87_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71bbf56aaa51c5b5a0_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5f8f5252a858f8704c_ck` — check: resource_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c225616a01b9e59ff5_ck` — check: time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1797f61a677d2c75a1_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d73261421cab1d889_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5af3e18ab711825014_ck` — check: scheduling_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c790788808af2b9554_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ea1c51a8998bd8f3b_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4996a4e84afdc41982_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e1faa21258c1173e6b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4785d0d9d90eebdc82_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_21bc3fdb3d6050cb69_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3a9e3bd8262386f598_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad666716a11dd1984e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6519a66e4f716b78b8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_382dde6fb2ef8e64c7_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_70b2aeb9ca71a72b4f_fk` | `data_space_id`, `assignment_id` | [organisation.work_assignments](01-foundation.md#organisation-work_assignments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_699005e2b2d7f5deea_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_18408c9681123d6a6a_fk` | `resource_kind_version_id`, `resource_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d3cb472b3a081b89e3_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2b06a554c909d53ae5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0b5ff0d1bcdc8d2b47_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d91a0a97f5c87d0ab0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9da541e95f5a8433c7_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_35b68de2ed687b9fe3_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_fad78c611549607c74_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8947dc1a74dcb05cad_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_48f95a220c510f56d8_ix` | `data_space_id`, `site_id`, `id` | false | site_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_f195ba834949c83660_ix` | `data_space_id`, `assignment_id`, `id` | false | assignment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: assignment_id |
| `p_071c1dfec812c36f91_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-availability_intervals"></a>

## `scheduling.availability_intervals`

One offered or unavailable interval with original local-time context

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SAI`. **Typed context owner:** yes.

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
| `interval_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `starts_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ends_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `local_date` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_time_zone` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `exception_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `calendar_id` | `uuid` | R | `scheduling.resource_calendars`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.availability_intervals; immutable. |
| `interval_kind_version_id` | `uuid` | R | Pinned code family scheduling_availability_intervals_interval_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3681e11f073584d269_ck` — primary key: id
- `p_bd90f7904730b183f2_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4b936d9fab332ff3b7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2df5a29deda586ac70_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2d008cd380ed11d7d0_ck` — guard: CODE: interval_kind belongs to scheduling_availability_intervals_interval_kind at interval_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_451cfa86fc25b2fa75_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5f333d2190c84b7c77_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_e94b54904bf45c4a79_ck` — check: reference_kind_key = 'scheduling.availability_intervals'
- `p_81465635ae1f4adca8_ck` — guard: Code interval_kind and interval_kind_version_id either both null or same published family scheduling_availability_intervals_interval_kind; no caller-controlled family.
- `p_7b1aa04d3c7fe2edd5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_12d28d7d676f8cb9c8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e28af4033fd8c3bb7e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a5638d3bf0f43440a3_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0fbceabd8a1a03aed6_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_129c19abbe5ac090dd_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b5175a5310c29601f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_04f4f8dfb204f170d9_ck` — check: interval_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6cd993d2f24d6a79d5_ck` — check: starts_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a2094adc9ca22270f4_ck` — check: ends_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6cb06108f5ebe66f0f_ck` — check: local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f6dd5c722c9fe32a05_ck` — check: source_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73138e01929167dfdd_ck` — check: exception_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d0228f2fd818c6b4a5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1133f5ba1193220a32_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df594a7c43e5d5ba50_ck` — check: If both known, ends_at > starts_at for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_bd18a551ccedb8b39a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_71142504a249662aa2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_090e74c41a9a51b08a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ffe5dd3e8f75a8592e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b7ed0ddcfe49d499e5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5b46eb2d3298519f2f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_decacb49d59e6ddc06_fk` | `data_space_id`, `calendar_id` | [scheduling.resource_calendars](02-patient-access.md#scheduling-resource_calendars) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6f9b157f24c7461c1a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12d5e299337ae5f0db_fk` | `interval_kind_version_id`, `interval_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d857d9e45039289c68_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_199235c2a3c09d7be0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_43c4bfff98a61b98de_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_344f0d72d15d349e24_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_be3e1fbd582f65dfe7_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9ed0bbbe1a3ecc1201_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d13835e08e0e3ecb72_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a71ca03874510f2933_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2278e22a5e7928c23e_ix` | `data_space_id`, `calendar_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: calendar_id |
| `p_d06739e57113bb8724_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-reservations"></a>

## `scheduling.reservations`

One requested or accepted reservation against a resource

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SRR`. **Typed context owner:** yes.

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
| `reservation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `starts_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `ends_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reservation_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `calendar_id` | `uuid` | R | `scheduling.resource_calendars`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `appointment_id` | `uuid` | O | `scheduling.appointments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.reservations; immutable. |
| `unit_code_version_id` | `uuid` | C | Pinned code family scheduling_reservations_unit_code; code and version either both present or both null. |
| `reservation_state_version_id` | `uuid` | C | Pinned code family scheduling_reservations_reservation_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_61e2c1bd21e890039f_ck` — primary key: id
- `p_d0e178f5b5b6f4db92_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_53a110084191930be6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_274aed4ddd86672a98_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_003cf7b06b8c6d56fb_ck` — guard: CODE: unit_code belongs to scheduling_reservations_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3311c0fbcc207116fa_ck` — guard: CODE: reservation_state belongs to scheduling_reservations_reservation_state at reservation_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2c6cc497aaff991817_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ee0a5036a83a00c2bf_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_030e897231f95acd48_ck` — check: reference_kind_key = 'scheduling.reservations'
- `p_a745593ab85c7c7cc0_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family scheduling_reservations_unit_code; no caller-controlled family.
- `p_9456f38747ef1142b9_ck` — guard: Code reservation_state and reservation_state_version_id either both null or same published family scheduling_reservations_reservation_state; no caller-controlled family.
- `p_77f347cad5b86997ac_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f2e4bd0d4b6da2f396_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0002c23109cef1cf3e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5130e4b8e8ec53df48_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b96e71e747fb7d7a1a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db14eeb7746221a101_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_00742bb0e189449261_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_53e77815aefb2a06c4_ck` — check: reservation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a44d55cab4e65843a_ck` — check: starts_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1c9b7bdedb87739c9c_ck` — check: ends_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_344280e7ecb02f85c8_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_2d9049004d48422fd7_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb903e43c03c9e426f_ck` — check: reservation_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b05a92944614f0e29_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6af243b3b8f6f739d9_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d443302aacf93f1fc_ck` — check: If both known, ends_at > starts_at for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_37db868802b9d5e628_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9b6bfcf00f6fa61fbb_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ff82a91c7b2b17070_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0bde4abd40561632a0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22509d2be9d9a8dc9a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2bbf82e9712504504d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_afa68015d9ab55b424_fk` | `data_space_id`, `calendar_id` | [scheduling.resource_calendars](02-patient-access.md#scheduling-resource_calendars) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09203c3c8df476596b_fk` | `data_space_id`, `appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_563c7167c6c6668af4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_087e8b481bd0a2896e_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_333150ad64ef0fe28b_fk` | `reservation_state_version_id`, `reservation_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a1adf289c321c498f8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a5172aa8b67b9372c5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fb0a82030135efff86_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c162f2966d0a9208b5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7201682ccf297d673b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2ea56f1fd6577d1d19_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_865030425a1f644a78_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8c7be6e64b4caf1d4e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4b28a7ee71a1b02ac2_ix` | `data_space_id`, `calendar_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: calendar_id |
| `p_b6249d689ad1161fbd_ix` | `data_space_id`, `appointment_id`, `id` | false | appointment_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: appointment_id |
| `p_6c8e4f5cf0bbf093e2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-booking_changes"></a>

## `scheduling.booking_changes`

One cancellation/reschedule/source-confirmation event

**Ownership:** business. **Coverage:** C06. **Specification wave:** W2. **Registered public-ID kind:** `SBC`. **Typed context owner:** yes.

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
| `change_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `original_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revised_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `appointment_id` | `uuid` | R | `scheduling.appointments`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.booking_changes; immutable. |
| `change_kind_version_id` | `uuid` | R | Pinned code family scheduling_booking_changes_change_kind; code and version either both present or both null. |
| `reason_code_version_id` | `uuid` | C | Pinned code family scheduling_booking_changes_reason_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_70e6a94ea44b67553f_ck` — primary key: id
- `p_8530c0d172d06fafce_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a72d367261e99e8cdf_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_e8299a0b0085ccefa1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_37fae3a070a13edec7_ck` — guard: CODE: change_kind belongs to scheduling_booking_changes_change_kind at change_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7911c51f62f5e42925_ck` — guard: CODE: reason_code belongs to scheduling_booking_changes_reason_code at reason_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e9467b27e7accd708a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7650f1224f25bc7f28_ck` — guard: Reservation intervals are nonempty exact known instants before local activation; overlapping accepted exclusive-resource reservations are prohibited under the capacity contract, with stable resource locking. Unknown source arrangement stays descriptive, not a fake local booking.
- `p_69494e147b17542d5e_ck` — check: reference_kind_key = 'scheduling.booking_changes'
- `p_9711608ad866c53978_ck` — guard: Code change_kind and change_kind_version_id either both null or same published family scheduling_booking_changes_change_kind; no caller-controlled family.
- `p_26292dc2fab50ac763_ck` — guard: Code reason_code and reason_code_version_id either both null or same published family scheduling_booking_changes_reason_code; no caller-controlled family.
- `p_0c60256729f364b6e2_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2ef846b078ddced6e3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8bd9037d9dc9d07045_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f81c9fbb8e5f54e704_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c3c6c6798207d727f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b205658e7f5edc4ae0_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfc971d6485e3354b1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dac0a1dc0bf08e4dde_ck` — check: change_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a7035458f086462d9_ck` — check: original_timing_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbb956ce6a55beff7d_ck` — check: revised_timing_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ff55e6c0bb75c6dbd_ck` — check: reason_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac4cb48334de86c229_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2b5d489315300daa4_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9fd3c7c3aa3cf8229_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_891ad9a404cfa023e7_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d692777bb4be95931b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_879e1784db4dbf809b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3261575111ab90d8a8_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_71c960dabaf1404bf2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_26296c606192654e7a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dd88cc5585572b556d_fk` | `data_space_id`, `appointment_id` | [scheduling.appointments](02-patient-access.md#scheduling-appointments) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_96cefd30d61b2773b5_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_637094e4e07e82080e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_19eab3c8261fbef59d_fk` | `change_kind_version_id`, `change_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_14062916aabf642512_fk` | `reason_code_version_id`, `reason_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d46eedb6ecd321d6bf_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_29e2d698abf4505584_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b262ad11cb9af5a60f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_23c36106c45fab70c4_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_28481ce6e8e6019885_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2602fe3d6fdbfeeadb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a21b3f88a0b6708b6c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_07cd55c78f61fbbeb5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_63536b153f8e6f520c_ix` | `data_space_id`, `appointment_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: appointment_id |
| `p_6237eb90e271a32a72_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_7386fb6edefc98c1b5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-queue_definitions"></a>

## `scheduling.queue_definitions`

One site/service/counter routing queue

**Ownership:** business. **Coverage:** C07. **Specification wave:** W2. **Registered public-ID kind:** `SQD`. **Typed context owner:** yes.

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
| `queue_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `token_issuer_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `active_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `site_id` | `uuid` | R | `organisation.sites`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `service_offer_id` | `uuid` | O | `organisation.service_offers`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.queue_definitions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_764819250adaf2a1d2_ck` — primary key: id
- `p_8091244b62cc5d4f2e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f5a7b2dd887ccfe02c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_194c0c9392683866c3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2293cc0d056a51093e_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e33353861567f129c0_ck` — guard: Counter and clinical queue definitions/tokens remain distinct; token uniqueness is per issuer/queue and real service day/session, not global patient identity. Events preserve call/redirect/leave history; reprint creates no attendance.
- `p_8868a952726c2622d9_ck` — check: reference_kind_key = 'scheduling.queue_definitions'
- `p_9632141e89cae9a686_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_63cd4ebcadfaea8d70_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c027278858c51209e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6219763cbfef373086_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6375e981fe83c52701_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d397bdc72e212650d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1e047bb4214d1f7fe_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cf237f5b28e9f2fcb_ck` — check: queue_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2118f91240a1a01fe9_ck` — check: token_issuer_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2d4ed9be8e5704f099_ck` — check: active_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ef0564f224d9662703_ck` — check: active_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3fa1d46ac769cd1320_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8226d00ac8a5d9f4c1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ce072fe08f512148f0_ck` — check: If both known, active_until > active_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_85fcafae61cbaa622c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_37f713dc89f9f4a46c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_509225cb161f3adc66_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_17aa044a4349cf2cf3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_230e0df03e4257bd13_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_872ade3a36a3d16c1b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_69117154ddb166d3f5_fk` | `data_space_id`, `site_id` | [organisation.sites](01-foundation.md#organisation-sites) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_880da5857987016ae8_fk` | `data_space_id`, `service_offer_id` | [organisation.service_offers](01-foundation.md#organisation-service_offers) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0969b92efc8bc0960d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_634b310355126bd74e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f36ce64e984d9d9305_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_30d75a67bc3d746929_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_08eec4d116ce32ae1a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_94c4904f1907bbb4df_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3ee93ef6ad7c8d58bc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7133d1899c05b48188_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_c9338c9008d1aead0f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_d3c15439c1861d98c8_ix` | `data_space_id`, `site_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: site_id |
| `p_383916b82f15b66fcd_ix` | `data_space_id`, `service_offer_id`, `id` | false | service_offer_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_offer_id |
| `p_4bbed876cdacbfac22_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-queue_entries"></a>

## `scheduling.queue_entries`

One attendance/request participation in one queue

**Ownership:** business. **Coverage:** C07. **Specification wave:** W2. **Registered public-ID kind:** `SQE`. **Typed context owner:** yes.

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
| `token_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `entered_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_priority_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `current_routing_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `queue_id` | `uuid` | R | `scheduling.queue_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `attendance_id` | `uuid` | R | `scheduling.attendances`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.queue_entries; immutable. |
| `current_routing_state_version_id` | `uuid` | C | Pinned code family scheduling_queue_entries_current_routing_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4c8493d3617c7fc5ac_ck` — primary key: id
- `p_b9d141b647b01bc2bd_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0c942cbd0e1de6dc5b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_501abb4a888ad56f31_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1ccee85cd20ba6a6ea_ck` — guard: CODE: current_routing_state belongs to scheduling_queue_entries_current_routing_state at current_routing_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_95ef83f92419eeca9c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c5f7f1f614d458aff4_ck` — guard: Counter and clinical queue definitions/tokens remain distinct; token uniqueness is per issuer/queue and real service day/session, not global patient identity. Events preserve call/redirect/leave history; reprint creates no attendance.
- `p_89ba93bff6223852e0_ck` — check: reference_kind_key = 'scheduling.queue_entries'
- `p_1c512b9f93ef58659c_ck` — guard: Code current_routing_state and current_routing_state_version_id either both null or same published family scheduling_queue_entries_current_routing_state; no caller-controlled family.
- `p_fad284093205b48dd4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_69cf882e04e1d91922_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e3d1529947c0a289be_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3bb8fb143a2b583462_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3a8f49d3d3875a0242_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_24ebe025986faa1d93_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_093769a66613cd068e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26cd8c0e8d8aea956d_ck` — check: token_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2e7a0becba3d205ad7_ck` — check: entered_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c35f2eb374175563ac_ck` — check: requested_priority_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79b9f4aedec5396a0e_ck` — check: current_routing_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a58feb17feba33163e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86be7ccd69d659f1e8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_16edb1cb94709ddb39_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3db78435c8d763d8d4_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eea20e2c757af10506_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5726e650a826adf20_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e5f69399895cf7c343_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_722c1e4e1a17c6560f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3b793b6b501d09b0f8_fk` | `data_space_id`, `queue_id` | [scheduling.queue_definitions](02-patient-access.md#scheduling-queue_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5667053af4dade3e0a_fk` | `data_space_id`, `attendance_id` | [scheduling.attendances](02-patient-access.md#scheduling-attendances) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f229e0c8fdec1c6fd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_def6710807d650be2b_fk` | `current_routing_state_version_id`, `current_routing_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_27097eb071cc8ba4e5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_662186c65c7c2523b3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_63b978002ee5af2679_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7933e1e2c10e788ca3_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_87f8f784168241b19a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_ba9b30cf609fdff1b5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8f0a75f5973b5c31b8_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d03597dfc87db32d8e_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_05026f3777f820376d_ix` | `data_space_id`, `queue_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: queue_id |
| `p_bcc71b784c140bc5af_ix` | `data_space_id`, `attendance_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: attendance_id |
| `p_29f8e2faf32d41d3fa_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="scheduling-queue_events"></a>

## `scheduling.queue_events`

One recorded call, skip, redirect or leave event

**Ownership:** business. **Coverage:** C07. **Specification wave:** W2. **Registered public-ID kind:** `SQE1`. **Typed context owner:** yes.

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
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `entry_id` | `uuid` | R | `scheduling.queue_entries`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `next_entry_id` | `uuid` | O | `scheduling.queue_entries`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals scheduling.queue_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family scheduling_queue_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_30a255f0336c1dd53b_ck` — primary key: id
- `p_5bd8477ea46ab0ebe6_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a8991cea24c6ad8d15_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_7ddb9bc4c9406a8707_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6d7dcfe811e4c15a02_ck` — guard: CODE: event_kind belongs to scheduling_queue_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cf687a6cc8cddaabe5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2379db7d50813aa925_ck` — guard: Counter and clinical queue definitions/tokens remain distinct; token uniqueness is per issuer/queue and real service day/session, not global patient identity. Events preserve call/redirect/leave history; reprint creates no attendance.
- `p_a5823453fc30f2ff91_ck` — check: reference_kind_key = 'scheduling.queue_events'
- `p_d375db72626ed16fdc_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family scheduling_queue_events_event_kind; no caller-controlled family.
- `p_62befe738d62f1a7c9_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_862e5913e0b04ba5c1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_65cba655131f569488_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_91135b9f621925199e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f02422f24371232a9a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_798be4062e63179d4b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_21750a74d1bbc3b22c_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab1856887befbd018e_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a0b95baa37d8938a1d_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d60b498f5cd3817b08_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8330adf4b283221ebc_ck` — check: source_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1bbe04fda2ea645c28_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e421df9426540855c2_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0ac24874c081d8cefc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_94fb0e7cc736b6f50d_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8b5c564278d71a1a33_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fa65bea8a1a1543350_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de7bd05cdde564b7fa_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6783981a89910511f2_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4f7f7daa3c51ae82b4_fk` | `data_space_id`, `entry_id` | [scheduling.queue_entries](02-patient-access.md#scheduling-queue_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cf0ded87697a1235e9_fk` | `data_space_id`, `next_entry_id` | [scheduling.queue_entries](02-patient-access.md#scheduling-queue_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1148c62e2d79b0c427_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_304b2fda1572d207fa_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_97ea0385c59da245f7_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f6190e3ae66093b346_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d571cd97963509144d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_518236b4d0bf86dcf2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0972a8d051e77a4e97_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_36bedea852c419a484_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_5013826af74c1a522c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f9e35b1ade7c11beb5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_87189ba3bb5a73e19f_ix` | `data_space_id`, `entry_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: entry_id |
| `p_b870cbb5471fce79b9_ix` | `data_space_id`, `next_entry_id`, `id` | false | next_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: next_entry_id |
| `p_0fa7448dc169604aff_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-work_items"></a>

## `coordination.work_items`

One specific responsibility/next action independent of the underlying record state

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CWI`. **Typed context owner:** yes.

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
| `work_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `status_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outcome_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `owner_queue_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `due_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `blocked_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_id` | `uuid` | O | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `closed_at` | `timestamptz(6)` | C | Actual item closure, independent of domain record closure. |
| `current_assignee_actor_id` | `uuid` | O | `iam.actors`; Derived current assignment projection; events remain the source. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.work_items; immutable. |
| `work_kind_version_id` | `uuid` | R | Pinned code family coordination_work_items_work_kind; code and version either both present or both null. |
| `status_code_version_id` | `uuid` | R | Pinned code family coordination_work_items_status_code; code and version either both present or both null. |
| `reason_code_version_id` | `uuid` | C | Pinned code family coordination_work_items_reason_code; code and version either both present or both null. |
| `outcome_code_version_id` | `uuid` | C | Pinned code family coordination_work_items_outcome_code; code and version either both present or both null. |
| `owner_queue_code_version_id` | `uuid` | R | Pinned code family work_queue_role; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `owner_queue_id` | `uuid` | R | `coordination.work_queues`; Actual owning business work queue; source-only case labels may retain unknown queue. Must agree with projected queue role and linked work item. |

### Constraints and transactional guards

- `p_8b163ba215f5433d82_ck` — primary key: id
- `p_4bc8b1b6b1a4a1cf19_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e44dcd0eb1b079911a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_78006f51a591e63f18_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_64406e48e9f26696bd_ck` — guard: CODE: work_kind belongs to coordination_work_items_work_kind at work_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b070dcf040564f2346_ck` — guard: CODE: status_code belongs to coordination_work_items_status_code at status_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_fd677720fbef3b39c7_ck` — guard: CODE: reason_code belongs to coordination_work_items_reason_code at reason_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8373fa2ed474df68bd_ck` — guard: CODE: outcome_code belongs to coordination_work_items_outcome_code at outcome_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4ed927984c23c02cf5_ck` — guard: CODE: owner_queue_code belongs to work_queue_role at owner_queue_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b2fa23c61163f9f30b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_26072d56e9f88c4362_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_a3c0546aad08600b46_ck` — check: reference_kind_key = 'coordination.work_items'
- `p_04cf76297259e3b42c_ck` — guard: Code work_kind and work_kind_version_id either both null or same published family coordination_work_items_work_kind; no caller-controlled family.
- `p_de602b34964ffbde32_ck` — guard: Code status_code and status_code_version_id either both null or same published family coordination_work_items_status_code; no caller-controlled family.
- `p_bf4894b0ad18b73d5b_ck` — guard: Code reason_code and reason_code_version_id either both null or same published family coordination_work_items_reason_code; no caller-controlled family.
- `p_e9087f35415b1cb0a8_ck` — guard: Code outcome_code and outcome_code_version_id either both null or same published family coordination_work_items_outcome_code; no caller-controlled family.
- `p_691fa51b46d373ac24_ck` — guard: Code owner_queue_code and owner_queue_code_version_id either both null or same published family work_queue_role; no caller-controlled family.
- `p_ae9619a75b00a852dd_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0771f5a6df23b6dc7e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d0af9b40c18fdd2f43_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8b7932b0a545f47232_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32bfc28c5f4c79d599_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3703325ea927b50b6b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f107f42490e35cd686_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_97c8112c2b97afb7e1_ck` — check: work_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70525b7cbf2d932b18_ck` — check: status_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37f0e72e5ae58cc785_ck` — check: reason_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e9c4e694fdd8e8e97_ck` — check: outcome_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ba669075dde1891694_ck` — check: owner_queue_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e005af6844b2f6110d_ck` — check: due_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_edb6e24ce068b3854f_ck` — check: blocked_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ded326ca678bc44d20_ck` — check: closed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_de0de5fb262d7491df_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a92d9e2caa8fbd4e7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_301b15059b385cd11c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0d884046c07cd717f8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d0c78488ece1ed118f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2a543fa032236652ac_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f81f0dc08c46470787_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b8435ce371c34ea630_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1c0a797a862447b42f_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ec15a7f4bb443c29b3_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8343a73bbba7e45356_fk` | `current_assignee_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fc3014dc3392533737_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf82e2a0e9da362bbb_fk` | `data_space_id`, `owner_queue_id` | [coordination.work_queues](02-patient-access.md#coordination-work_queues) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3954e1a2f224bbf161_fk` | `work_kind_version_id`, `work_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_17e8ccc866781e5a40_fk` | `status_code_version_id`, `status_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ce3f8084604307463c_fk` | `reason_code_version_id`, `reason_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a92a897ab1ff40835b_fk` | `outcome_code_version_id`, `outcome_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_90a96a90c7890a5565_fk` | `owner_queue_code_version_id`, `owner_queue_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e61759cf60eb0fc1cb_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4389013dba88d5e8fb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_62a13abd497877d577_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c579cc9f7ec09c070c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d5a49b7694925d07a4_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5ec457a7c68e4e09b5_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d0f2fc4a94a915c164_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_dc700c1d680277e334_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_04aa1f68683be2a513_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_01cd316ef901b5121e_ix` | `data_space_id`, `owner_queue_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: owner_queue_id |
| `p_1bedd2ee62436bc4f1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_ba7316555a102fe5d4_ix` | `data_space_id`, `status_code`, `created_at`, `id` | false | none | Operational state queue within business scope; state is not authorisation. |
| `p_b93f7947e1c0e49f05_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |
| `p_b810ed6b259f0df551_ix` | `data_space_id`, `current_assignee_actor_id`, `status_code`, `due_at`, `id` | false | none | My Work authorised assignee/state/deadline cursor |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-assignment_events"></a>

## `coordination.assignment_events`

One work-item allocation, acceptance, cover or release event

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CAE`. **Typed context owner:** yes.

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
| `assignment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `work_item_id` | `uuid` | R | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `assignee_actor_id` | `uuid` | O | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.assignment_events; immutable. |
| `event_kind_version_id` | `uuid` | R | Pinned code family coordination_assignment_events_event_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_82cf91727f8a906cd9_ck` — primary key: id
- `p_02b062fb5ade7c5d74_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c7c82588b3b01b4300_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_2ee89092e2ef025f00_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_019b24e8bd78bf41c2_ck` — guard: CODE: event_kind belongs to coordination_assignment_events_event_kind at event_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a9aeece1504919eff1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1b501efad2b8b224c9_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_1debb2c6490a6c3f84_ck` — check: reference_kind_key = 'coordination.assignment_events'
- `p_05d433be4af52e939b_ck` — guard: Code event_kind and event_kind_version_id either both null or same published family coordination_assignment_events_event_kind; no caller-controlled family.
- `p_6458d446785f6fc412_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8d7ef5cb9c4a1f97a3_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0876493e1c4da25b4e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_217fdfcfd2d488d1ec_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_54c8eb52fc9fff3478_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f68995667e6b14c12e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e6856990bc66516dba_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9a53956a21032f947_ck` — check: event_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec7abc348e6fab8aa8_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7c516a0c5df34e1db7_ck` — check: assignment_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e8407ce8aab1fc2869_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dd53d2f8dbd498c8f9_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fcaa255b791f74c8f4_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e1408fb1d1ae7e2cc4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6b8aea667ae6272dd5_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_25f0989847a9f0630f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7a7ce7da013041e8c1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad02c903d4c187209f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_045da830739740a01b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2d4e226c06a14365a3_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_82f0b129b7c67f7c6b_fk` | `assignee_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4c6f7d6060e521a69_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d7e6f070005282431f_fk` | `event_kind_version_id`, `event_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_512c384ddf0aa3d113_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ce42bf2b23f9fe3cf9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_362810172bea56f6a6_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_7e3db5f92baa0faea8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_101510ea30d0cf7f0a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6e90c461099aee8d5f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_bba84ef605e43d68b5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_7048a48edec4f4a32f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_7570c24518752c1e54_ix` | `data_space_id`, `work_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_a9740837fa67e4a707_ix` | `data_space_id`, `assignee_actor_id`, `id` | false | assignee_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: assignee_actor_id |
| `p_14975a87482cc9add8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-blocker_links"></a>

## `coordination.blocker_links`

One blocker with exact clearing evidence and resolution

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CBL`. **Typed context owner:** yes.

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
| `blocker_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `raised_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cleared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `clearance_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `work_item_id` | `uuid` | R | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.blocker_links; immutable. |
| `blocker_kind_version_id` | `uuid` | R | Pinned code family coordination_blocker_links_blocker_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ba0df57a55e20ffe19_ck` — primary key: id
- `p_4fbf6b16edba4e9bad_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4f0205a30fadac37d9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3b3ea61ecdf8b86bda_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ed6b2bd928d2691629_ck` — guard: CODE: blocker_kind belongs to coordination_blocker_links_blocker_kind at blocker_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_75bfb941b8c6ad68a8_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_93109bc01dd0abb0fc_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_37d84d6f436d97a2e8_ck` — check: reference_kind_key = 'coordination.blocker_links'
- `p_319489fd387b2f1cf4_ck` — guard: Code blocker_kind and blocker_kind_version_id either both null or same published family coordination_blocker_links_blocker_kind; no caller-controlled family.
- `p_b4021d05498f19e790_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f7bb6f81d5731c2345_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6b2118cf305bd8492f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_29d527b909246fdf66_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a347884507d89d349_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bdbadc049ddd2305c8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5ed2882ac4249d1d67_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_36ff6b2da9d765f8c4_ck` — check: blocker_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a9ed959f6b77335c34_ck` — check: raised_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7342bbf93de307552b_ck` — check: cleared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9bd20511644deb36e3_ck` — check: clearance_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a2f9c34193fbfa5ca6_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d6f0a63ad246086626_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_421fc3cc6345c3c55a_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_67a5eb746bd75b07b0_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b058f13309919cecd5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_590c192c63ca104cf0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1189ba609efc29e3e9_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_131100fabf794e63dd_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_16445d64acbdf04f41_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d671de88f28a30017f_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e6ce2cb9cb9995c744_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a19cc8f008eaecd5fb_fk` | `blocker_kind_version_id`, `blocker_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d216e30d0914521296_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_224c46fad5f12b2f5b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d412bfb214feaf9f79_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3a7a7095a9cb3b9b4f_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_785eb7e91ca3c3ba8a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a4b931ca1f2043423a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_068a904af70fd9b875_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e805b651d6925b32c2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a452617845c95e62da_ix` | `data_space_id`, `work_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_928bad694afe92ccc0_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_6c0f7220f908e9ba6e_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-conversations"></a>

## `coordination.conversations`

One purpose-scoped conversation context

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CCC1`. **Typed context owner:** yes.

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
| `conversation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opened_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `context_reference_id` | `uuid` | R | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.conversations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_258b72ed0aa0efbdac_ck` — primary key: id
- `p_850acd2d14062e3e0e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_13d467369621efab52_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f76b7daf2511f5a497_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a0ba5e9da05c471aa1_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8091e5e1bd9b2ee6e1_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_061e2ba62c04a7deb5_ck` — check: reference_kind_key = 'coordination.conversations'
- `p_e9a24e2891dbe850da_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_9f808dbef2c1493f64_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_70dca1bb1bad977bc6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_604414b4c62dd3f223_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0efa229b35574a0751_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dc0c4453d229e02c70_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1feaa4c3a1108c3c27_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c4e90fd87bccf143a_ck` — check: conversation_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_339afcca4063dc1679_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1554b0a36d38e00fa8_ck` — check: closed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_feb90ac2d313cc1f66_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bc7012a9845c35f1b8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b0ce87b6b4b916ba45_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_07b40759fc191ceecd_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_871665a2844086bc95_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_86f57ce14f006c0158_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9a9c7d85159ccd25a7_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d7dce0b26a3bd99f57_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c348951be454eb744_fk` | `context_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_07fb442ddd165c02c8_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_55752fd1caa371edc8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_eeee1b24ae9d36e76a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_89ab2440a8c0528770_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_726928ef1f3c44eaad_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_485c6a045a72ac6f97_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f1aec235d1b579f118_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1988d1dc74959f650d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9f175283834f910ea7_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_896c297feb95182c91_ix` | `data_space_id`, `context_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: context_reference_id |
| `p_60816f3359408d1776_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-messages"></a>

## `coordination.messages`

One attributed message or immutable correction

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CMM`. **Typed context owner:** yes.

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
| `body_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `message_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `conversation_id` | `uuid` | R | `coordination.conversations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `supersedes_message_id` | `uuid` | O | `coordination.messages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `author_actor_id` | `uuid` | C | `iam.actors`; Known local author when actual; audit writer remains distinct. |
| `source_author_label` | `text` | C | Source message author if no local identity is associated. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.messages; immutable. |
| `message_kind_version_id` | `uuid` | R | Pinned code family coordination_messages_message_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_e40aab1e6c5b69744d_ck` — primary key: id
- `p_4c180fe8213525328c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_4929c2a6fe9bb366b1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_af1009695b59e4b930_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2877f171acd3e871f2_ck` — guard: CODE: message_kind belongs to coordination_messages_message_kind at message_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a9b1dabdcebc7ba0e4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8f0df31101d99a0e71_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_24c761d054adc61b73_ck` — guard: Nonblank body_text OR at least one authorised attachment at commit. Local author_actor_id required for locally authored message; imported source author label/evidence otherwise. Message correction does not rewrite previous message.
- `p_bd8e0e1154dbda8f18_ck` — check: reference_kind_key = 'coordination.messages'
- `p_97c51548e2f31d16f0_ck` — guard: Code message_kind and message_kind_version_id either both null or same published family coordination_messages_message_kind; no caller-controlled family.
- `p_187c4f17017859434e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2c5c0494172ed9c2bd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a12f27b2412d9f27c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d5f4c670a8cd2c867_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26798c4b940dc22c89_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_162699482127d57fd5_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9642dd36f5712001a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e5443e07f7c831f5b6_ck` — check: authored_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_61a746676aefa5a847_ck` — check: body_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e84bcb90bdc8affb2_ck` — check: message_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e7332ecd149fc3f4ba_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94fc0eba1bbd3915ca_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_964ac5b7b2181196d6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_63c953f51c9c03c857_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b4d2dfae1f1561c23b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8b2b141ddb1d775f6e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_86cf12516efa13e6e3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4ed6e11b90e2f7aa75_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_537b7639db6d9e2571_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1c82c6ff89e6da090f_fk` | `data_space_id`, `conversation_id` | [coordination.conversations](02-patient-access.md#coordination-conversations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fdbd3a56a4a756e50_fk` | `data_space_id`, `supersedes_message_id` | [coordination.messages](02-patient-access.md#coordination-messages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a33e1dd63e39bb4482_fk` | `author_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f4b298a967ad8f3dbc_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c0c81ef6228e5c0a1e_fk` | `message_kind_version_id`, `message_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f90d72c0e5224b40d2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d53e41db1de1728e3c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3550d3572020110aa8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bb95658cc7159d7232_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_e67505874bd4b570e5_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bdddc5b350c2b611d8_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e2c5355c746a8b31ad_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2e36e1f76bebc37413_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_29175cb4687af438b3_ix` | `data_space_id`, `conversation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: conversation_id |
| `p_34ffeedd69b83f9d6b_ix` | `data_space_id`, `supersedes_message_id`, `id` | false | supersedes_message_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: supersedes_message_id |
| `p_457d97c9c8e0057a42_ix` | `data_space_id`, `author_actor_id`, `id` | false | author_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: author_actor_id |
| `p_b3583d20af46732811_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-message_audiences"></a>

## `coordination.message_audiences`

One message recipient/capacity and effective disclosure basis

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CMA`. **Typed context owner:** yes.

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
| `audience_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `granted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revoked_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `message_id` | `uuid` | R | `coordination.messages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `actor_id` | `uuid` | R | `iam.actors`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `projection_version_id` | `uuid` | R | `iam.field_projection_versions`; Exact permitted message/content projection. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.message_audiences; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ab6c31753ff9833805_ck` — primary key: id
- `p_eb1b4bd5517a247cda_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3ae82827400e7b4dc7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4e3197a8521c6481ed_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_63ec1a79bf829b453f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9ca83a5310c3a8dae0_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_511252812e40badb7c_ck` — check: reference_kind_key = 'coordination.message_audiences'
- `p_8723195f387c913fe6_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_38e332c4346391010f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8ca381612017592a98_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_53dc96e9bfee54d428_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1974a252f49c9f8a4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b840dd90b40cc227ff_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5726a634291da9f722_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95ec7108b9a58b4c1c_ck` — check: audience_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7405db9fd8e974ba9a_ck` — check: granted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_10a24b34b85a6dbf3e_ck` — check: revoked_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_df351b2ff5e79a090d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4359d51255b4468601_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4cf1a6df1490427761_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b542bae44551ae8794_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ff17f5da17ebb4177f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_df3c67356dfb4d1e35_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5bca4fd34ce5790cf1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8b4179f59db35dbe80_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d3bdef519cd94767f9_fk` | `data_space_id`, `message_id` | [coordination.messages](02-patient-access.md#coordination-messages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_136679212caf3ea1b9_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ac4b00122e4ffb372_fk` | `data_space_id`, `projection_version_id` | [iam.field_projection_versions](01-foundation.md#iam-field_projection_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ac73a4a232bea40f47_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_632d99a6b7e488046f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4d5779b9dfe77e20a2_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_c54bfc59923333e160_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4a500a38fe82c1187e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f527b4138b220f6193_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_83eb6b03b738e9ffd9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b104b5ef1f86a489d1_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_34c70ddb2394e38e26_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9556a504408b94adde_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_3e0d06c213c7748c72_ix` | `data_space_id`, `projection_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: projection_version_id |
| `p_10ac3be82f55758dd3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_73a0f4533908fbef90_ix` | `data_space_id`, `message_id`, `actor_id`, `audience_purpose` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-message_attachments"></a>

## `coordination.message_attachments`

One message-to-evidence association with a separately checked audience

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CMA1`. **Typed context owner:** yes.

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
| `attachment_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `attached_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `message_id` | `uuid` | R | `coordination.messages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | R | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.message_attachments; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9c40262544a9555f8a_ck` — primary key: id
- `p_8a46f07b08ce6fd3ca_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a073390a5715b78790_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_fa32703aee9f3ffb9d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_41ea2fdd7476e94abe_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f036e19de5d2bee740_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_5b1bb6bc67b25a89bf_ck` — check: reference_kind_key = 'coordination.message_attachments'
- `p_144aca14a81a0d8dde_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fedc611b151351efd7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_87e42e1745e8d002a2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_58691fef851f5ee21c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec622ccf9a442fa47f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_091bb08b985d138153_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_284256ff8d8074d0ec_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3916b44765f2af239_ck` — check: attachment_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_33eb64cee7d5219a01_ck` — check: attached_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_62d3d5948dacb65702_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5140f72f13c8bd8ef1_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6008fe397e7e6dee40_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3d3f1cccdef872b8b1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4bd6f13c4fc6cbf3e7_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_74461836bcba288758_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_af82a8fac95290f52c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_df656926641c8cbc63_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_68431f62494361567a_fk` | `data_space_id`, `message_id` | [coordination.messages](02-patient-access.md#coordination-messages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6a0e9d329fe81d95c3_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a22304f6cddf447db1_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9634bf9720b6dc361_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6cb7fca8896997accd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_450b6d19b494556595_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f058e05d1a1b30a921_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8da1ad419a0510a3c9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_38c356e7e72159f028_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_9305d8bd475ff9e135_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3939f007e914f4ad3b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_dd3881eca17c065fa4_ix` | `data_space_id`, `evidence_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_97c2c7265ab7b80ec3_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_8b2e66885afd900ce2_ix` | `data_space_id`, `message_id`, `evidence_version_id` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-work_queues"></a>

## `coordination.work_queues`

Business-owned module/team queue; membership does not grant record authority

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CWQ`. **Typed context owner:** yes.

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
| `queue_key` | `text` | R | Stable unique key within the business. |
| `queue_name` | `text` | R | Permitted display name. |
| `queue_role_code` | `text` | R | Governed responsibility category, separate from this queue identity. |
| `allocation_mode_code` | `text` | R | Reviewed manual or permitted allocation policy; not executable SQL. |
| `active_from_at` | `timestamptz(6)` | C | Actual activation instant. |
| `active_until_at` | `timestamptz(6)` | O | Known deactivation. |
| `agreement_service_id` | `uuid` | O | `commercial.agreement_services`; Concrete same-business relationship; source uncertainty retained when optional. |
| `scope_id` | `uuid` | R | `organisation.record_authority_scopes`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.work_queues; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `queue_role_code_version_id` | `uuid` | R | Pinned code family coordination_work_queues_queue_role_code; code and version either both present or both null. |
| `allocation_mode_code_version_id` | `uuid` | R | Pinned code family coordination_work_queues_allocation_mode_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_4e013a45f89ee455b8_ck` — primary key: id
- `p_b8ef80012aa329e236_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_604708d9e6befb3c67_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_99dbf28dceb65432a6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cbe564015f5af566f6_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_40982b8c0ff98d9834_ck` — guard: CODE: queue_role_code belongs to coordination_work_queues_queue_role_code at queue_role_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_29cf3112b39a69d4d2_ck` — guard: CODE: allocation_mode_code belongs to coordination_work_queues_allocation_mode_code at allocation_mode_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4f82dcf43b23bbc549_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_c0206cb01343a8c894_ck` — check: reference_kind_key = 'coordination.work_queues'
- `p_f93c76db328c09f008_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_7267062f5c5dd2cf3d_ck` — guard: Code queue_role_code and queue_role_code_version_id either both null or same published family coordination_work_queues_queue_role_code; no caller-controlled family.
- `p_84d56f18ae2743b6c1_ck` — guard: Code allocation_mode_code and allocation_mode_code_version_id either both null or same published family coordination_work_queues_allocation_mode_code; no caller-controlled family.
- `p_7fef6db8dee48e4a37_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_41caa0fe173061d4ea_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b95db34ae456c42eaf_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90e1caa47cd90f6477_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_47d7e1a8ac83936fec_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_927017886f23d716b6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4ffe9e12d47e76b3f1_ck` — check: queue_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d87cac0a18c1787e57_ck` — check: queue_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c245649fd3996bb1a6_ck` — check: queue_role_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e22219025ead1ef3b_ck` — check: allocation_mode_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20d60cfe5cb95bef48_ck` — check: active_from_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8da5c1f674654f10d3_ck` — check: active_until_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f3d09bf1e9930354d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74e478b0a0d3d43648_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_43229132570a041a06_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a6ba984170945e8a0b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e258ea9da40a30051_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6438fd5fc2944bd339_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8a7058fab5c4561436_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8df8c0ef1b9c9adf44_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5881412b7dfd0e4f8a_fk` | `data_space_id`, `agreement_service_id` | [commercial.agreement_services](01-foundation.md#commercial-agreement_services) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f527ae36bd63213d94_fk` | `data_space_id`, `scope_id` | [organisation.record_authority_scopes](01-foundation.md#organisation-record_authority_scopes) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_28be809b7dee34c86c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e675cd1993e17c9dcc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_badf231cb0cd1d9316_fk` | `queue_role_code_version_id`, `queue_role_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_d721d023cbe4f954ae_fk` | `allocation_mode_code_version_id`, `allocation_mode_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_39990eb24459cfe099_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_dd71d0648a2bee9936_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_dc83cf13f32c39deb7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_03020b82a6a59b8a3d_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c6b30b68891a4733d0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_61e2c6dfa6f8837f82_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a17c84d2b21bd9212b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_711d6514e9d14cb11d_ix` | `data_space_id`, `agreement_service_id`, `id` | false | agreement_service_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_service_id |
| `p_41fc2992a6d82a1c4f_ix` | `data_space_id`, `scope_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: scope_id |
| `p_69e8af291cbd8ebcfd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_63094019e6e6663dde_ix` | `data_space_id`, `queue_key` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="coordination-queue_memberships"></a>

## `coordination.queue_memberships`

One actor allocation eligibility period in a work queue, not a capability grant

**Ownership:** business. **Coverage:** C08. **Specification wave:** W1. **Registered public-ID kind:** `CQM`. **Typed context owner:** yes.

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
| `effective_from_at` | `timestamptz(6)` | R | Actual membership start. |
| `effective_until_at` | `timestamptz(6)` | O | Actual end/revocation. |
| `membership_purpose` | `text` | R | Allocation or lead responsibility scope. |
| `queue_id` | `uuid` | R | `coordination.work_queues`; Concrete same-business relationship; source uncertainty retained when optional. |
| `actor_id` | `uuid` | R | `iam.actors`; Concrete same-business relationship; source uncertainty retained when optional. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals coordination.queue_memberships; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_73848da259a3b3ba3f_ck` — primary key: id
- `p_597c6d9f232ce48166_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5e19ffe17d799fabfa_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_07cb5c7e4fe5bb3fc0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7951bc3b5ca8ed880c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1fc2ee19a362d96e2b_ck` — guard: Work ownership and domain status are independent. At most one current accepted assignee per configured work responsibility; assignment projection equals latest accepted event. Blocker resolution requires exact evidence. Message audience and attachment access are checked independently.
- `p_f9b1f5468f84c9cf8c_ck` — guard: Membership grants allocation eligibility only. Current capability/scope/field/agreement checks still required. No overlapping active membership for same queue/actor/purpose; exact same-space period and current queue authority.
- `p_61464827e605655270_ck` — check: reference_kind_key = 'coordination.queue_memberships'
- `p_14dcf1174b6b69e51d_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fb770bed104f97c29d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e08a6497f326dbf648_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5c56c756f5e5ced1f2_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7ca81b2e54c2b07312_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_291cb74397863cab45_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60583898665df53a42_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3cef374c7002d2fa47_ck` — check: effective_from_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_34f715fee65bad1e8c_ck` — check: effective_until_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9007cb436b9b0cc847_ck` — check: membership_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5c0c43c9abf496e70a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d725a0fb8454901bc_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6a5fc340c9b53c9e7d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_12767822face17672c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4627bf9ec35b11502f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_856978b76af61412e4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3f76cb0575494a658d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e9eea1df6ed39b3bef_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_989d44800c1accb6af_fk` | `data_space_id`, `queue_id` | [coordination.work_queues](02-patient-access.md#coordination-work_queues) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8fd9a44dc7f3df21fd_fk` | `actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_30ee733c6809c2e8f9_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8fbf145274cacacafc_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_519f7f47c7bc9311f4_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_980d23ac0c3f57abe9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0657a303ebdb62d384_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_942dd29cf092e0ca0e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_8999cd6007176d9da1_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2113217da27afac643_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0a47e1dc2e8069923d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_631218266ecbe27c4b_ix` | `data_space_id`, `queue_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: queue_id |
| `p_12a1bec747905c70e1_ix` | `data_space_id`, `actor_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: actor_id |
| `p_36ff2261a5be70c9ed_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
