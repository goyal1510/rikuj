# Dictionary

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="clinical-erd-data-dictionary"></a>

## Clinical ERD data dictionary

**30 November 2026 — proposed logical dictionary v1, explicitly authorised by Jayant.** This translates the [connected clinical ERD](../consultation/entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) into field names, logical types, requiredness and reference/association rules. It covers every named concept and edge in that ERD, not all Indian specialties or the complete organisation/IAM/financial platform. Earlier source traces and C research inventories are preserved below/above as historical evidence; this dictionary is **proposed design**, not a source-observed universal form.

**Scope:**40named ERD concepts map to40logical record definitions;28explicit association definitions materialise its many-to-many relationships. These68definitions are reviewable logical structures, **not68approved SQL tables, a chosen schema namespace or implemented database**. Existing concepts may be reused/refined during physical design; the dictionary makes every field and link visible before that decision. No migrations, SQL, database calls, application code or generated runtime field constants are included.

<a id="dictionary-reading-rules"></a>

### Dictionary reading rules

- Names use `snake_case`. Logical record names and link names are proposed backend vocabulary, not final SQL schema/table prefixes. Internal `*_id` references point to UUID `id`; `*_ref`/source-reference text preserves original issuer meaning rather than referencing `public_id`.
- **R**: required whenever that logical record is captured. **C**: conditionally required as specified, often at an asserted milestone or when a paired value is supplied. **O**: optional. Conditional/optional storage can be null; null is not normal/false/zero/performed/consented. A condition is not a deployed `NOT NULL` or clinical-care gate.
- Record a known source fact, its actual uncertainty or a draft/unverified record; do not fill unknown identity/date/clinician/unit/authority values to meet a rule. An application must not claim a verified/issued/confirmed milestone without the condition's evidence. Source preservation is different from approving it for local action.
- **All68definitions, including explicit association records, inherit all six common columns below.** Field groups are named reuse of the exact listed columns and rules, not hidden JSON or an additional mandatory case/episode. Individual record tables list their additional fields; inheritance is explicit in the index and each record section.
- A field's logical type is a proposed data contract. It is not executable SQL, a selected ORM declaration, RLS, trigger, permission grant or validation implementation. Source author, actual clinical performer, audit writer and action reviewer remain separately attributable.

<a id="record-index-and-inheritance"></a>

### Record index and inheritance

Each row inherits **Common** and only its named domain groups. Follow the record name for fields. Boundary objects above are dependencies, not extra definitions silently counted here.

