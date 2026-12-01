# Decisions and communication

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-scoped-care-decision"></a>

<a id="scoped_care_decision"></a>

#### `scoped_care_decision`

Action/version-specific explanation, acceptance, refusal or uncertainty; no blanket consent.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `decision_purpose` | `Text` | **R** | Particular clinical work/explanation scope. | No additional requiredness condition; preserve actual source meaning. |
| `decision_result_code` | `Code<care_decision_result>` | **R** | Actual recorded acceptance/refusal/deferral/unknown meaning. | No additional requiredness condition; preserve actual source meaning. |
| `stating_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known patient/representative making statement. | No additional requiredness condition; preserve actual source meaning. |
| `stating_person_label` | `Text` | **C** | Original stating person when no local association. | Require known requester/stating person or meaningful original label/explicit source uncertainty; never invent a local person. |
| `stated_capacity` | `Text` | **R** | Patient/helper/claimed representative or other source capacity. | No additional requiredness condition; preserve actual source meaning. |
| `authority_evidence_note` | `Text` | **O** | Particular action authority evidence and uncertainty. | No additional requiredness condition; preserve actual source meaning. |
| `decision_note` | `Text` | **R** | Actual scope/options/limits as recorded. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No universal legal consent policy or financial approval is inferred. Version links keep exact planned/performed/evidence scope.

<a id="dictionary-record-communication"></a>

<a id="communication"></a>

#### `communication`

Particular message/document transmission and actual result, not review or authority.

**Inherits:** Common + Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `purpose` | `Text` | **R** | Why this communication exists. | No additional requiredness condition; preserve actual source meaning. |
| `intended_recipient` | `Text` | **R** | Who was intended to receive it. | No additional requiredness condition; preserve actual source meaning. |
| `channel_code` | `Code<communication_channel>` | **R** | Actual channel/source. | No additional requiredness condition; preserve actual source meaning. |
| `communication_result_code` | `Code<communication_result>` | **R** | Draft/sent/delivered/acknowledged/failed/unknown documented result. | No additional requiredness condition; preserve actual source meaning. |
| `content_summary` | `Text` | **R** | What was communicated, including version/scope. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](evidence-and-review.md#dictionary-record-evidence-version) | **O** | Exact document/version sent if applicable. | No additional requiredness condition; preserve actual source meaning. |
| `receipt_evidence` | `Text` | **C** | Actual support for delivery/acknowledgement. | Required when asserting such result; no automatic comprehension/acceptance. |

<a id="dictionary-record-plan-item-decision-link"></a>

<a id="plan_item_decision_link"></a>

#### `plan_item_decision_link`

Decision concerning this exact proposed scope/version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_item_version_id` | `UUID` → [plan_item_version.id](plans-and-work.md#dictionary-record-plan-item-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `scoped_care_decision_id` | `UUID` → [scoped_care_decision.id](#dictionary-record-scoped-care-decision) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `decision_scope_note` | `Text` | **R** | What work/version the source decision applies to. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-work-decision-link"></a>

<a id="work_decision_link"></a>

#### `work_decision_link`

Decision/reference connected to this actual work.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `performed_work_id` | `UUID` → [performed_work.id](plans-and-work.md#dictionary-record-performed-work) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `scoped_care_decision_id` | `UUID` → [scoped_care_decision.id](#dictionary-record-scoped-care-decision) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `association_purpose_code` | `Code<work_decision_purpose>` | **R** | Scope of actual decision relation; retrospective reference not automatically pre-work authority. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-decision-evidence-link"></a>

<a id="decision_evidence_link"></a>

#### `decision_evidence_link`

Exact source supporting the particular care decision.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `scoped_care_decision_id` | `UUID` → [scoped_care_decision.id](#dictionary-record-scoped-care-decision) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](evidence-and-review.md#dictionary-record-evidence-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-decision-communication-link"></a>

<a id="decision_communication_link"></a>

#### `decision_communication_link`

Actual communication about a particular scoped decision.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `scoped_care_decision_id` | `UUID` → [scoped_care_decision.id](#dictionary-record-scoped-care-decision) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `communication_id` | `UUID` → [communication.id](#dictionary-record-communication) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `communicated_scope_note` | `Text` | **R** | Version/scope intended or actually communicated. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
