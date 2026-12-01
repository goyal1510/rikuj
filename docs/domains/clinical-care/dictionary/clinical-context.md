# Clinical context

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-inpatient-stay"></a>

<a id="inpatient_stay"></a>

#### `inpatient_stay`

Boundary record for an actual stay; not full inpatient subsystem.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `admitting_facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **C** | Actual admitting establishment where known. | Required for locally entered admission; external/unresolved source stay can retain issuer/source instead of a fabricated facility UUID. |
| `stay_reference` | `Text` | **O** | Source-labelled stay/IP reference. | No additional requiredness condition; preserve actual source meaning. |
| `stay_reference_issuer` | `Text` | **C** | Issuer/scope of stay reference. | Required with stay_reference. |
| `stay_state_code` | `Code<stay_state>` | **R** | Documented stay state, not bed/clinical/balance state. | No additional requiredness condition; preserve actual source meaning. |
| `actual_departed_at` | `Instant` | **O** | Actual departure if known, not summary signing. | No additional requiredness condition; preserve actual source meaning. |
| `source_stay_note` | `Text` | **O** | Scope/uncertainty or related stay context. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Admission, occupancy, ward care, discharge summary and bed readiness retain their existing owners; this interface does not complete their dictionaries.

<a id="dictionary-record-clinical-contact"></a>

<a id="clinical_contact"></a>

#### `clinical_contact`

A patient-specific actual consultation/care contact, not an appointment or entire course.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `primary_attendance_id` | `UUID` → [attendance.id](people-and-access.md#dictionary-record-attendance) | **O** | Primary administrative occasion, if actually associated. | No additional requiredness condition; preserve actual source meaning. |
| `primary_stay_id` | `UUID` → [inpatient_stay.id](#dictionary-record-inpatient-stay) | **O** | Primary stay context where relevant. | No additional requiredness condition; preserve actual source meaning. |
| `facility_id` | `UUID` → [facility.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Actual care establishment if known. | No additional requiredness condition; preserve actual source meaning. |
| `site_id` | `UUID` → [site.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Actual place/service point, if known. | No additional requiredness condition; preserve actual source meaning. |
| `care_setting_code` | `Code<care_setting>` | **R** | Source-described clinical setting. | No additional requiredness condition; preserve actual source meaning. |
| `contact_purpose` | `Text` | **R** | Actual clinical purpose/scope. | No additional requiredness condition; preserve actual source meaning. |
| `recorded_summary` | `Text` | **O** | Attributed narrative, not proof of all proposed work. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No fabricated booking/contact/identity to anchor imported care. Participants, source evidence and actual clinical time remain separate.

<a id="dictionary-record-clinical-participation"></a>

<a id="clinical_participation"></a>

#### `clinical_participation`

Actual source role of one contributor in a contact.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](#dictionary-record-clinical-contact) | **R** | Contact being attributed. | No additional requiredness condition; preserve actual source meaning. |
| `person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known local person association. | No additional requiredness condition; preserve actual source meaning. |
| `source_person_label` | `Text` | **C** | Source-described contributor if no person link. | Require person_id, source_person_label or explicit contributor_unknown_reason. |
| `contributor_unknown_reason` | `Text` | **C** | Reason source contributor cannot be identified. | Required when both person_id and source_person_label are absent; describes actual source uncertainty, not a fake named actor. |
| `participation_role_code` | `Code<clinical_participation_role>` | **R** | Performer/recorder/reviewer/attester or source role. | No additional requiredness condition; preserve actual source meaning. |
| `participation_started_at` | `Instant` | **O** | Actual role-period start if known. | No additional requiredness condition; preserve actual source meaning. |
| `participation_ended_at` | `Instant` | **O** | Actual role-period end. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No inferred clinical authority, employment or access from this association.

<a id="dictionary-record-anatomical-target"></a>

<a id="anatomical_target"></a>

#### `anatomical_target`

Patient-specific anatomical scope, distinct from code definition or facility location.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `target_kind_code` | `Code<anatomical_target_kind>` | **R** | Whole region/organ/tooth/surface or another stated scope. | No additional requiredness condition; preserve actual source meaning. |
| `target_description` | `Text` | **R** | Meaningful original target description, including uncertainty. | No additional requiredness condition; preserve actual source meaning. |
| `anatomy_code` | `Text` | **O** | Original code as supplied. | No additional requiredness condition; preserve actual source meaning. |
| `anatomy_code_system` | `Text` | **C** | Coding/numbering system. | Required with anatomy_code. |
| `anatomy_code_version` | `Text` | **O** | Relevant source system version if known. | No additional requiredness condition; preserve actual source meaning. |
| `laterality_code` | `Text` | **O** | Source-labelled laterality, not inferred. | No additional requiredness condition; preserve actual source meaning. |
| `surface_or_subsite` | `Text` | **O** | Source surface/site detail and meaning. | No additional requiredness condition; preserve actual source meaning. |
| `dentition_context` | `Text` | **O** | Dental-specific source context where relevant. | No additional requiredness condition; preserve actual source meaning. |
| `as_of_date` | `Date` | **O** | When this target/source context applies, if known. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A code or tooth position is not a permanent finding/state. No fixed tooth inventory or code conversion chosen.

