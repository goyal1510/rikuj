# Specimens and devices

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dictionary-record-specimen"></a>

<a id="specimen"></a>

#### `specimen`

Actual source or derived material; not patient identity or collection event.

**Inherits:** Common + Subject, Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `material_description` | `Text` | **R** | Actual material context, without inferred origin. | No additional requiredness condition; preserve actual source meaning. |
| `specimen_reference` | `Text` | **O** | Source accession/specimen label. | No additional requiredness condition; preserve actual source meaning. |
| `reference_issuer` | `Text` | **C** | Source scope of specimen_reference. | Required when the corresponding source reference/code is supplied; otherwise null. |
| `collection_at` | `Instant` | **O** | Exact collection event when known. | No additional requiredness condition; preserve actual source meaning. |
| `collection_on` | `Date` | **O** | Date-only collection if known. | No additional requiredness condition; preserve actual source meaning. |
| `received_at` | `Instant` | **O** | Actual receipt, not collection. | No additional requiredness condition; preserve actual source meaning. |
| `specimen_origin_code` | `Code<specimen_origin>` | **R** | Collected/derived/received_unknown source meaning. | No additional requiredness condition; preserve actual source meaning. |
| `container_reference` | `Text` | **O** | Container/source context, distinct from specimen. | No additional requiredness condition; preserve actual source meaning. |
| `condition_note` | `Text` | **O** | Source condition/acceptance/uncertainty. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Anatomical origin is associated with source evidence/request/work; derivation is explicit link, no new collection inferred.

<a id="dictionary-record-specimen-custody"></a>

<a id="specimen_custody"></a>

#### `specimen_custody`

Actual/reported material movement or acceptance.

