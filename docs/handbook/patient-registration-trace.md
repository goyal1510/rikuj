# One complete documentation trace: patient registration

Status: worked documentation example; proposed behaviour, not an implemented screen/API. This demonstrates where facts live without defining another patient model.

## Meaning and evidence

[Registration research](../domains/patient-access/registration/README.md) distinguishes the continuing patient, local registration, booking request, confirmed appointment, today's arrival and queue references. [Source field mapping](../domains/patient-access/registration/field-mappings.md) preserves original form labels and the difference between supplied age and exact DOB. Source forms are evidence of their own fields, not universal mandatory intake screens.

## Canonical field owner

The proposed [`patient_record`](../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) owns issuer-local registration and particulars. Its `date_of_birth` is optional. A supplied `reported_age_value` needs its unit and either actual age-as-of context or the supplied uncertainty statement. If no age was supplied, no age/source statement is invented. A phone number does not identify or authorise a family member.

Do not write these fields again in the PMS page document. Contact/address uses and purpose-specific related people refer to the [foundation contacts dictionary](../domains/patient-access/contact-and-identifier-dictionary.md). The [six common columns](../platform/data/common-columns.md) are inherited, not independently redefined here.

## Page and action

[Patients page catalogue](../applications/pages/patients-and-contextual-patient-pages.md) supplies candidate list/new/detail/edit destinations. [Page-record mapping](../applications/page-record-mapping.md) relates actions to records and functional capacities. Candidate route paths are not implemented routes. They will use the finalised [readable public-ID contract](../platform/data/public-identifiers.md), rather than expose internal UUIDs.

The [find/register/correct command contracts](../architecture/foundation-contracts.md#backend-query-and-command-contracts) own the backend handoff. The protected command checks current actor, action, issuer/business/site scope, allowed fields, compatible relationships and expected revision. It returns only the permitted projection. Sidebar visibility never substitutes for those checks.

## Physical mapping remains a separate decision

Before a migration, map the logical field to its exact owned schema/table/column, type, nullability/conditional validation, constraint and index. Decide local-reference uniqueness and domain revision rules explicitly, and map the selected UUID/public-ID, actor bootstrap and audit-write contracts to actual constraints. No physical name, SQL default or policy is introduced by this example.

## Acceptance cases for the first implementation

| Case | Expected proof |
| --- | --- |
| No DOB and no reported age | Registration captures actual supplied particulars without inventing a date or age-source text |
| Only reported age | Unit/reference context or honest uncertainty is retained; no derived exact DOB |
| Returning patient | Find existing issuer-local registration; a new appointment/arrival is not another patient |
| Another business/site | Search, direct detail, update, counts and document access all obey current permitted scope |
| Shared family phone | Does not merge people or create representation rights |
| Network retry | Same registration operation creates one intended local record, with a stable returned public reference |
| Correction conflict | Stale edit is rejected/resolved without silently overwriting another change or old clinical documents |

Actual test commands/results will be linked from the implementation checklist after code exists. [Traceability maintenance rules](documentation.md) apply to each additional slice.
