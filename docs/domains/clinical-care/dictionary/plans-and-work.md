# Plans and work

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-plan-version"></a>

<a id="plan_version"></a>

#### `plan_version`

An authored version of a clinical proposal, not work already performed.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_title` | `Text` | **R** | Meaningful proposal description. | No additional requiredness condition; preserve actual source meaning. |
| `version_label` | `Text` | **O** | Source/version label if known. | No additional requiredness condition; preserve actual source meaning. |
| `plan_record_state_code` | `Code<plan_record_state>` | **R** | Draft/issued/revised/withdrawn source context, not completed treatment. | No additional requiredness condition; preserve actual source meaning. |
| `author_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known clinical author. | No additional requiredness condition; preserve actual source meaning. |
| `author_label` | `Text` | **O** | Original clinical author if not locally associated. | No additional requiredness condition; preserve actual source meaning. |
| `authored_at` | `Instant` | **O** | Known authoring instant. | No additional requiredness condition; preserve actual source meaning. |
| `issued_at` | `Instant` | **C** | Actually issued instant when known. | If date-only/unknown preserve issued_on/source timing note; never use created_at as substitute. |
| `issued_on` | `Date` | **O** | Issue date if exact time unknown. | No additional requiredness condition; preserve actual source meaning. |
| `revision_reason` | `Text` | **C** | Recorded reason/scope of revised proposal. | Required when claiming revision; preserve original unknown reason explicitly if source incomplete. |
| `source_timing_note` | `Text` | **O** | Partial/uncertain source timing. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-plan-item-intent"></a>

<a id="plan_item_intent"></a>

#### `plan_item_intent`

Identity of particular intended work, not a tooth or a performed action.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `intent_description` | `Text` | **R** | Clinical intent whose identity is being retained. | No additional requiredness condition; preserve actual source meaning. |
| `identity_basis` | `Text` | **R** | Actual reason this is considered one intent across descriptions. | No additional requiredness condition; preserve actual source meaning. |
| `source_intent_ref` | `Text` | **O** | Original source item reference. | No additional requiredness condition; preserve actual source meaning. |
| `source_intent_issuer` | `Text` | **C** | Source scope of source_intent_ref. | Required when the corresponding source reference/code is supplied; otherwise null. |
| `identity_uncertainty_note` | `Text` | **O** | Unresolved same-versus-replaced intent interpretation. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Same tooth, label or price never establishes same intent. Changed intent needs explicit replacement link; no automatic matching.

<a id="dictionary-record-plan-item-version"></a>

<a id="plan_item_version"></a>

#### `plan_item_version`

Particular item description within one plan version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_version_id` | `UUID` → [plan_version.id](#dictionary-record-plan-version) | **R** | Proposal/version containing this description. | No additional requiredness condition; preserve actual source meaning. |
| `plan_item_intent_id` | `UUID` → [plan_item_intent.id](#dictionary-record-plan-item-intent) | **R** | Meaningful intended-work identity. | No additional requiredness condition; preserve actual source meaning. |
| `intended_work_description` | `Text` | **R** | What this version actually proposes. | No additional requiredness condition; preserve actual source meaning. |
| `stage_label` | `Text` | **O** | Source stage/sequence context; not every service needs one. | No additional requiredness condition; preserve actual source meaning. |
| `sequence_number` | `Integer` | **O** | Source-defined sequence where meaningful, not a completion count. | No additional requiredness condition; preserve actual source meaning. |
| `scope_note` | `Text` | **R** | Included/excluded/intended scope and uncertainty. | No additional requiredness condition; preserve actual source meaning. |
| `item_disposition_code` | `Code<item_disposition>` | **R** | Proposed/accepted/deferred/replaced/withdrawn as actually recorded; not proof of performance. | No additional requiredness condition; preserve actual source meaning. |
| `planned_start_on` | `Date` | **O** | Source intended timing; not actual event. | No additional requiredness condition; preserve actual source meaning. |
| `planned_end_on` | `Date` | **O** | Planned range end if supplied. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-performed-work"></a>

<a id="performed_work"></a>

#### `performed_work`

Documented actual/partial/nonperformed work account, not a calendar completion.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `clinical_contact_id` | `UUID` → [clinical_contact.id](clinical-context.md#dictionary-record-clinical-contact) | **O** | Known actual contact; no fabricated one for outside work. | No additional requiredness condition; preserve actual source meaning. |
| `work_description` | `Text` | **R** | Actual action or documented nonperformance context. | No additional requiredness condition; preserve actual source meaning. |
| `work_completion_code` | `Code<work_completion>` | **R** | complete/partial/not_performed/reported_unknown; draft code family. | No additional requiredness condition; preserve actual source meaning. |
| `actual_scope_note` | `Text` | **R** | What was actually done/not done and known limits. | No additional requiredness condition; preserve actual source meaning. |
| `performer_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known actual performer. | No additional requiredness condition; preserve actual source meaning. |
| `performer_label` | `Text` | **C** | Source-described performer if not locally associated. | For source-recorded complete/partial work require performer_person_id, source label or explicit unknown reason; no fabricated clinical actor. |
| `performer_unknown_reason` | `Text` | **C** | Why original performer cannot be identified. | For source-recorded complete/partial work require performer_person_id, source label or explicit unknown reason; no fabricated clinical actor. |
| `quantity_performed` | `Decimal` | **O** | Actual source-stated quantity, not planned amount. | No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `Text` | **C** | Meaning of supplied quantity_performed. | Required when the corresponding quantity is supplied; otherwise null. |

