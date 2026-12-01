# Reusable field groups

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="reusable-subject-provenance-timing-and-amount-fields"></a>

### Reusable subject provenance timing and amount fields

These are domain field groups, **not extra common metadata columns required on every record**. Only the groups explicitly assigned to a definition are inherited. Actual ownership/access scope is not determined by these fields alone.

<a id="field-group-subject"></a>

#### Field group Subject

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `patient_record_id` | `UUID` → [patient_record.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | **C** | Locally associated care subject. | Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `Code<subject_basis>` | **R** | Basis on which this record describes its care subject. | Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `Text` | **C** | Original external subject reference. | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `Text` | **C** | Issuer/scope of the original subject reference. | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `Text` | **C** | Source description of a provisional/unidentified subject. | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `UUID` → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | **C** | Exact original source identifying/describing the subject when no source patient number/issuer is known. | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |

**Subject rule:** local_linked requires patient_record_id. Source-only permits an original subject reference+issuer pair, or a meaningful subject description with original issuer/exact subject_evidence_version_id. For evidence_version itself, its own managed source locator/text may establish that source context without a self-reference. A source document naming the patient but lacking a patient number is not automatically unidentified. Association-pending means a proposed local association is unresolved, not that every unlinked source subject must be classified that way. Unidentified requires meaningful subject_description. A linked local record can retain original external context; that is not proof of a merge or cross-business authority. No national ID/verified identity is a prerequisite for documenting provisional care.

<a id="field-group-provenance"></a>

#### Field group Provenance

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `record_origin_code` | `Code<record_origin>` | **R** | How this information entered the system. | Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_issuer_party_id` | `UUID` → [party.id](../../architecture/reference-boundaries.md#external-reference-contracts) | **O** | Known original issuing party. | No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_label` | `Text` | **C** | Original issuer as supplied when no known party is associated. | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `Text` | **O** | Original record/document reference, not this row public_id. | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_id` | `UUID` → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | **O** | Specific existing supporting source version. | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_author_label` | `Text` | **O** | Source-described author when no person association is known. | Preserve exact attribution/uncertainty; not created_by. |

<a id="field-group-eventtime"></a>

#### Field group EventTime

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `event_time_kind_code` | `Code<event_time_kind>` | **R** | Precision/meaning of this recorded event time. | Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `Instant` | **C** | Exact event instant or interval start. | Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `Instant` | **O** | Recorded interval end. | If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `Date` | **C** | Source civil date when exact event time is unknown. | Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `IanaZone` | **O** | Source/display time-zone context where known. | UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `Text` | **C** | Original partial/date-range or uncertain timing statement. | Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `Text` | **C** | Why event timing is not known. | Required for unknown; audit timestamps do not fill this gap. |

**Time rule:** choose the source precision: instant/interval requires start, date_only requires its civil date, reported requires original timing text, unknown requires its reason. Interval end is optional until actually known, and must not precede start. Do not use created_at/updated_at to repair missing clinical time.

<a id="field-group-amount"></a>

#### Field group Amount

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `amount_state_code` | `Code<amount_state>` | **R** | Whether this particular monetary amount is stated. | Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `Decimal` | **C** | Exact stated amount for the record purpose. | Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `CurrencyCode` | **C** | Currency of the stated amount. | Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |

**Amount rule:** known requires amount+currency; unknown/not_applicable leaves both null. These panels use nonnegative source amounts, with positive confirmed allocations/returned portions; signed internal credits/reversals retain their separate financial-owner design. Do not force a tax, rounding or price rule from this logical type.