<a id="dictionary-record-finding"></a>

<a id="finding"></a>

#### `finding`

Dated reported/measured/observed information.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](#dictionary-record-clinical-contact) | **O** | Actual contact context if known. | No additional requiredness condition; preserve actual source meaning. |
| `finding_kind` | `Text` | **R** | Observation purpose/description. | No additional requiredness condition; preserve actual source meaning. |
| `value_kind_code` | `Code<finding_value_kind>` | **R** | quantity/text/boolean/coded/missing; one representation at a time. | No additional requiredness condition; preserve actual source meaning. |
| `value_decimal` | `Decimal` | **C** | Quantity value. | Required only for quantity. |
| `unit_code` | `Text` | **C** | Quantity unit/scale code or original label. | Required for quantity unless explicitly dimensionless with unit_basis_note. |
| `unit_system` | `Text` | **O** | Source unit system where supplied. | No additional requiredness condition; preserve actual source meaning. |
| `unit_basis_note` | `Text` | **C** | Dimensionless/unknown source-unit explanation. | Required for quantity with no unit_code only when the value is genuinely dimensionless. Otherwise preserve an unknown-unit numeric source as value_text/source evidence pending interpretation, not an invented normalised unit. |
| `value_text` | `Text` | **C** | Narrative finding. | Required only for text. |
| `value_boolean` | `Boolean` | **C** | Actual recorded yes/no finding. | Required only for boolean; null is not false. |
| `value_code` | `Text` | **C** | Coded result. | Required with value_code_system only for coded. |
| `value_code_system` | `Text` | **C** | System giving coded result meaning. | Required when the corresponding source reference/code is supplied; otherwise null. |
| `missing_value_reason` | `Text` | **C** | Why no result is known/recorded. | Required only for missing; not equivalent to normal/none. |
| `measurement_method` | `Text` | **O** | Actual measurement method/conditions, not an assumed template. | No additional requiredness condition; preserve actual source meaning. |
| `observer_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known actual observer; source-author provenance separately retained. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Exactly one value representation appropriate to value_kind; all others null. Unknown code/unit must not be invented; retain source narrative/uncertainty pending structured interpretation.

<a id="dictionary-record-clinical-assessment"></a>

<a id="clinical_assessment"></a>

#### `clinical_assessment`

Attributed assessment/problem/diagnosis with its own subject/source context.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](#dictionary-record-clinical-contact) | **O** | Actual context without forcing a finding or plan. | No additional requiredness condition; preserve actual source meaning. |
| `assessment_text` | `Text` | **R** | Source clinician assessment narrative. | No additional requiredness condition; preserve actual source meaning. |
| `assessment_certainty_code` | `Code<assessment_certainty>` | **R** | Provisional/final/suspected/unknown as documented. | No additional requiredness condition; preserve actual source meaning. |
| `diagnosis_code` | `Text` | **O** | Original optional diagnostic code. | No additional requiredness condition; preserve actual source meaning. |
| `diagnosis_code_system` | `Text` | **C** | System of diagnosis_code. | Required when a code is supplied. |
| `diagnosis_code_version` | `Text` | **O** | Relevant version if recorded. | No additional requiredness condition; preserve actual source meaning. |
| `author_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known clinical author; not created_by. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-finding-target-link"></a>

<a id="finding_target_link"></a>

#### `finding_target_link`

Exact patient-specific scope of a finding.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `finding_id` | `UUID` → [finding.id](#dictionary-record-finding) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `anatomical_target_id` | `UUID` → [anatomical_target.id](#dictionary-record-anatomical-target) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `site_qualifier` | `Text` | **O** | Relevant finer site/region context, not inferred. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-assessment-finding-link"></a>

<a id="assessment_finding_link"></a>

#### `assessment_finding_link`

Finding actually used/referenced by an assessment.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_assessment_id` | `UUID` → [clinical_assessment.id](#dictionary-record-clinical-assessment) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `finding_id` | `UUID` → [finding.id](#dictionary-record-finding) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `considered_scope_note` | `Text` | **O** | Source context considered; no automated diagnostic conclusion. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
