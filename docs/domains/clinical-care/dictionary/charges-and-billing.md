# Charges and billing

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-estimate-version"></a>

<a id="estimate_version"></a>

#### `estimate_version`

Priced proposal scope, not a bill or collection.

**Inherits:** Common + Subject, Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `estimate_title` | `Text` | **R** | Meaningful priced-scope description. | No additional requiredness condition; preserve actual source meaning. |
| `version_label` | `Text` | **O** | Source version designation. | No additional requiredness condition; preserve actual source meaning. |
| `estimate_scope_code` | `Code<estimate_scope>` | **R** | Cumulative/remaining/other explicitly stated amount meaning. | No additional requiredness condition; preserve actual source meaning. |
| `estimate_state_code` | `Code<estimate_state>` | **R** | Draft/issued/revised/withdrawn source context. | No additional requiredness condition; preserve actual source meaning. |
| `priced_scope_note` | `Text` | **R** | What the amount includes/excludes. | No additional requiredness condition; preserve actual source meaning. |
| `issued_on` | `Date` | **O** | Source issue date if known. | No additional requiredness condition; preserve actual source meaning. |
| `financial_issuer_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known issuer/creditor, not necessarily treating facility. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** On issued/priced known estimate require amount/currency; partial/unknown source may be retained but cannot be represented as priced.

<a id="dictionary-record-charge-item"></a>

<a id="charge_item"></a>

#### `charge_item`

Separately supported charge/basis, not automatic clinical completion.

**Inherits:** Common + Subject, Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `charge_description` | `Text` | **R** | Particular stated service/item/package basis. | No additional requiredness condition; preserve actual source meaning. |
| `charge_state_code` | `Code<charge_state>` | **R** | Proposed/issued/corrected/void source context, not clinical state. | No additional requiredness condition; preserve actual source meaning. |
| `agreed_basis_note` | `Text` | **R** | Agreement/rate/period/scope supporting the amount. | No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `Decimal` | **O** | Source charging quantity, not presumed performed count. | No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `Text` | **C** | Meaning of supplied quantity. | Required when the corresponding quantity is supplied; otherwise null. |
| `unit_price` | `Decimal` | **O** | Exact stated price per source unit, not inferred. | No additional requiredness condition; preserve actual source meaning. |
| `financial_issuer_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known party asserting the charge. | No additional requiredness condition; preserve actual source meaning. |
| `unit_price_currency_code` | `CurrencyCode` | **C** | Currency of unit_price independently of whether a total is known. | Required with unit_price. Paired independently from Amount.currency_code, which remains null if total unknown; no currency/total inferred. |
| `price_unit_description` | `Text` | **C** | Source basis to which unit_price applies, such as one recorded session. | Required with unit_price unless the actual quantity_unit already describes the identical price basis. Otherwise preserve the uninterpretable raw price in source evidence, not a guessed structured unit price. |

**Record rule:** Issued charge needs known amount/currency and actual basis; no tax/rate/payer or automatic-posting rule selected. A known unit_price can coexist with amount_state_code=unknown and null total amount/currency: require its own unit_price_currency_code and actual price-unit basis. No inferred quantity, total or FX conversion.

<a id="dictionary-record-bill"></a>

<a id="bill"></a>

#### `bill`

Issuer’s financial document, not a clinical plan or payment.

