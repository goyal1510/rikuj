# Repository and implementation boundaries

Status: first runtime workspace implemented on 1 December 2026. The detailed [package/port/task contract](toolchain/repository-and-tasks.md) remains the design owner; [local engineering](../engineering/README.md) records actual commands and limits. Staff-web/contracts/values/shared-UI/tooling and a local database-preflight adapter now exist; other paths below remain planned.

## Existing layout

`docs/` contains the organised research, logical models, page/access mappings and active implementation queue. `scripts/docs/` contains the dependency-free document validator. The root README and AGENTS point to current owners. Root manifests/lockfile, the first staff app and consumed contracts/values/tooling packages now exist. The local Supabase config exists; application SQL and hosted configuration do not.

## Proposed future code layout

```text
apps/
  care/web/                 # selected first responsive staff application
  # patient/web, company/web, native clients only when their boundaries justify them
packages/
  domains/<domain>/         # typed business models, reads and commands
  platform/<capability>/    # identity/access, files, audit, time, notifications as needed
  integrations/database/    # server-only Drizzle/Postgres adapter and maintained schema
  integrations/<partner>/  # provider-specific boundary, only for an actual integration
  web/ui/                   # shadcn primitives, tokens, shell and shared controls
  tooling/<config>/         # shared TS/lint/test configuration with real consumers
  # Explicit shared API contracts only when multiple clients need them

scripts/                    # runnable repository checks and maintenance commands
docs/                       # canonical domain/system docs, not duplicate code ownership
```

`apps/care/web` is the selected first-client path; other app/package paths above remain proposals. Login stays inside this first client. One app can support clinic and hospital configurations. A department, role, specialty, payment route or country dimension is not automatically a deployable application. Directory groups are not packages; create workspace manifests only at real package leaves.

## Dependency direction

Routes/controllers depend on their owning domain reads/commands and shared platform interfaces. Domain business logic does not import UI, Next.js request/cookie objects or another app's source. Provider/database adapters implement explicit boundaries; integrations must not import client components. Shared UI receives approved projections and callbacks, not credentials or privileged database clients.

The selected binding uses injected typed domain ports from one restricted transaction/unit of work; the concrete database adapter implements them. See the [current port contract](toolchain/repository-and-tasks.md). Domain code does not import Drizzle or a concrete adapter. Do not create mutually dependent domain/database packages. Cross-domain money/care changes need an owning command/transaction; a generic shared utility must not become a hidden workflow engine.

## Route and page organisation

Use domain/action-shaped routes and thin framework entry files; patient list/new/detail/edit and billing process types remain contextual pages. Central page metadata owns stable page key, path builder, title/breadcrumb, parent group, availability and display capability. Server commands independently enforce current permission and scope. The [page catalogue](../applications/navigation-and-page-catalogue.md) is proposed input, not 190 routes to scaffold as empty screens.

## Data and platform boundaries

Multiple owned Postgres schemas and Drizzle are the selected direction, but folder names do not predetermine schema names/counts. Before SQL: explicit business/issuer/site scope; six common columns and actors; logical-to-physical mapping; relationships/constraints; revisions; controlled code vocabularies; safe projections; grants/RLS/API exposure; indexes and retry/concurrency; clean local migration replay.

Do not model every published field or specialty as a compulsory base table. Preserve source-only/provisional records without invented identifiers. Detailed platform implementation is gated by the [decision register](../decisions/README.md).

## Verification before scaffolding

Pin compatible runtime/package-manager/framework/tool versions after checking current official sources; record one lockfile strategy and task graph. Choose the auth and protected database path before creating route patterns. Prove one form/table/command with the intended libraries, then extract genuinely shared packages. Hosting remains the final phase.

[Reference/stack comparison](reference-and-stack-comparison.md) · [Foundation command contracts](foundation-contracts.md) · [Implementation checklist](../product/implementation-checklist.md)

## Scripts versus shared configuration

Root `scripts/` contains runnable repository commands, grouped by responsibility. Shared TypeScript/lint/test configuration packages belong under `packages/tooling/` when they have real consumers; they are imported configuration, not operational scripts. Application business logic and reusable runtime utilities remain in their owning application/domain/platform packages. See the [script conventions](../../scripts/README.md).

## Selected first-slice contracts

[Application and auth boundaries](../applications/initial-application-boundaries.md) · [Operating context and scope](../domains/organisation/operating-context-and-scope.md) · [Typed access enforcement](../platform/access/initial-enforcement-contract.md) · [One shared hosted project](environment-policy.md). These are documented contracts; package construction and database enforcement are future tasks.

## Selected first-slice schemas

The [physical specification](database/README.md) now selects private `platform`, `reference`, `organisation`, `identity`, `iam`, `patient`, `scheduling`, `clinical` and `records` owners for the first slice. This does not create packages/services per schema or decide all future domain namespaces. Concrete table/FK/index/guard requirements are there; package/driver/pinned-version construction remains later work.

## Current execution decision

[API/field registry and transactions](execution/README.md) supersede earlier pending command-binding wording. [Exact toolchain pins and single SQL-history ownership](toolchain/README.md) govern future setup; no manifests/packages/migrations were created by selecting them.

[Foundation execution plan](../product/foundation-execution-plan.md) provides the concrete future paths and package activation order. The shared-library form/table proof is a P2 task; finishing every remaining concept image is not a P2/P3 dependency.

[Shared extraction and public-export enforcement](toolchain/repository-and-tasks.md#shared-ownership-and-extraction-rule-1-december-2026) records the implemented reuse rule, catalogue, AST import checker and remaining verification limits.