**Inherits:** Common + Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `specimen_id` | `UUID` → [specimen.id](#dictionary-record-specimen) | **R** | Material concerned. | No additional requiredness condition; preserve actual source meaning. |
| `sending_custodian` | `Text` | **C** | Source custodian as stated. | At least known origin/destination or explicit limitation required. |
| `receiving_custodian` | `Text` | **C** | Intended/actual receiver as stated. | Required for claimed receipt/return into custody when known; missing receiver requires limitation_note and cannot prove named acceptance. |
| `custody_event_code` | `Code<custody_event>` | **R** | Dispatch/receipt/return/hold/disposition or recorded source purpose. | No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `Decimal` | **O** | Source-stated transferred quantity. | No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `Text` | **C** | Unit when quantity provided. | Required when the corresponding quantity is supplied; otherwise null. |
| `acceptance_evidence` | `Text` | **C** | Evidence for asserted actual acceptance. | Required when claiming actual receipt/acceptance; absent evidence cannot be promoted from dispatch. |
| `limitation_note` | `Text` | **O** | Unknown custodian/quantity/source or discrepancy. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-product-definition"></a>

<a id="product_definition"></a>

#### `product_definition`

Model/type/catalogue description, not a physical patient-linked unit.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `product_name` | `Text` | **R** | Source product/model description. | No additional requiredness condition; preserve actual source meaning. |
| `manufacturer_name` | `Text` | **O** | Source manufacturer, not inferred. | No additional requiredness condition; preserve actual source meaning. |
| `model_reference` | `Text` | **O** | Actual source model reference. | No additional requiredness condition; preserve actual source meaning. |
| `product_code` | `Text` | **O** | Original product code. | No additional requiredness condition; preserve actual source meaning. |
| `product_code_system` | `Text` | **C** | System of product_code. | Required when the corresponding source reference/code is supplied; otherwise null. |
| `product_kind_code` | `Code<product_kind>` | **O** | Source/type classification if reviewed. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-device-unit"></a>

<a id="device_unit"></a>

#### `device_unit`

A particular actually identified physical unit; serial may be unknown.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `product_definition_id` | `UUID` → [product_definition.id](#dictionary-record-product-definition) | **O** | Known model/type association. | No additional requiredness condition; preserve actual source meaning. |
| `unit_description` | `Text` | **R** | Actual description/evidence identifying a particular physical unit. | No additional requiredness condition; preserve actual source meaning. |
| `serial_number` | `Text` | **O** | Manufacturer/source serial, if known. | No additional requiredness condition; preserve actual source meaning. |
| `batch_reference` | `Text` | **O** | Relevant source batch/lot where applicable. | No additional requiredness condition; preserve actual source meaning. |
| `external_unit_reference` | `Text` | **O** | Original asset/unit reference. | No additional requiredness condition; preserve actual source meaning. |
| `external_unit_issuer` | `Text` | **C** | Issuer of external_unit_reference. | Required when the corresponding source reference/code is supplied; otherwise null. |
| `identity_uncertainty_note` | `Text` | **O** | Limits of physical-unit identification. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** Unknown serial does not mean no unit, but a generic reported product use must not fabricate a physical unit.

<a id="dictionary-record-device-use"></a>

<a id="device_use"></a>

#### `device_use`

Documented observed fitting/use/change or reported historical use.

**Inherits:** Common + Subject, Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `device_unit_id` | `UUID` → [device_unit.id](#dictionary-record-device-unit) | **O** | Actual identified physical unit; can remain unknown. | No additional requiredness condition; preserve actual source meaning. |
| `product_definition_id` | `UUID` → [product_definition.id](#dictionary-record-product-definition) | **O** | Known model/product without requiring a unit. | No additional requiredness condition; preserve actual source meaning. |
| `performed_work_id` | `UUID` → [performed_work.id](plans-and-work.md#dictionary-record-performed-work) | **O** | Associated actual work where known. | No additional requiredness condition; preserve actual source meaning. |
| `product_description` | `Text` | **C** | Source-described product/use when no unit/catalogue known. | Require known unit, product definition or meaningful source description. |
| `use_basis_code` | `Code<device_use_basis>` | **R** | Observed/documented/reported/unknown source basis. | No additional requiredness condition; preserve actual source meaning. |
| `use_description` | `Text` | **R** | Actual source statement and limitations. | No additional requiredness condition; preserve actual source meaning. |
| `patient_site_description` | `Text` | **O** | Relevant side/site/source context; not facility location. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A prescription/stock movement or report of prior spectacles is not proof of current observed use.

<a id="dictionary-record-device-custody"></a>

<a id="device_custody"></a>

#### `device_custody`

Physical unit movement/custodian evidence, distinct from patient use.

**Inherits:** Common + Provenance, EventTime. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `device_unit_id` | `UUID` → [device_unit.id](#dictionary-record-device-unit) | **R** | Known physical unit concerned. | No additional requiredness condition; preserve actual source meaning. |
| `sending_custodian` | `Text` | **O** | Source of movement. | No additional requiredness condition; preserve actual source meaning. |
| `receiving_custodian` | `Text` | **O** | Intended/actual receiver. | No additional requiredness condition; preserve actual source meaning. |
| `custody_event_code` | `Code<custody_event>` | **R** | Source movement/loan/receipt/return purpose. | No additional requiredness condition; preserve actual source meaning. |
| `acceptance_evidence` | `Text` | **C** | Evidence for asserted actual receipt. | Required when claiming actual receipt/acceptance; absent evidence cannot be promoted from dispatch. |
| `limitation_note` | `Text` | **O** | Unknown source or discrepancy. | No additional requiredness condition; preserve actual source meaning. |

<a id="dictionary-record-work-specimen-link"></a>

<a id="work_specimen_link"></a>

#### `work_specimen_link`

Material used/collected/produced by this actual work.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `performed_work_id` | `UUID` → [performed_work.id](plans-and-work.md#dictionary-record-performed-work) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `specimen_id` | `UUID` → [specimen.id](#dictionary-record-specimen) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `material_role_code` | `Code<work_material_role>` | **R** | Collected_from/used/derived_output/reported_other source role. | No additional requiredness condition; preserve actual source meaning. |
| `role_scope_note` | `Text` | **R** | Actual material/work relationship and uncertainty. | No additional requiredness condition; preserve actual source meaning. |

**Record rule:** A derivative label is not automatically another patient collection. Source/donor/recipient roles must remain explicit.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.

<a id="dictionary-record-specimen-derivation-link"></a>

<a id="specimen_derivation_link"></a>

#### `specimen_derivation_link`

Directional source-to-derived material lineage.

**Inherits:** Common + Provenance. Every inherited field is part of this definition.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `derived_specimen_id` | `UUID` → [specimen.id](#dictionary-record-specimen) | **R** | One endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `source_specimen_id` | `UUID` → [specimen.id](#dictionary-record-specimen) | **R** | The other endpoint of this purpose-specific association. | No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `Text` | **R** | Source/evidence explaining the specific relation, not a guessed match. | No additional requiredness condition; preserve actual source meaning. |
| `process_description` | `Text` | **R** | Source derivation/process context. | No additional requiredness condition; preserve actual source meaning. |
| `processed_at` | `Instant` | **O** | Actual processing time if known. | No additional requiredness condition; preserve actual source meaning. |
| `source_quantity` | `Decimal` | **O** | Source-stated contribution amount; do not infer. | No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `Text` | **C** | Unit for supplied source_quantity. | Required with source_quantity. |

**Record rule:** No self/circular lineage. Multiple sources/derivatives allowed only on actual evidence, not automatic pooling assumptions.

**Relationship:** each link instance names one record at each endpoint. Repeated links need actual source/purpose/time meaning; never duplicate an effective relationship simply because an API retries. Logical uniqueness/replay keys and history policy require explicit physical review, not automatic pair-only deduplication.
