# Whole-platform execution contracts

Status: selected documentation design, 30 November 2026. Owner: Codex for contracts/traceability/verification plan; Jayant for material operating policy. **No application, dependency installation, runnable API, file service, migration or hosted operation.**

These contracts complete the design work for P1.6–P1.9 against the [current physical database v1](../database/platform/README.md). A typed contract is not an implemented route or executed database proof. The original page catalogue remains presentation input; this is the command/query boundary, not another list of screens to scaffold.

## Read by concern

1. [API and public types](api-contract.md): transport, public references, DTO/field registries, queries/paging/errors and API compatibility.
2. [Transactions, access and durable work](transaction-contract.md): verified context, revocation fences, expected revisions, idempotency, financial/stock locks, outbox/attempt/reconciliation and cache boundaries.
3. [Domain operation catalogue](catalogue.md): all 50 workstreams, explicit actions, physical inputs/projections, effect/write ownership and workflow-specific invariants. [Structured catalogue](registry.json).
4. [File lifecycle and provider boundary](file-contract.md): upload/scan/link/release/download/disclosure/rendition/retention with exact failure and retry semantics.
5. [Time, quantities, options and presentation](value-contract.md): strict serialisation and source precision, effective intervals, versioned choices and per-user/page controls.
6. [Toolchain and repository contract](../toolchain/README.md): exact selected package pins, official evidence, dependency boundaries, one lockfile/task graph and single migration history.
7. [Verification and worked examples](verification.md): what is statically reconciled now versus what must actually pass during local implementation.

## Cross-application sign-in addition

[SSO and client sessions](sso-and-client-sessions.md) records the reference review and DEC-023 target: central login with app-local sessions and independent access. Provider/session persistence and local proof remain explicit gates before enabling multiple clients; this addition does not create an Auth app.

## Current decision boundary

The command catalogue describes authorised business intentions. It never exposes arbitrary table insert/update, raw Drizzle schema, dynamic SQL, client-supplied actor/scope/approver/audit columns or browser database credentials. Future schemas/constants are generated from explicit contract owners, not directly from all database fields. One staff client supports clinic/hospital and connected-business configurations; patient/helper, partner, company and public audiences stay separate.

Migrations, package/lockfile creation, runtime implementation and local/hosted tests are not performed here. Source-dependent clinical criteria, legal retention, payer/state/package terms, licensed data and actual customer financial authority remain explicit feature-activation values. Library metadata is compatibility evidence, not an installation/build/security audit. Hosting remains last; one hosted development/production project remains the user's chosen arrangement.

## Manual first-flow refinement

[Manual-flow contract](manual-flow-contract.md) and its [structured definitions](manual-flow-contract.json) resolve nine first-flow design gaps. They refine the registry with typed view joins, patient-scoped contact/address actions, booking locks, attendance/queue identities, exact note signatures, options and auth/context transports. Physical tables/fields are unchanged. Optional AI remains deferred.

## Server Views And Configurable Tables — 17 December 2026

[Selected shared contract](server-view-contract.md) defines opaque immutable URL state, server queries, database-managed page/options/card definitions, personal defaults and named revisions. [Physical gap review](../database/platform/server-view-gap-review.md) is a proposed delta against existing owners, not applied structure. DEC-026 preserves cursor paging and adds explicit history/sharing/retention behaviour. Documentation only; no migration or application integration.
