# Collections and refunds

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-collection"></a>

<a id="collection"></a>

#### `collection`

Original received/asserted collection or advance, not internal credit or a second bank deposit.

**Inherits:** Common + Provenance, EventTime, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `collection_kind_code` | `Code<collection_kind>` | **R** | Payment/advance or stated original collection purpose. | No additional requiredness condition; preserve actual source meaning. |
| `realisation_state_code` | `Code<realisation_state>` | **R** | Asserted/pending/confirmed/failed/reversed source state. | No additional requiredness condition; preserve actual source meaning. |
| `receiving_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known creditor/recipient business. | No additional requiredness condition; preserve actual source meaning. |
| `receiving_party_label` | `Text` | **C** | Original recipient when no party association. | Required before confirmed financial use if receiving_party_id is absent; unresolved source stays unverified. |
| `paid_by_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known actual funding party, not automatically patient. | No additional requiredness condition; preserve actual source meaning. |
| `paid_by_label` | `Text` | **O** | Original payer statement if known. | No additional requiredness condition; preserve actual source meaning. |
| `receipt_reference` | `Text` | **O** | Institution-issued receipt reference. | No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference` | `Text` | **O** | Distinct external movement reference. | No additional requiredness condition; preserve actual source meaning. |
| `confirmation_evidence` | `Text` | **C** | Actual realisation evidence. | Required when confirmed; receipt/reference alone not independent confirmation. |
| `unmatched_reason` | `Text` | **O** | Why bill/payer/subject allocation remains unresolved. | No additional requiredness condition; preserve actual source meaning. |
| `payment_method_code` | `Code<payment_method>` | **R** | Cash/transfer/card/cheque/other/unknown source method; no network rule selected. | No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference_issuer` | `Text` | **C** | Source bank/payment-provider scope of transaction_reference. | Required when transaction_reference supplied; if originally unknown, preserve source limitation and never use it as globally unique proof. |

**Record rule:** Require amount/currency and identified receiving context before confirmed application. One collection may fund several bills/subjects under actual agreement; do not force a single patient subject.

<a id="dictionary-record-payment-allocation"></a>

<a id="payment_allocation"></a>

#### `payment_allocation`

Application of one actual source collection to one bill, optionally a known item.

