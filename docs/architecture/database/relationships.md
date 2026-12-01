# Relationships, graph cycles and record identity

Status: P1.5 physical graph; every exact FK tuple is in [specification.json](specification.json) and the table chapters. No diagram rendering or database execution is claimed.

## Main working path

```text
platform.data_spaces
  -> organisation.parties / facilities / sites / services
  -> identity.persons + purpose contacts/addresses
  -> iam actor-person/work/clinical-scope + scoped action assignments
  -> patient.patient_records + registration_revisions + resource_scope_binding
  -> scheduling.appointment_requests + ranked date preferences
  -> scheduling.appointments -> appointment_session_links -> offered service_session
  -> scheduling.attendances -> appointment_attendance_links (when booked)
  -> clinical.clinical_contacts + clinical_participations
```

Arrows indicate working dependencies, not one-to-one cardinality. A registration can have many appointments/attendances/contacts. A walk-in has no fake appointment; a reprint creates no attendance. A reported/outside clinical contact can have no local attendance; its exact Subject/source context remains required. Care may have a known interval; audit time is not the service time.

## Important relationship meanings

- Operating party, facility and site are distinct. A facility can use several sites; a department/service can work across them. Every actual use/assignment link preserves its purpose and supplied period. No FK infers clinical access from a department or common location.
- A global actor is not a global patient/person. Auth issuer+subject resolves the actor; actor_person_links connects that actor to a business-local person for an actual purpose/period. A medical credential, work assignment and clinical scope are separate records.
- Patient registration is issuer-local. Its internal UUID/public ID never substitutes for outside UHID/source references. Root current particulars and the exact typed immutable revision must match; historical snapshots are not updated when a later source corrects a name/age.
- Subject.patient_record_id is conditional on actual local association. Source-only subject can retain meaningful description and issuer/exact evidence, without patient number or local identity. Original source author, recipient, actual clinician and system writer are different relationships.
- resource_scope_bindings point through a finite typed-reference union with a real FK into the target table. Reference rows do not grant the right to dereference linked clinical/financial/personnel data.
- A complete record requiring North and South needs both applicable permission paths. A later South attendance does not automatically change every previous patient/document requirement; each resource has its actual scope binding.
- authority_request → exact effect revision → authority_decision → approved_execution_event → actual logical_operation. Decisions bind complete sealed role/scope/projection content. No approval is represented only by a parent ID, hash or mutable JSON summary.

## Cycles to handle explicitly

| Cycle | Selected resolution |
| --- | --- |
| First actor created_by/updated_by → itself | Trusted pre-generated UUID and first-actor-only guard exception; real commissioned identity; self-FK validated at commit |
| System actor/namespace/kind/code metadata → each other | Native finite SYS sequences exist as infrastructure. Actual actor and all required metadata are inserted in one controlled transaction; only named catalogue/metadata FKs/constraint triggers are deferred |
| data_space.operator_party ↔ party.data_space | Pre-allocate both UUIDs in trusted setup; concrete composite FK validates same root at commit |
| registration.current_revision ↔ revision.patient_record | Insert exact same-transaction initial/current snapshot; deferred owner/equality check; no nullable fake current revision |
| Proposed role/policy/scope → publication decision → request/effect → sealed role/policy/scope | Draft semantic content and real bootstrap event permit initial setup. Seal material before decision; publication is metadata, not hidden child mutation. No invented prior ordinary grant |
| record_reference → target with target fields pointing back to references | Create all tables first; add FKs in a later group; construct only the exact actual target/effect graph in one transaction. No unchecked UUID placeholder |

Deferring a constraint does not remove it: commit must fail if unresolved. Do not disable triggers, drop FKs, use fake rows or defer public-ID/operation uniqueness to dodge conflicts. All ordinary FKs are initially immediate; a documented construction command explicitly defers only the named relationships it needs.

For new clinical/patient resources, the [scoped creation ordering](access-and-guards.md#creating-a-record-before-its-scope-exists) inserts the checked pending reference/binding before its actual target inside one transaction. This avoids requiring a pre-existing appointment/scope to create a registration, while commit validation prevents orphan references or an everlasting creator-read shortcut. The operation-entry lock similarly resolves the operation record's own numbering dependency without another recursively required operation row.

## Index and ownership proof

The checker verifies every FK's source/target columns exist and its referenced columns have a concrete PK/unique key, index definitions refer to actual fields and all table documents resolve. Composite data-space FKs enforce same-space links directly where both ends are business-owned. Mixed/global target exceptions are explicitly checked in G-SPACE, not resolved by unsafe null wildcard logic.

Database policy/constraint execution, lock ordering, deferred trigger behaviour and query plans remain required local tests; structural checking alone cannot certify the graph.
