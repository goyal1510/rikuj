# Evidence and review

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-evidence-version"></a>

<a id="evidence_version"></a>

#### `evidence_version`

One particular source note/image/report version and provenance, not the real event.

**Inherits:** Common + Subject. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `evidence_kind_code` | `Code<evidence_kind>` | **R** | Note/image/report/other stated clinical document purpose. | No additional requiredness condition; preserve actual source meaning. |
| `source_reference` | `Text` | **O** | Original issuer reference. | No additional requiredness condition; preserve actual source meaning. |
| `source_issuer` | `Text` | **C** | Original issuer/scope. | Required with source_reference. |
| `version_label` | `Text` | **O** | Original version designation, not fabricated. | No additional requiredness condition; preserve actual source meaning. |
| `source_issued_at` | `Instant` | **O** | Exact source issue instant if known. | No additional requiredness condition; preserve actual source meaning. |
| `source_issued_on` | `Date` | **O** | Source issue date when only date known. | No additional requiredness condition; preserve actual source meaning. |
| `received_at` | `Instant` | **O** | Actual receipt, not review. | No additional requiredness condition; preserve actual source meaning. |
| `storage_object_id` | `UUID` → [storage_object.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Managed object reference if a file exists. | No additional requiredness condition; preserve actual source meaning. |
| `narrative_text` | `Text` | **C** | Source text if not represented by a managed file/reference. | Require storage object, meaningful source locator, or narrative; not an empty fake file. |
| `source_locator` | `Text` | **O** | Original source location/reference context, not a short-lived access token. | No additional requiredness condition; preserve actual source meaning. |
| `source_author_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known original author association. | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `Text` | **O** | Author as supplied when no local person is known. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Same file can support several contacts/entries. Revision links retain original version; received_at alone never proves review.

<a id="dictionary-record-clinical-review"></a>

<a id="clinical_review"></a>

#### `clinical_review`

Documented clinical consideration of particular information.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](clinical-context.md#dictionary-record-clinical-contact) | **O** | Actual review context if present. | No additional requiredness condition; preserve actual source meaning. |
| `reviewer_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known actual reviewing clinician. | No additional requiredness condition; preserve actual source meaning. |
| `reviewer_label` | `Text` | **C** | Source-described reviewer when no local person. | Require known person, label, or explicit unknown reason for a source-recorded review. |
| `reviewer_unknown_reason` | `Text` | **C** | Why original reviewer is not known. | For a recorded review require reviewer person, original label or explicit source unknown reason. |
| `review_record_state_code` | `Code<review_record_state>` | **R** | Draft/recorded/amended/entered-in-error source context. | No additional requiredness condition; preserve actual source meaning. |
| `review_note` | `Text` | **C** | What was actually considered/concluded. | Required when recorded; do not generate from upload/receipt. |
| `resulting_action_text` | `Text` | **O** | Recorded consequence, separate from actual performed work. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Exact evidence reviewed is in review_evidence_link. No required fake evidence if review concerns direct findings; provenance must state its actual basis.

<a id="dictionary-record-review-evidence-link"></a>

<a id="review_evidence_link"></a>

#### `review_evidence_link`

Exact review-to-evidence version association.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_review_id` | `UUID` → [clinical_review.id](#dictionary-record-clinical-review) | **R** | Review being supported. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](#dictionary-record-evidence-version) | **R** | Exact source version actually considered. | No additional requiredness condition; preserve actual source meaning. |
| `reviewed_scope` | `Text` | **O** | Relevant page/item/region or recorded scope. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Why this version is associated with that review. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-contact-evidence-link"></a>

<a id="contact_evidence_link"></a>

#### `contact_evidence_link`

Source note/document associated with a contact.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](clinical-context.md#dictionary-record-clinical-contact) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](#dictionary-record-evidence-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `documentation_purpose_code` | `Code<documentation_purpose>` | **R** | Documents/received-for/reference scope, not automatic review. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-assessment-evidence-link"></a>

<a id="assessment_evidence_link"></a>

#### `assessment_evidence_link`

Source documentation of an assessment.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_assessment_id` | `UUID` → [clinical_assessment.id](clinical-context.md#dictionary-record-clinical-assessment) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](#dictionary-record-evidence-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-assessment-review-link"></a>

<a id="assessment_review_link"></a>

#### `assessment_review_link`

Attributed review supporting this assessment.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_assessment_id` | `UUID` → [clinical_assessment.id](clinical-context.md#dictionary-record-clinical-assessment) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `clinical_review_id` | `UUID` → [clinical_review.id](#dictionary-record-clinical-review) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-plan-review-link"></a>

<a id="plan_review_link"></a>

#### `plan_review_link`

Actual review supporting this plan proposal/version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_version_id` | `UUID` → [plan_version.id](plans-and-work.md#dictionary-record-plan-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `clinical_review_id` | `UUID` → [clinical_review.id](#dictionary-record-clinical-review) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-evidence-revision-link"></a>

<a id="evidence_revision_link"></a>

#### `evidence_revision_link`

Directional amended/superseding evidence relationship.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `new_evidence_version_id` | `UUID` → [evidence_version.id](#dictionary-record-evidence-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `prior_evidence_version_id` | `UUID` → [evidence_version.id](#dictionary-record-evidence-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `change_scope_note` | `Text` | **R** | What the source states changed. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No self/circular source revision; amendment does not create another performed test/procedure or receipt.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