| Logical record | ERD concept or association | Additional inherited groups |
| --- | --- | --- |
| [`person`](people-and-access.md#dictionary-record-person) | PERSON | None |
| [`patient_record`](people-and-access.md#dictionary-record-patient-record) | PATIENT_RECORD | None |
| [`source_association`](people-and-access.md#dictionary-record-source-association) | SOURCE_ASSOCIATION | Provenance |
| [`service_session`](people-and-access.md#dictionary-record-service-session) | SERVICE_SESSION | Provenance |
| [`appointment_request`](people-and-access.md#dictionary-record-appointment-request) | APPOINTMENT_REQUEST | Subject, Provenance |
| [`appointment`](people-and-access.md#dictionary-record-appointment) | APPOINTMENT | Subject, Provenance |
| [`attendance`](people-and-access.md#dictionary-record-attendance) | ATTENDANCE | Subject, Provenance, EventTime |
| [`inpatient_stay`](clinical-context.md#dictionary-record-inpatient-stay) | INPATIENT_STAY | Subject, Provenance, EventTime |
| [`clinical_contact`](clinical-context.md#dictionary-record-clinical-contact) | CLINICAL_CONTACT | Subject, Provenance, EventTime |
| [`clinical_participation`](clinical-context.md#dictionary-record-clinical-participation) | CLINICAL_PARTICIPATION | Provenance |
| [`anatomical_target`](clinical-context.md#dictionary-record-anatomical-target) | ANATOMICAL_TARGET | Subject, Provenance |
| [`finding`](clinical-context.md#dictionary-record-finding) | FINDING | Subject, Provenance, EventTime |
| [`clinical_assessment`](clinical-context.md#dictionary-record-clinical-assessment) | CLINICAL_ASSESSMENT | Subject, Provenance, EventTime |
| [`evidence_version`](evidence-and-review.md#dictionary-record-evidence-version) | EVIDENCE_VERSION | Subject |
| [`clinical_review`](evidence-and-review.md#dictionary-record-clinical-review) | CLINICAL_REVIEW | Subject, Provenance, EventTime |
| [`review_evidence_link`](evidence-and-review.md#dictionary-record-review-evidence-link) | REVIEW_EVIDENCE_LINK | Provenance |
| [`plan_version`](plans-and-work.md#dictionary-record-plan-version) | PLAN_VERSION | Subject, Provenance |
| [`plan_item_intent`](plans-and-work.md#dictionary-record-plan-item-intent) | PLAN_ITEM_INTENT | Subject, Provenance |
| [`plan_item_version`](plans-and-work.md#dictionary-record-plan-item-version) | PLAN_ITEM_VERSION | Provenance |
| [`performed_work`](plans-and-work.md#dictionary-record-performed-work) | PERFORMED_WORK | Subject, Provenance, EventTime |
| [`work_plan_link`](plans-and-work.md#dictionary-record-work-plan-link) | WORK_PLAN_LINK | Provenance |
| [`follow_up_item`](plans-and-work.md#dictionary-record-follow-up-item) | FOLLOW_UP_ITEM | Subject, Provenance |
| [`handoff_record`](plans-and-work.md#dictionary-record-handoff-record) | HANDOFF_RECORD | Provenance, EventTime |
| [`specimen`](specimens-and-devices.md#dictionary-record-specimen) | SPECIMEN | Subject, Provenance |
| [`specimen_custody`](specimens-and-devices.md#dictionary-record-specimen-custody) | SPECIMEN_CUSTODY | Provenance, EventTime |
| [`product_definition`](specimens-and-devices.md#dictionary-record-product-definition) | PRODUCT_DEFINITION | Provenance |
| [`device_unit`](specimens-and-devices.md#dictionary-record-device-unit) | DEVICE_UNIT | Provenance |
| [`device_use`](specimens-and-devices.md#dictionary-record-device-use) | DEVICE_USE | Subject, Provenance, EventTime |
| [`device_custody`](specimens-and-devices.md#dictionary-record-device-custody) | DEVICE_CUSTODY | Provenance, EventTime |
| [`scoped_care_decision`](decisions-and-communication.md#dictionary-record-scoped-care-decision) | SCOPED_CARE_DECISION | Subject, Provenance, EventTime |
| [`communication`](decisions-and-communication.md#dictionary-record-communication) | COMMUNICATION | Provenance, EventTime |
| [`estimate_version`](charges-and-billing.md#dictionary-record-estimate-version) | ESTIMATE_VERSION | Subject, Provenance, Amount |
| [`charge_item`](charges-and-billing.md#dictionary-record-charge-item) | CHARGE_ITEM | Subject, Provenance, Amount |
| [`bill`](charges-and-billing.md#dictionary-record-bill) | BILL | Subject, Provenance, Amount |
| [`bill_item`](charges-and-billing.md#dictionary-record-bill-item) | BILL_ITEM | Provenance, Amount |
| [`collection`](collections-and-refunds.md#dictionary-record-collection) | COLLECTION | Provenance, EventTime, Amount |
| [`payment_allocation`](collections-and-refunds.md#dictionary-record-payment-allocation) | PAYMENT_ALLOCATION | Provenance, Amount |
| [`refund_request`](collections-and-refunds.md#dictionary-record-refund-request) | REFUND_REQUEST | Provenance, Amount |
| [`refund_decision`](collections-and-refunds.md#dictionary-record-refund-decision) | REFUND_DECISION | Provenance, Amount |
| [`refund_payout`](collections-and-refunds.md#dictionary-record-refund-payout) | REFUND_PAYOUT | Provenance, EventTime, Amount |
| [`appointment_session_link`](people-and-access.md#dictionary-record-appointment-session-link) | Explicit many-to-many association | Provenance |
| [`appointment_attendance_link`](people-and-access.md#dictionary-record-appointment-attendance-link) | Explicit many-to-many association | Provenance |
| [`finding_target_link`](clinical-context.md#dictionary-record-finding-target-link) | Explicit many-to-many association | Provenance |
| [`assessment_finding_link`](clinical-context.md#dictionary-record-assessment-finding-link) | Explicit many-to-many association | Provenance |
| [`plan_assessment_link`](plans-and-work.md#dictionary-record-plan-assessment-link) | Explicit many-to-many association | Provenance |
| [`contact_evidence_link`](evidence-and-review.md#dictionary-record-contact-evidence-link) | Explicit many-to-many association | Provenance |
| [`assessment_evidence_link`](evidence-and-review.md#dictionary-record-assessment-evidence-link) | Explicit many-to-many association | Provenance |
| [`assessment_review_link`](evidence-and-review.md#dictionary-record-assessment-review-link) | Explicit many-to-many association | Provenance |
| [`plan_review_link`](evidence-and-review.md#dictionary-record-plan-review-link) | Explicit many-to-many association | Provenance |
| [`plan_revision_link`](plans-and-work.md#dictionary-record-plan-revision-link) | Explicit many-to-many association | Provenance |
| [`plan_intent_replacement_link`](plans-and-work.md#dictionary-record-plan-intent-replacement-link) | Explicit many-to-many association | Provenance |
| [`plan_item_target_link`](plans-and-work.md#dictionary-record-plan-item-target-link) | Explicit many-to-many association | Provenance |
| [`work_target_link`](plans-and-work.md#dictionary-record-work-target-link) | Explicit many-to-many association | Provenance |
| [`work_evidence_link`](plans-and-work.md#dictionary-record-work-evidence-link) | Explicit many-to-many association | Provenance |
| [`evidence_revision_link`](evidence-and-review.md#dictionary-record-evidence-revision-link) | Explicit many-to-many association | Provenance |
| [`follow_up_plan_item_link`](plans-and-work.md#dictionary-record-follow-up-plan-item-link) | Explicit many-to-many association | Provenance |
| [`work_specimen_link`](specimens-and-devices.md#dictionary-record-work-specimen-link) | Explicit many-to-many association | Provenance |
| [`specimen_derivation_link`](specimens-and-devices.md#dictionary-record-specimen-derivation-link) | Explicit many-to-many association | Provenance |
| [`plan_item_decision_link`](decisions-and-communication.md#dictionary-record-plan-item-decision-link) | Explicit many-to-many association | Provenance |
| [`work_decision_link`](decisions-and-communication.md#dictionary-record-work-decision-link) | Explicit many-to-many association | Provenance |
| [`decision_evidence_link`](decisions-and-communication.md#dictionary-record-decision-evidence-link) | Explicit many-to-many association | Provenance |
| [`decision_communication_link`](decisions-and-communication.md#dictionary-record-decision-communication-link) | Explicit many-to-many association | Provenance |
| [`estimate_plan_item_link`](charges-and-billing.md#dictionary-record-estimate-plan-item-link) | Explicit many-to-many association | Provenance |
| [`estimate_charge_link`](charges-and-billing.md#dictionary-record-estimate-charge-link) | Explicit many-to-many association | Provenance |
| [`charge_work_link`](charges-and-billing.md#dictionary-record-charge-work-link) | Explicit many-to-many association | Provenance |
| [`bill_item_charge_link`](charges-and-billing.md#dictionary-record-bill-item-charge-link) | Explicit many-to-many association | Provenance |
| [`refund_request_collection_link`](collections-and-refunds.md#dictionary-record-refund-request-collection-link) | Explicit many-to-many association | Provenance |
| [`refund_payout_collection_link`](collections-and-refunds.md#dictionary-record-refund-payout-collection-link) | Explicit many-to-many association | Provenance |

<a id="record-field-definitions"></a>

### Record field definitions
