# Logical coverage and explicit physical refinements

**Historical first-slice checkpoint:** use the [current platform v1](platform/README.md) and [current dependency order](platform/build-order.md). The narrower design decisions below are retained as the original input, not authority to recreate the replaced target union or run migrations.

Status: P1.5 selected mapping, not schema implementation. Existing dictionaries retain their field meanings and source qualifications. This document records deliberate representation changes; it does not silently revise the original research into observed fact.

## Source coverage

The [structured specification](specification.json) maps 61 selected logical definitions from the existing 122 and leaves the remaining 61 listed explicitly as deferred. All selected record-specific fields plus applicable Common/Subject/Provenance/EventTime groups are retained or have an explicit mapping below. Required source R values are physically non-null; source C/O values remain nullable with their actual conditional guards. A storage permission/milestone is never inferred from a nullable source field.

The source fingerprints in the JSON detect dictionary/group drift. After an intentional source change, update the physical mapping, table chapter, indexes/guards, manifest fingerprint and validation together. The original logical dictionaries are not duplicated as another editable business definition here.

## Refinements introduced for a concrete database

| Refinement | Physical home | Why / boundary |
| --- | --- | --- |
| Technical isolation root | platform.data_spaces | Explicit business boundary, not an assertion that customer/legal party/facility/site are equal. Operator FK cycle is deferred during actual commissioning |
| Permanent numbering/record/field metadata | platform.identifier_namespaces, record_kinds, record_fields, identifier_counters | Enforce readable IDs, finite typed registry and per-issuer/kind counters. Metadata rows also have all six columns; SYS bootstrap avoids recursive allocation |
| Durable local operation result | platform.logical_operations | Actual UUID/FK result and scoped idempotency/digest; no raw patient response cache or assumed external exactly-once send |
| Finite typed reference union | platform.record_references | Each selected target has its own concrete FK column, exactly one present and target kind/context checked. Deliberately avoids a generic unchecked entity_type/entity_id pair; future supported families require a reviewed migration |
| Versioned code family/value binding | reference.code_sets, code_set_versions, code_values and each code's version companion | Governed labels/colour plus immutable semantics; no hardcoded UI lists or arbitrary executable state from a DB label |
| Global actor to local person mapping | identity.actor_person_links | Logical actor.person_id becomes a purpose/period-specific link. One actor can relate to different source-scoped people across businesses without merging their patient/person records |
| Exact effect proposal | iam.authority_effect_revisions | EffectRef becomes immutable relational grant inputs or sealed target material revision. Domain-specific financial/disclosure payloads stay outside this cut |
| Current registration and immutable history | patient.patient_records + patient.registration_revisions | Parent is current projection; a derived typed snapshot is created on real changes. Full tuple equality/current-owner checks prevent two editable truths |
| Ranked date requests | scheduling.appointment_date_preferences | Logical appointment_request.preferred_date maps to rank 1; preserve further preferences instead of treating the first preference as a confirmed slot |
| Actual arranged and contributing staff context | appointments.scheduled_person/service_offer and clinical_participations.actor/work_assignment/clinical_scope | Requested, arranged, actual contributor, clinical authority and audit writer remain distinct; unknown outside contributors are not fake users |
| Semantic version sealing | role/policy/projection/scope/clinical-scope material_revision and sealed fields | Freeze full child bindings/fields/scope membership used by an approval; changing a child cannot secretly change an existing grant |
| Explicit operation UUID links | approved_execution_events/action_audit_events | Do not rely only on display/source logical_operation_key text for actual local deduplication/traceability |

Physical helpers add fields where needed; the six user-required Common columns remain exactly six, not renamed or replaced. A source field represented through a child/link is mapped in the structured contract and checked by the specification validator.

## Deliberate deferred areas

This is not every table required for a complete hospital. Full notes/signature/addendum, findings, plans/items/actual procedures, specimens/devices, report reviews, pharmacy supply, detailed hospital/nursing/OT/ICU/discharge, finance/payment/insurance and external feeds stay in their existing logical owners and roadmap. Their absence is not a reason to add fake nullable generic payloads now.

The existing inpatient_stay definition is selected in full because clinical_contact.primary_stay_id has a concrete FK. It supports honest related/source references; no admission/ward/discharge workflow or UI is enabled by this choice. Evidence versions are also fully defined, but storage_object_id is constrained null in the first migration cut until P1.7 establishes managed object ownership, quarantine, upload/retry and access. Narrative/source locators preserve actual evidence without a fake storage object.

Patient/helper representation grants, disclosure request/selection/delivery and company support sessions are deferred; do not enable their actions from a generic role. Outside parties may be represented as source-scoped local directory facts, not cross-business pointer shortcuts.

## Whole-platform reconciliation

The [coverage matrix](coverage/README.md) assigns all baseline and deferred records to their primary owner and names broader candidate records/fields/relationships. The [shared gap register](platform-gaps.md) explicitly reopens reference-union scalability, domain effects, workload cost and missing source-authority relationships before physical expansion. Deferred here means outside the original slice, not omitted from the current platform plan.

## Choices left to their proper next gates

- P1.6 defines exact commands/DTOs, field/filter/paging semantics, canonical idempotency payload/digest, transaction ordering and safe responses against these fields.
- P1.7 defines managed file contracts before lifting the null storage gate; there is no premature FK or cascade into managed storage.objects.
- P1.8 completes each enabled workflow's code options/transition bindings, precise local/uncertain time presentation and domain rules. Columns, version/family FKs and conditional storage are fixed here; an unknown/unimplemented local code cannot be published into executable use.
- P1.9 pins compatible Postgres/Drizzle/driver/library/tool versions and the verification budget. The project itself is unverified and no environment is assumed provisioned.

These are explicit enablement dependencies, not unspecified FK endpoints or permission to run migrations early. Actual current jurisdiction/clinical/financial policy is not manufactured by the schema.