**Inherits:** Common + Subject, Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `bill_reference` | `Text` | **O** | Original bill number, not this row public_id. | No additional requiredness condition; preserve actual source meaning. |
| `bill_issuer_label` | `Text` | **C** | Source issuer if no known party reference. | Require issuer party or original label before treating as issued. |
| `bill_issuer_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known issuing party. | No additional requiredness condition; preserve actual source meaning. |
| `bill_state_code` | `Code<bill_state>` | **R** | Draft/issued/amended/void source context. | No additional requiredness condition; preserve actual source meaning. |
| `bill_date` | `Date` | **C** | Actual source civil issue date. | Required if known at issue; missing source date needs explicit source limitation. |
| `source_limitation_note` | `Text` | **O** | Uncertain/missing original amount/date/issuer context. | No additional requiredness condition; preserve actual source meaning. |
| `replaces_bill_id` | `UUID` → [bill.id](#dictionary-record-bill) | **O** | Original document amended/replaced, not a self-link. | No additional requiredness condition; preserve actual source meaning. |
| `amount_scope_note` | `Text` | **R** | What the bill total represents. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Issued representation requires known total/currency or explicit unverified source state; never invent lines/tax or certified liability from unknown source.

<a id="dictionary-record-bill-item"></a>

<a id="bill_item"></a>

#### `bill_item`

One original bill-line/portion, not a guessed allocation.

**Inherits:** Common + Provenance, Amount. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `bill_id` | `UUID` → [bill.id](#dictionary-record-bill) | **R** | Owning bill. | No additional requiredness condition; preserve actual source meaning. |
| `description` | `Text` | **R** | Original line/portion description. | No additional requiredness condition; preserve actual source meaning. |
| `line_reference` | `Text` | **O** | Source line designation. | No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `Decimal` | **O** | Actual supplied billing quantity. | No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `Text` | **C** | Unit for supplied quantity. | Required when the corresponding quantity is supplied; otherwise null. |
| `responsibility_basis` | `Text` | **O** | Source-supported party/portion basis, not inferred patient debt. | No additional requiredness condition; preserve actual source meaning. |
| `responsible_party_id` | `UUID` → [party.id](../../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known relevant funding party if source establishes it. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Known item amount/currency needed before monetary item allocation; line amount belongs to its parent bill currency unless source explicitly requires later conversion design.

<a id="dictionary-record-estimate-plan-item-link"></a>

<a id="estimate_plan_item_link"></a>

#### `estimate_plan_item_link`

Proposal scope priced in this estimate version.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `estimate_version_id` | `UUID` → [estimate_version.id](#dictionary-record-estimate-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `UUID` → [plan_item_version.id](plans-and-work.md#dictionary-record-plan-item-version) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `pricing_scope_code` | `Code<pricing_scope>` | **R** | Item-specific/grouped/included/unknown source meaning. | No additional requiredness condition; preserve actual source meaning. |
| `quoted_amount` | `Decimal` | **O** | Source-stated amount for this scope, not inferred split. | No additional requiredness condition; preserve actual source meaning. |
| `currency_code` | `CurrencyCode` | **C** | Currency of quoted_amount. | Required with quoted_amount; compatible with estimate. |
| `priced_scope_note` | `Text` | **R** | Which intended work/period is priced or included. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Only compare item sums to parent total when the source declares complete/additive line coverage; a cumulative estimate is not an extra bill.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-estimate-charge-link"></a>

<a id="estimate_charge_link"></a>

#### `estimate_charge_link`

Estimate/source reference relevant to charge basis.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `estimate_version_id` | `UUID` → [estimate_version.id](#dictionary-record-estimate-version) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `charge_item_id` | `UUID` → [charge_item.id](#dictionary-record-charge-item) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `pricing_relationship_note` | `Text` | **R** | Proposal versus actual charge scope and source basis. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** No automatic charge/posting/price overwrite on plan revision.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-charge-work-link"></a>

<a id="charge_work_link"></a>

#### `charge_work_link`

Actual work evidence supporting agreed charge basis.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `charge_item_id` | `UUID` → [charge_item.id](#dictionary-record-charge-item) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `performed_work_id` | `UUID` → [performed_work.id](plans-and-work.md#dictionary-record-performed-work) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `supported_scope_note` | `Text` | **R** | Item/session/package portion actually supported. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A package may concern several actions; no one-to-one procedure/anatomy/charge assumption.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-bill-item-charge-link"></a>

<a id="bill_item_charge_link"></a>

#### `bill_item_charge_link`

Source charge supporting a stated bill line.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `bill_item_id` | `UUID` → [bill_item.id](#dictionary-record-bill-item) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `charge_item_id` | `UUID` → [charge_item.id](#dictionary-record-charge-item) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `association_kind_code` | `Code<bill_charge_association>` | **R** | Evidence reference or explicitly apportioned amount. | No additional requiredness condition; preserve actual source meaning. |
| `attributed_amount` | `Decimal` | **C** | Source-supported split amount, not a guessed allocation. | Required only when association_kind explicitly apportions money. |
| `currency_code` | `CurrencyCode` | **C** | Currency of attributed_amount. | Required with attributed_amount; compatible with bill/charge. |

**Record rule:** Evidence-only links are not additive allocations; do not double sum several supporting charges.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
