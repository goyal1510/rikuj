# Relationships

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="erd-relationship-to-field-mapping"></a>

### ERD relationship to field mapping

Every ERD edge below resolves to a UUID field or an explicit association definition. A direct optional field preserves the ERD's optional primary context; link endpoints are required within an actual link record. The existence of a bridge does not create a mandatory relationship on either original subject. Other field-level references added for provenance, attribution or existing foundation contracts are additional explicit dependencies, not hidden ERD equivalences.

| ERD relationship | Multiplicity shown | Dictionary mapping |
| --- | --- | --- |
| `PATIENT_RECORD` — may_identify — `APPOINTMENT_REQUEST` | `o|--o{` | [appointment_request.patient_record_id](people-and-access.md#dictionary-record-appointment-request) |
| `APPOINTMENT_REQUEST` — may_result_in — `APPOINTMENT` | `o|--o{` | [appointment.appointment_request_id](people-and-access.md#dictionary-record-appointment) |
| `PATIENT_RECORD` — may_identify — `APPOINTMENT` | `o|--o{` | [appointment.patient_record_id](people-and-access.md#dictionary-record-appointment) |
| `APPOINTMENT` — arranges_time_in — `SERVICE_SESSION` | `o{--o{` | [appointment_session_link](people-and-access.md#dictionary-record-appointment-session-link) |
| `PATIENT_RECORD` — may_identify — `ATTENDANCE` | `o|--o{` | [attendance.patient_record_id](people-and-access.md#dictionary-record-attendance) |
| `APPOINTMENT` — may_explain — `ATTENDANCE` | `o{--o{` | [appointment_attendance_link](people-and-access.md#dictionary-record-appointment-attendance-link) |
| `PATIENT_RECORD` — may_identify — `CLINICAL_CONTACT` | `o|--o{` | [clinical_contact.patient_record_id](clinical-context.md#dictionary-record-clinical-contact) |
| `ATTENDANCE` — may_contextualise — `CLINICAL_CONTACT` | `o|--o{` | [clinical_contact.primary_attendance_id](clinical-context.md#dictionary-record-clinical-contact) |
| `INPATIENT_STAY` — may_contextualise — `CLINICAL_CONTACT` | `o|--o{` | [clinical_contact.primary_stay_id](clinical-context.md#dictionary-record-clinical-contact) |
| `CLINICAL_CONTACT` — has_attribution — `CLINICAL_PARTICIPATION` | `||--o{` | [clinical_participation.clinical_contact_id](clinical-context.md#dictionary-record-clinical-participation) |
| `PERSON` — may_identify_actor — `CLINICAL_PARTICIPATION` | `o|--o{` | [clinical_participation.person_id](clinical-context.md#dictionary-record-clinical-participation) |
| `PATIENT_RECORD` — is_candidate_or_checked_subject — `SOURCE_ASSOCIATION` | `||--o{` | [source_association.patient_record_id](people-and-access.md#dictionary-record-source-association) |
| `PATIENT_RECORD` — may_identify_subject — `CLINICAL_ASSESSMENT` | `o|--o{` | [clinical_assessment.patient_record_id](clinical-context.md#dictionary-record-clinical-assessment) |
| `CLINICAL_CONTACT` — may_contextualise — `CLINICAL_ASSESSMENT` | `o|--o{` | [clinical_assessment.clinical_contact_id](clinical-context.md#dictionary-record-clinical-assessment) |
| `PATIENT_RECORD` — may_identify_subject — `FINDING` | `o|--o{` | [finding.patient_record_id](clinical-context.md#dictionary-record-finding) |
| `PATIENT_RECORD` — may_identify_subject — `PLAN_VERSION` | `o|--o{` | [plan_version.patient_record_id](plans-and-work.md#dictionary-record-plan-version) |
| `PATIENT_RECORD` — may_identify_subject — `PERFORMED_WORK` | `o|--o{` | [performed_work.patient_record_id](plans-and-work.md#dictionary-record-performed-work) |
| `PATIENT_RECORD` — may_identify_subject — `EVIDENCE_VERSION` | `o|--o{` | [evidence_version.patient_record_id](evidence-and-review.md#dictionary-record-evidence-version) |
| `PATIENT_RECORD` — may_identify_subject — `CLINICAL_REVIEW` | `o|--o{` | [clinical_review.patient_record_id](evidence-and-review.md#dictionary-record-clinical-review) |
| `CLINICAL_CONTACT` — may_contextualise — `FINDING` | `o|--o{` | [finding.clinical_contact_id](clinical-context.md#dictionary-record-finding) |
| `PATIENT_RECORD` — may_identify_subject — `ANATOMICAL_TARGET` | `o|--o{` | [anatomical_target.patient_record_id](clinical-context.md#dictionary-record-anatomical-target) |
| `FINDING` — concerns — `ANATOMICAL_TARGET` | `o{--o{` | [finding_target_link](clinical-context.md#dictionary-record-finding-target-link) |
| `FINDING` — informs — `CLINICAL_ASSESSMENT` | `o{--o{` | [assessment_finding_link](clinical-context.md#dictionary-record-assessment-finding-link) |
| `CLINICAL_ASSESSMENT` — may_support — `PLAN_VERSION` | `o{--o{` | [plan_assessment_link](plans-and-work.md#dictionary-record-plan-assessment-link) |
| `CLINICAL_CONTACT` — may_be_documented_in — `EVIDENCE_VERSION` | `o{--o{` | [contact_evidence_link](evidence-and-review.md#dictionary-record-contact-evidence-link) |
| `CLINICAL_ASSESSMENT` — may_be_documented_in — `EVIDENCE_VERSION` | `o{--o{` | [assessment_evidence_link](evidence-and-review.md#dictionary-record-assessment-evidence-link) |
| `EVIDENCE_VERSION` — identifies_source — `REVIEW_EVIDENCE_LINK` | `||--o{` | [review_evidence_link.evidence_version_id](evidence-and-review.md#dictionary-record-review-evidence-link) |
| `CLINICAL_REVIEW` — considers — `REVIEW_EVIDENCE_LINK` | `||--o{` | [review_evidence_link.clinical_review_id](evidence-and-review.md#dictionary-record-review-evidence-link) |
| `CLINICAL_REVIEW` — may_support — `CLINICAL_ASSESSMENT` | `o{--o{` | [assessment_review_link](evidence-and-review.md#dictionary-record-assessment-review-link) |
| `CLINICAL_REVIEW` — may_support — `PLAN_VERSION` | `o{--o{` | [plan_review_link](evidence-and-review.md#dictionary-record-plan-review-link) |
| `PLAN_VERSION` — revises — `PLAN_VERSION` | `o{--o{` | [plan_revision_link](plans-and-work.md#dictionary-record-plan-revision-link) |
| `PLAN_VERSION` — describes — `PLAN_ITEM_VERSION` | `||--o{` | [plan_item_version.plan_version_id](plans-and-work.md#dictionary-record-plan-item-version) |
| `PLAN_ITEM_INTENT` — has_description — `PLAN_ITEM_VERSION` | `||--o{` | [plan_item_version.plan_item_intent_id](plans-and-work.md#dictionary-record-plan-item-version) |
| `PLAN_ITEM_INTENT` — replaces_prior_proposal — `PLAN_ITEM_INTENT` | `o{--o{` | [plan_intent_replacement_link](plans-and-work.md#dictionary-record-plan-intent-replacement-link) |
| `PLAN_ITEM_VERSION` — intends — `ANATOMICAL_TARGET` | `o{--o{` | [plan_item_target_link](plans-and-work.md#dictionary-record-plan-item-target-link) |
| `PERFORMED_WORK` — is_recorded_in — `WORK_PLAN_LINK` | `||--o{` | [work_plan_link.performed_work_id](plans-and-work.md#dictionary-record-work-plan-link) |
| `PLAN_ITEM_VERSION` — is_source_for — `WORK_PLAN_LINK` | `||--o{` | [work_plan_link.plan_item_version_id](plans-and-work.md#dictionary-record-work-plan-link) |
| `CLINICAL_CONTACT` — may_contextualise — `PERFORMED_WORK` | `o|--o{` | [performed_work.clinical_contact_id](plans-and-work.md#dictionary-record-performed-work) |
| `PERFORMED_WORK` — actually_targets — `ANATOMICAL_TARGET` | `o{--o{` | [work_target_link](plans-and-work.md#dictionary-record-work-target-link) |
| `PERFORMED_WORK` — has_support — `EVIDENCE_VERSION` | `o{--o{` | [work_evidence_link](plans-and-work.md#dictionary-record-work-evidence-link) |
| `EVIDENCE_VERSION` — revises — `EVIDENCE_VERSION` | `o{--o{` | [evidence_revision_link](evidence-and-review.md#dictionary-record-evidence-revision-link) |
| `CLINICAL_REVIEW` — may_propose — `FOLLOW_UP_ITEM` | `o|--o{` | [follow_up_item.proposing_review_id](plans-and-work.md#dictionary-record-follow-up-item) |
| `PLAN_ITEM_VERSION` — may_leave — `FOLLOW_UP_ITEM` | `o{--o{` | [follow_up_plan_item_link](plans-and-work.md#dictionary-record-follow-up-plan-item-link) |
| `FOLLOW_UP_ITEM` — has_attempt_or_acceptance — `HANDOFF_RECORD` | `||--o{` | [handoff_record.follow_up_item_id](plans-and-work.md#dictionary-record-handoff-record) |
| `PATIENT_RECORD` — may_identify_subject — `SPECIMEN` | `o|--o{` | [specimen.patient_record_id](specimens-and-devices.md#dictionary-record-specimen) |
| `PATIENT_RECORD` — may_identify_subject — `DEVICE_USE` | `o|--o{` | [device_use.patient_record_id](specimens-and-devices.md#dictionary-record-device-use) |
| `PERFORMED_WORK` — may_use_or_produce — `SPECIMEN` | `o{--o{` | [work_specimen_link](specimens-and-devices.md#dictionary-record-work-specimen-link) |
| `SPECIMEN` — is_derived_from — `SPECIMEN` | `o{--o{` | [specimen_derivation_link](specimens-and-devices.md#dictionary-record-specimen-derivation-link) |
| `SPECIMEN` — may_have — `SPECIMEN_CUSTODY` | `||--o{` | [specimen_custody.specimen_id](specimens-and-devices.md#dictionary-record-specimen-custody) |
| `PRODUCT_DEFINITION` — may_describe — `DEVICE_UNIT` | `o|--o{` | [device_unit.product_definition_id](specimens-and-devices.md#dictionary-record-device-unit) |
| `DEVICE_UNIT` — may_identify_unit — `DEVICE_USE` | `o|--o{` | [device_use.device_unit_id](specimens-and-devices.md#dictionary-record-device-use) |
| `PRODUCT_DEFINITION` — may_describe_product — `DEVICE_USE` | `o|--o{` | [device_use.product_definition_id](specimens-and-devices.md#dictionary-record-device-use) |
| `PERFORMED_WORK` — may_record — `DEVICE_USE` | `o|--o{` | [device_use.performed_work_id](specimens-and-devices.md#dictionary-record-device-use) |
| `DEVICE_UNIT` — may_have — `DEVICE_CUSTODY` | `||--o{` | [device_custody.device_unit_id](specimens-and-devices.md#dictionary-record-device-custody) |
| `PLAN_ITEM_VERSION` — may_concern — `SCOPED_CARE_DECISION` | `o{--o{` | [plan_item_decision_link](decisions-and-communication.md#dictionary-record-plan-item-decision-link) |
| `PERFORMED_WORK` — may_relate — `SCOPED_CARE_DECISION` | `o{--o{` | [work_decision_link](decisions-and-communication.md#dictionary-record-work-decision-link) |
| `EVIDENCE_VERSION` — may_support — `SCOPED_CARE_DECISION` | `o{--o{` | [decision_evidence_link](decisions-and-communication.md#dictionary-record-decision-evidence-link) |
| `SCOPED_CARE_DECISION` — may_explain — `COMMUNICATION` | `o{--o{` | [decision_communication_link](decisions-and-communication.md#dictionary-record-decision-communication-link) |
| `ESTIMATE_VERSION` — prices_proposal — `PLAN_ITEM_VERSION` | `o{--o{` | [estimate_plan_item_link](charges-and-billing.md#dictionary-record-estimate-plan-item-link) |
| `ESTIMATE_VERSION` — may_relate — `CHARGE_ITEM` | `o{--o{` | [estimate_charge_link](charges-and-billing.md#dictionary-record-estimate-charge-link) |
| `PERFORMED_WORK` — may_support — `CHARGE_ITEM` | `o{--o{` | [charge_work_link](charges-and-billing.md#dictionary-record-charge-work-link) |
| `CHARGE_ITEM` — supports_stated_amount — `BILL_ITEM` | `o{--o{` | [bill_item_charge_link](charges-and-billing.md#dictionary-record-bill-item-charge-link) |
| `BILL` — contains — `BILL_ITEM` | `||--o{` | [bill_item.bill_id](charges-and-billing.md#dictionary-record-bill-item) |
| `COLLECTION` — is_source — `PAYMENT_ALLOCATION` | `||--o{` | [payment_allocation.collection_id](collections-and-refunds.md#dictionary-record-payment-allocation) |
| `BILL` — receives_application — `PAYMENT_ALLOCATION` | `||--o{` | [payment_allocation.bill_id](collections-and-refunds.md#dictionary-record-payment-allocation) |
| `BILL_ITEM` — may_detail_application — `PAYMENT_ALLOCATION` | `o|--o{` | [payment_allocation.bill_item_id](collections-and-refunds.md#dictionary-record-payment-allocation) |
| `COLLECTION` — may_be_referenced — `REFUND_REQUEST` | `o{--o{` | [refund_request_collection_link](collections-and-refunds.md#dictionary-record-refund-request-collection-link) |
| `REFUND_REQUEST` — may_precede — `REFUND_DECISION` | `o|--o{` | [refund_decision.refund_request_id](collections-and-refunds.md#dictionary-record-refund-decision) |
| `REFUND_DECISION` — may_authorise — `REFUND_PAYOUT` | `o|--o{` | [refund_payout.refund_decision_id](collections-and-refunds.md#dictionary-record-refund-payout) |
| `REFUND_PAYOUT` — returns_from — `COLLECTION` | `o{--o{` | [refund_payout_collection_link](collections-and-refunds.md#dictionary-record-refund-payout-collection-link) |
