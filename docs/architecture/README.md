# Architecture and implementation boundaries

Status: organised research and proposed design; not implemented software. Use the [active checklist](../product/implementation-checklist.md) for delivery status.

- [Rikuj repository proposal and dependency rules](repository-structure.md)
- [Foundation ownership, bootstrap and query/command contracts](foundation-contracts.md)
- [Reference and stack comparison — retained proposal](reference-and-stack-comparison.md)
- [Pre-development decisions and database direction](pre-development-decisions.md)
- [Clinical-to-foundation reference boundaries](reference-boundaries.md)
- [Current decision register](../decisions/README.md)

## Current implementation baseline

[One hosted project for development and production](environment-policy.md) — selected paper contract; no runtime implementation or actual grants.

## Identifier decision

[Public-ID contract](../platform/data/public-identifiers.md) supplies the selected readable format/allocation behaviour. The subsequent P1.4 contracts select the server UUIDv7 generator and audit/bootstrap semantics; physical/runtime implementation remains pending and no schema objects have been created.

## Common write identity and provisioning

[Common columns](../platform/data/common-columns.md) now have selected UUIDv7, database guard/stamping and bounded initial-actor rules. P1.5 now supplies a bounded 75-table physical baseline. The later [whole-platform physical v1](database/platform/README.md) and [execution contracts](execution/README.md) supersede that bounded checkpoint; actual database setup is still unstarted.

## Selected first-slice physical database

[Table-by-table specification](database/README.md) · [Types/common rules](database/common-and-types.md) · [Scope/guards](database/access-and-guards.md) · [Logical refinements](database/refinements-and-coverage.md) · [Migration order](database/migration-order.md) · [Acceptance cases](database/acceptance.md). No SQL or project operations.

## Current whole-platform specification

[Selected physical v1](database/platform/README.md) · [Shared decisions](database/platform/shared-contracts.md) · [Build order](database/platform/build-order.md) · [Static acceptance/proof](database/platform/acceptance.md). P1.W2 is documented; no executable database or actual runtime proof.

## Whole-platform planning checkpoint

[Coverage matrix and ten domain chapters](database/coverage/README.md) · [Existing-table and architecture gaps](database/platform-gaps.md) · [Whole-platform build order](database/platform-build-order.md). Candidate records are not completed physical tables.

## Shared sign-in across applications

[SSO and client-session direction](execution/sso-and-client-sessions.md): observed personal-reference design, alternatives, central login/app-local sessions, mobile/API boundary and pending provider/persistence/logout proof. Documentation only; DEC-023.

## Whole-platform execution contracts — current

P1.6–P1.9 selected documentation: [API/transactions/files/values](execution/README.md), [operation catalogue](execution/catalogue.md), [toolchain](toolchain/README.md), [ports and task/migration ownership](toolchain/repository-and-tasks.md), [actual local proof required later](execution/verification.md). The original foundation examples remain conceptual inputs; no endpoint, lockfile, application or migration exists.

[Execution plan](../product/foundation-execution-plan.md): future runnable repository and complete local database construction, verified access, separate hosted handoff and P4–P8 proof. No setup has been executed.