**Inherits:** Common + Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `collection_id` | `UUID` → [collection.id](#dictionary-record-collection) | **R** | Original collection being applied. | No additional requiredness condition; preserve actual source meaning. |
| `bill_id` | `UUID` → [bill.id](charges-and-billing.md#dictionary-record-bill) | **R** | Bill receiving application. | No additional requiredness condition; preserve actual source meaning. |
| `bill_item_id` | `UUID` → [bill_item.id](charges-and-billing.md#dictionary-record-bill-item) | **O** | Item-level detail only when supported. | No additional requiredness condition; preserve actual source meaning. |
| `allocation_state_code` | `Code<allocation_state>` | **R** | Proposed/confirmed/reversed/corrected source meaning. | No additional requiredness condition; preserve actual source meaning. |
| `allocation_basis` | `Text` | **R** | Evidence for intended application and party/currency scope. | No additional requiredness condition; preserve actual source meaning. |
| `applied_at` | `Instant` | **O** | Actual application time if known. | No additional requiredness condition; preserve actual source meaning. |
| `corrects_allocation_id` | `UUID` → [payment_allocation.id](#dictionary-record-payment-allocation) | **O** | Prior application corrected, preserving original context. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Before confirmed require known positive amount/currency, realised collection, compatible issuer/responsibility scope and bill/item relationship. Active allocations plus actual returned amounts must not exceed available original collection without separately designed credit/correction sources.

<a id="dictionary-record-refund-request"></a>

<a id="refund_request"></a>

#### `refund_request`

Requested repayment/recipient, not approval or actual payout.

**Inherits:** Common + Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `request_state_code` | `Code<refund_request_state>` | **R** | Draft/submitted/withdrawn/unknown source context. | No additional requiredness condition; preserve actual source meaning. |
| `reason_text` | `Text` | **R** | Actual stated refund reason. | No additional requiredness condition; preserve actual source meaning. |
| `requester_person_id` | `UUID` → [person.id](people-and-access.md#dictionary-record-person) | **O** | Known applicant. | No additional requiredness condition; preserve actual source meaning. |
| `requester_label` | `Text` | **C** | Source applicant if not locally known. | Require known requester/stating person or meaningful original label/explicit source uncertainty; never invent a local person. |
| `proposed_payee_label` | `Text` | **O** | Requested recipient, not established entitlement. | No additional requiredness condition; preserve actual source meaning. |
| `requested_on` | `Date` | **O** | Actual request date if known. | No additional requiredness condition; preserve actual source meaning. |
| `supporting_evidence_note` | `Text` | **O** | Original bills/receipts/source documentation. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Submitted amount/currency required if stated; incomplete original request can be captured unknown without inventing approved value.

<a id="dictionary-record-refund-decision"></a>

<a id="refund_decision"></a>

#### `refund_decision`

Checked financial disposition distinct from request and execution.

**Inherits:** Common + Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `refund_request_id` | `UUID` → [refund_request.id](#dictionary-record-refund-request) | **O** | Original request when known. | No additional requiredness condition; preserve actual source meaning. |
| `decision_state_code` | `Code<refund_decision_state>` | **R** | Pending/approved/declined/unknown source context. | No additional requiredness condition; preserve actual source meaning. |
| `decision_reason` | `Text` | **R** | Actual financial basis and scope. | No additional requiredness condition; preserve actual source meaning. |
| `reviewer_actor_id` | `UUID` → [actor.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known approving/reviewing actor, not implied by updated_by. | No additional requiredness condition; preserve actual source meaning. |
| `source_reviewer_label` | `Text` | **O** | Original decision-maker where not locally bound. | No additional requiredness condition; preserve actual source meaning. |
| `payee_basis` | `Text` | **C** | Checked recipient basis. | Required for approved if source supports approval; not inferred from original payer or bank label. |
| `decision_evidence` | `Text` | **C** | Support for asserted approved/declined decision. | Required when asserting approved/declined; retain actual attribution or source limitation rather than inventing approval. |
| `decided_at` | `Instant` | **O** | Actual decision time if known. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** An approved local decision requires known nonnegative amount/currency and attribution/evidence; actual rights/approval limits stay outside this dictionary.

<a id="dictionary-record-refund-payout"></a>

<a id="refund_payout"></a>

#### `refund_payout`

Actual/asserted outward repayment distinct from authorisation.

**Inherits:** Common + Provenance, EventTime, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `refund_decision_id` | `UUID` → [refund_decision.id](#dictionary-record-refund-decision) | **O** | Known source authorisation; unknown external linkage not fabricated. | No additional requiredness condition; preserve actual source meaning. |
| `payout_state_code` | `Code<refund_payout_state>` | **R** | Instructed/pending/confirmed/failed/reversed/unknown source context. | No additional requiredness condition; preserve actual source meaning. |
| `payee_label` | `Text` | **R** | Actual or intended recipient as source states. | No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference` | `Text` | **O** | External payment reference, not proof of receipt. | No additional requiredness condition; preserve actual source meaning. |
| `confirmation_evidence` | `Text` | **C** | Actual realised payout evidence. | Required when confirmed. |
| `source_authorisation_note` | `Text` | **C** | Reason/basis when no local decision link exists. | Required when refund_decision_id is absent; not authorisation to execute a future live payout. |
| `remaining_difference_note` | `Text` | **O** | Pending/unmatched/failed amount or source uncertainty. | No additional requiredness condition; preserve actual source meaning. |
| `payment_method_code` | `Code<payment_method>` | **R** | Actual/intended outward payment method as source states. | No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference_issuer` | `Text` | **C** | Source issuer of external payout reference. | Required when transaction_reference supplied; unknown original scope stays unverified in provenance, not a guessed bank. |

**Record rule:** Require known amount/currency before confirmed payout. Missing local decision is not permission to pay; authority must be separately verified before any future live execution.

<a id="dictionary-record-refund-request-collection-link"></a>

<a id="refund_request_collection_link"></a>

#### `refund_request_collection_link`

Original collections claimed as repayment basis.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `refund_request_id` | `UUID` → [refund_request.id](#dictionary-record-refund-request) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `collection_id` | `UUID` → [collection.id](#dictionary-record-collection) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `requested_return_amount` | `Decimal` | **O** | Original amount requested from this source if specified. | No additional requiredness condition; preserve actual source meaning. |
| `currency_code` | `CurrencyCode` | **C** | Currency of requested_return_amount. | Required when amount supplied. |

**Record rule:** Request/source reference does not establish entitlement or approved repayment.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-refund-payout-collection-link"></a>

<a id="refund_payout_collection_link"></a>

#### `refund_payout_collection_link`

Attributed source amounts actually returned by a payout.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `refund_payout_id` | `UUID` → [refund_payout.id](#dictionary-record-refund-payout) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `collection_id` | `UUID` → [collection.id](#dictionary-record-collection) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `mapping_state_code` | `Code<financial_mapping_state>` | **R** | Proposed/confirmed/uncertain allocation meaning. | No additional requiredness condition; preserve actual source meaning. |
| `returned_amount` | `Decimal` | **C** | Amount attributed to this original collection. | Required and positive when confirmed. |
| `currency_code` | `CurrencyCode` | **C** | Currency of returned_amount. | Required with returned_amount; compatible with original collection and payout. |

**Record rule:** Confirmed mappings must reconcile to the actual payout/source availability. A realised but unmatched payout may exist without fabricated confirmed source attribution.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
