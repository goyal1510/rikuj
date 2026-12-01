# First-slice physical database specification — historical baseline

**Current successor:** [whole-platform physical v1](platform/README.md), [selected shared contracts](platform/shared-contracts.md) and [current build order](platform/build-order.md). This unchanged 75-table input is retained for traceability/validator regression, not as a competing current schema. In particular its target union and managed-file null gate are superseded in the current contract.

Status: selected P1.5 design baseline, 30 November 2026, under Jayant's request for a table-by-table specification. **No SQL/migration, database object, Supabase connection, seed, user or application has been created.** PostgreSQL 15+ is the intended baseline for this design; the actual project/version is still unverified and must pass the later toolchain preflight.

This specifies organisation/service setup, staff/access, patient registration, appointment/walk-in, arrival and consultation start. It is not the complete hospital/diagnostics/financial database and does not activate every selected supporting record as a product feature.

## Whole-platform scope now governs the next step

The [coverage matrix](coverage/README.md) reconciles all 75 tables, all 61 deferred logical definitions and the remaining proposed records/fields/relationships. Read the [architecture gaps](platform-gaps.md) and [platform build order](platform-build-order.md) before expanding or implementing this baseline. Its central typed-reference union and IAM/setup effects require whole-platform review; no database objects have been created.

## Reading order

1. [Common columns, types and invariants](common-and-types.md).
2. [Table chapters](#table-chapters): exact columns/nullability/defaults, FK endpoints, constraints/guards, indexes and logical sources.
3. [Physical refinements and deferred scope](refinements-and-coverage.md): how the logical definitions map, what changed and what remains later.
4. [Access, constraints and technical guards](access-and-guards.md).
5. [Relationship and creation-order notes](relationships.md).
6. [Migration groups and replay acceptance](migration-order.md).
7. [Walkthrough and negative cases](acceptance.md).

[specification.json](specification.json) is the structured physical contract, including the expanded six common fields on every table. The table chapters are its human-readable view. Domain dictionaries still own business meaning; this specification owns the selected physical representation. Changes must update both representations and the source-field mapping, not create a competing dictionary. No ORM/migration generation is performed from this JSON in this increment.

## Table chapters

| Schema | Tables | Ownership | Reference |
| --- | --- | --- | --- |
| platform | 7 | Data-space isolation, numbering, finite record/field/reference registries and operation idempotency | [Tables](tables/platform.md) |
| reference | 3 | Versioned controlled vocabulary, labels and chip metadata | [Tables](tables/reference.md) |
| organisation | 20 | Parties, facilities/sites/locations, departments/services, workforce/credentials and record authority | [Table index](tables/organisation.md) |
| identity | 7 | Source-scoped people, purpose-specific contacts/addresses/identifiers and actor-person association | [Tables](tables/identity.md) |
| iam | 22 | Actual actors/bindings, scoped roles/policies, clinical scope, restrictions, typed decisions/execution/audit/bootstrap | [Table index](tables/iam.md) |
| patient | 4 | Local registration/current particulars, immutable registration revisions and related people | [Tables](tables/patient.md) |
| scheduling | 8 | Offered sessions, requested date preferences, appointments, attendance and checked links | [Table index](tables/scheduling.md) |
| clinical | 3 | Actual contact/contributors and the full existing stay-reference definition | [Tables](tables/clinical.md) |
| records | 1 | Exact narrative/source evidence version; managed file activation separately gated | [Tables](tables/records.md) |

75 physical tables map 61 selected existing logical definitions plus 14 explicit physical support/refinement structures. The other 61 of the earlier 122 logical definitions are deferred, not deleted or assumed implemented. Counts explain this increment's coverage, not a completion percentage, desired final table count or instruction to deploy all objects immediately.

## Boundaries fixed here

- Application-owned data is outside `public` and managed `auth`/`storage`. All nine schemas are private/unexposed to browser Data API table access. Private namespace does not itself enforce row/field permissions.
- `platform.data_spaces` is a technical isolation root, distinct from legal party, commercial account, facility, site and patient issuer. Each business-owned row has a required `data_space_id`; same-space concrete FKs are composite where both endpoints are business-owned. It does not claim that every hospital/group has the same legal hierarchy.
- UUIDv7/server ownership, readable public IDs and six audit columns follow the [selected contracts](../../platform/data/common-columns.md). `identifier_namespace_id`, `public_sequence` and `row_version` are explicit physical helper columns, not a renamed set of user-required common fields.
- Source precision, unknown DOB/age/subject, purpose-specific relationships and clinician/source attribution remain representable. No compulsory national ID, portal account, patient merge, fake slot/date or fake clinician is added.
- Cycles are acknowledged: create the object graph first and attach deferrable constraints before enabling writes; actual bootstrap inserts are atomic. A missing future table is not an excuse for an unchecked UUID column.
- Current patient registration and its intake/site binding exist before booking/attendance; authorisation must not derive all patient visibility from appointments.

## Current gate and limitations

P1.5 completed the **first-slice** physical design brief only. P1.W2 now precedes implementation: resolve the shared architecture gates and expand the whole-platform specifications. This is not migration-ready release authorisation. Finish P1.6 typed command/response/paging/error/concurrency contracts, P1.7 managed-file lifecycle, P1.8 complete time/options/transition bindings and P1.9 pinned stack plus verification plan before authoring enabled migrations. The schema/FK/index/guard targets here are selected; exact reviewed SQL and actual engine/advisor/query-plan proof are later implementation.

Run `python3 scripts/docs/check_database_spec.py` and `python3 scripts/docs/check_docs.py` from Rikuj's root. [validation.json](validation.json) captures specification checks. Static checks do not parse SQL, execute constraints/policies, render Mermaid, prove medical/legal rules or validate throughput.

## Validator rejection checks

`python3 scripts/docs/check_database_spec.py --self-test` exercises four damaged metadata copies in temporary directories: dangling FK, unknown index column, nullable required audit actor and a lost current patient DOB mapping. [Captured rejection results](checker-negative-cases.json) demonstrate these failures are caught. An immutable history copy must not mask a missing current field; only the explicitly moved actor-person and date-preference mappings may resolve through another owner. No repository input or database is mutated.
