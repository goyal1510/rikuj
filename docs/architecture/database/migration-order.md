# Migration groups and local enablement order

**Historical first-slice checkpoint:** use the [current platform v1](platform/README.md) and [current dependency order](platform/build-order.md). The narrower design decisions below are retained as the original input, not authority to recreate the replaced target union or run migrations.

Status: design order only. These group labels are **not migration filenames** and no SQL was generated. Keep one reviewed Drizzle/SQL author/apply history when implementation starts; no copied reference-project migrations, second ledger or direct hosted push.

## Whole-platform precedence

These are **first-slice groups only**. The [whole-platform build order](platform-build-order.md) and [G40–G50 gates](platform-gaps.md) now precede migration authoring. In particular M50 must be revised after selecting the scalable typed-reference representation; do not automatically extend the baseline 61-target union. Domain packages need their own reviewed field/constraint/index/access contracts and complete dependency closure.

## Planned groups

| Group | Objects / intent | Dependency and exit requirement |
| --- | --- | --- |
| M00 | Verify selected engine/driver/tool versions, exact target and empty/local replay plan; define role and private schema ownership | Actual environment later; no hosted reset. No SQL files until P1.W2 shared/domain physical gates and applicable P1.6–P1.9 implementation contracts are satisfied |
| M10 | platform and reference table definitions; finite native SYS metadata sequences | Empty tables only. Field defaults can refer to trusted transaction settings, but there are no un-attributed seed rows. Native sequence objects are infrastructure, not entity tables |
| M20 | organisation and identity table definitions, actor-person link | Root/party/source identity columns fully declared; FK cycles are not broken with arbitrary unchecked UUID text |
| M30 | patient, scheduling, clinical and records table definitions; registration revisions and request-date preferences | Full supporting stay/evidence references defined; file-object null gate remains active |
| M40 | iam table definitions, including real actors, role/policy/scope/clinical and exact effect/decision/audit/bootstrap records | No invented admin/Auth UUID, no unrestricted runtime grant, no default clinical/signing role |
| M50 | platform.record_references closed target union; attach concrete FKs, PK/unique/checks and declared indexes across all tables | All target tables exist before FK attachment. Named cycles are DEFERRABLE INITIALLY IMMEDIATE; unique public/operation/counter constraints stay immediate |
| M60 | Invoker-security technical audit/ID/code/scope/material/subject/revision/effect/lineage guards, with constrained schema/grants | Static implemented owners only; no SECURITY DEFINER shortcut, request-built SQL or recursive audit-event insertion. Common technical constraints active before rows |
| M70 | Enable and FORCE RLS, establish non-recursive policy-fact graph, exact runtime/job/bootstrap privileges and safe invoker views if needed | anon/authenticated/PUBLIC have no application-schema table grants; owner/bypass credentials are not runtime. Unverified policy paths deny instead of broadening grants |
| M80 | Local replay and negative graph/role/concurrency tests; inspect generated SQL and extension/privilege/advisor findings | Actual SQL execution later; match all structural and acceptance cases before enabling app traffic |
| B01 | Separately authorised real initial-actor/metadata/bootstrap commissioning operation after migration review | This is an operational transaction, not a schema migration with hardcoded users. Set real writer/context, finite SYS numbering, catalogue seeds, root/party/scope and bounded setup together; close setup on success |
| B02 | Approved fictional/local fixtures and scope-specific onboarding tests | Isolated reproducible records; no assumption fixture labels are real clinicians/clinical authority. One hosted project does not authorise destructive fixture cleanup |

Groups can be packaged into reviewable migration files after toolchain choice, but preserve these dependencies and tests. Creating empty tables before adding cyclic FKs is not a window for unguarded runtime writes: do not grant/enable application traffic until all dependent groups pass.

## Data insertion order is separate

Migrations do not create the first fake user just to satisfy common fields. The later B01 procedure verifies the intended real issuer/subject and actual commissioning basis, serializes first setup, pre-generates the actor UUID and SYS public ID, inserts the real self-attributed actor and verified binding, and provisions actual metadata/root/party/setup graph with named constraint deferment. New ordinary grants are limited to the reviewed setup effects; no indirect clinical/financial privilege.

All required catalogue versions/values and namespace/kind rows for that bootstrap are real reviewed configuration inside the same accountable operation, not seed inserts with null audit fields. The first-actor guard permits only that explicit provisional identity path; all remaining actor/reference/code checks must hold at commit. If any step fails, roll back the application records; unused SYS sequence values are acceptable. Expired/changed setup effects are rejected and no shared project reset occurs.

## Required replay and rollout checks

- Empty local database replay reaches the same reviewed schema/constraints/indexes/guards/role grants without a source-project dependency.
- Schema-only migration contains no credentials, project URL/password, fake Auth users, business/patient data or managed-auth/storage DDL.
- Expected upgrade path preserves existing IDs/data/counters; applied migrations are immutable. Seed/onboarding is a separately audited operation rather than modifying applied schema files.
- Spec FKs and all constraint/guard tests run on the actual pinned engine; policy recursion, missing grants, wrong data space and pooled-context leaks fail safely.
- Duplicate operation and concurrent sequence/revision/publication tests prove no duplicate effect or stale approval. A passing build or regex is not sufficient.
- Review the large typed-reference union and index maintenance cost under representative scoped queries; validate the declared exclusions rather than indexing every metadata field blindly.
- Only after local proof and separate explicit authorisation should reviewed changes be considered for the one shared hosted project. Do not link/apply/reset a project from these instructions today.

[Acceptance matrix](acceptance.md) · [Environment policy](../environment-policy.md) · [Active checklist](../../product/implementation-checklist.md)