**Record rule:** For a documented completed/partial source action require performer person/label/unknown reason and actual source/time precision. Work-plan and target links identify actual source scope; no charges generated automatically.

<a id="dictionary-record-work-plan-link"></a>

<a id="work_plan_link"></a>

#### `work_plan_link`

Association of actual work with an exact proposed item version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `performed_work_id` | `UUID` → [performed_work.id](#dictionary-record-performed-work) | **R** | Recorded actual work. | No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `UUID` → [plan_item_version.id](#dictionary-record-plan-item-version) | **R** | Exact associated item version. | No additional requiredness condition; preserve actual source meaning. |
| `link_purpose_code` | `Code<work_plan_link_purpose>` | **R** | Instruction-used/fulfilment versus retrospective reference; distinguish them. | No additional requiredness condition; preserve actual source meaning. |
| `fulfilled_scope_note` | `Text` | **R** | What portion/source meaning is associated. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Evidence supporting the version/scope association. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A retrospective relation must not be treated as the instruction used at event time or duplicate work against P2.

<a id="dictionary-record-follow-up-item"></a>

<a id="follow_up_item"></a>

#### `follow_up_item`

Particular unfinished clinical action, not a compulsory global case/queue.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `proposing_review_id` | `UUID` → [clinical_review.id](evidence-and-review.md#dictionary-record-clinical-review) | **O** | Review that left the item where present. | No additional requiredness condition; preserve actual source meaning. |
| `action_description` | `Text` | **R** | Specific unfinished/proposed work. | No additional requiredness condition; preserve actual source meaning. |
| `follow_up_state_code` | `Code<follow_up_state>` | **R** | Proposed/accepted/in-progress/resolved/deferred/cancelled/unknown documented meaning. | No additional requiredness condition; preserve actual source meaning. |
| `reason_text` | `Text` | **R** | Why this item exists/remains. | No additional requiredness condition; preserve actual source meaning. |
| `maintaining_function` | `Text` | **R** | Last attributed responsible function/source, not a legal ownership conclusion. | No additional requiredness condition; preserve actual source meaning. |
| `intended_receiver` | `Text` | **O** | Proposed next receiving function/person. | No additional requiredness condition; preserve actual source meaning. |
| `intended_review_on` | `Date` | **O** | Actually stated timing, not inferred urgency. | No additional requiredness condition; preserve actual source meaning. |
| `resolution_evidence` | `Text` | **C** | What supports claimed resolution. | Required when resolved; money closure alone not sufficient. |

<a id="dictionary-record-handoff-record"></a>

<a id="handoff_record"></a>

#### `handoff_record`

One proposed/sent/received/accepted handoff account.

**Inherits:** Common + Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `follow_up_item_id` | `UUID` → [follow_up_item.id](#dictionary-record-follow-up-item) | **R** | Exact remaining action. | No additional requiredness condition; preserve actual source meaning. |
| `sending_function` | `Text` | **R** | Who sent/proposed the work as recorded. | No additional requiredness condition; preserve actual source meaning. |
| `intended_receiving_function` | `Text` | **R** | Proposed destination. | No additional requiredness condition; preserve actual source meaning. |
| `handoff_result_code` | `Code<handoff_result>` | **R** | Proposed/sent/received/accepted/declined/unknown; not universal statuses. | No additional requiredness condition; preserve actual source meaning. |
| `actual_receiving_function` | `Text` | **C** | Receiver actually evidenced. | Required when accepted/declined if known, otherwise source uncertainty note required. |
| `acceptance_evidence` | `Text` | **C** | What supports actual acceptance. | Required to label accepted; a sent message is not acceptance. |
| `limitation_note` | `Text` | **O** | Remaining uncertainty or work. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-plan-assessment-link"></a>

<a id="plan_assessment_link"></a>

#### `plan_assessment_link`

Assessment/evidence basis of this proposal.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_version_id` | `UUID` → [plan_version.id](#dictionary-record-plan-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `clinical_assessment_id` | `UUID` → [clinical_assessment.id](clinical-context.md#dictionary-record-clinical-assessment) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-plan-revision-link"></a>

<a id="plan_revision_link"></a>

#### `plan_revision_link`

Directional revised-plan source relationship.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `new_plan_version_id` | `UUID` → [plan_version.id](#dictionary-record-plan-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `prior_plan_version_id` | `UUID` → [plan_version.id](#dictionary-record-plan-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `revision_scope` | `Text` | **R** | What proposal changed and why as documented. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No self/circular revision; links do not reperform or erase actual history. Branch/merge only with explicit source meaning.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-plan-intent-replacement-link"></a>

<a id="plan_intent_replacement_link"></a>

#### `plan_intent_replacement_link`

Changed new intent replacing a particular prior proposal.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `new_intent_id` | `UUID` → [plan_item_intent.id](#dictionary-record-plan-item-intent) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `prior_intent_id` | `UUID` → [plan_item_intent.id](#dictionary-record-plan-item-intent) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `decision_evidence_version_id` | `UUID` → [evidence_version.id](evidence-and-review.md#dictionary-record-evidence-version) | **O** | Actual source decision/version where known. | No additional requiredness condition; preserve actual source meaning. |
| `replacement_scope` | `Text` | **R** | What changed; distinguish unchanged intent reuse. | No additional requiredness condition; preserve actual source meaning. |
| `decision_on` | `Date` | **O** | Source decision date if known. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No self/circular replacement or tooth/name/code matching. Completed work retains actual prior plan item/version.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-plan-item-target-link"></a>

<a id="plan_item_target_link"></a>

#### `plan_item_target_link`

Targets actually intended by this item version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `plan_item_version_id` | `UUID` → [plan_item_version.id](#dictionary-record-plan-item-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `anatomical_target_id` | `UUID` → [anatomical_target.id](clinical-context.md#dictionary-record-anatomical-target) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `intended_scope_note` | `Text` | **R** | Recorded intended surface/side/region/scope. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-work-target-link"></a>

<a id="work_target_link"></a>

#### `work_target_link`

Actual targets of this recorded work.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `performed_work_id` | `UUID` → [performed_work.id](#dictionary-record-performed-work) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `anatomical_target_id` | `UUID` → [anatomical_target.id](clinical-context.md#dictionary-record-anatomical-target) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `actual_scope_note` | `Text` | **R** | Actual source scope, not copied automatically from plan. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-work-evidence-link"></a>

<a id="work_evidence_link"></a>

#### `work_evidence_link`

Exact source evidence documenting/supporting actual work.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `performed_work_id` | `UUID` → [performed_work.id](#dictionary-record-performed-work) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_version_id` | `UUID` → [evidence_version.id](evidence-and-review.md#dictionary-record-evidence-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `evidence_role_code` | `Code<work_evidence_role>` | **R** | Documents/reports/supports stated actual scope. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-follow-up-plan-item-link"></a>

<a id="follow_up_plan_item_link"></a>

#### `follow_up_plan_item_link`

Exact proposal/version left pending or under review.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `follow_up_item_id` | `UUID` → [follow_up_item.id](#dictionary-record-follow-up-item) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `UUID` → [plan_item_version.id](#dictionary-record-plan-item-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `remaining_scope_note` | `Text` | **R** | Which intended work remains and its actual decision basis. | No additional requiredness condition; preserve actual source meaning. |

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
