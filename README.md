# Rikuj

Rikuj Ventures Private Limited. An India-focused healthcare management product being prepared from researched clinic, hospital and connected-business workflows.

**Current stage: monorepo and local/hosted database structural foundations implemented.** The first staff-web workspace installs and builds, and the local Supabase stack is running. The local 438-table structural baseline and Drizzle migration pipeline are implemented. The hosted structural baseline matches local replay and has no pending migrations. The common ID/audit layer is installed and tested locally, with hosted mechanism parity. A local staff shell and illustrative My Day are available; patient functionality, remaining domain guards and positive access/bootstrap remain pending. [Local commands and witnessed limits](docs/engineering/README.md). Application hosting/pilot remains deferred.

- [Documentation home](docs/README.md): business, data, application and engineering reading paths.
- [Implementation checklist](docs/product/implementation-checklist.md): one active phase-wise queue, dependencies and acceptance evidence.
- [Current direction](docs/product/direction.md): confirmed requirements, selected design baselines and deferred work.
- [Initial application](docs/applications/initial-application-boundaries.md), [organisation scope](docs/domains/organisation/operating-context-and-scope.md) and [access contract](docs/platform/access/initial-enforcement-contract.md): selected paper contracts; not running software.
- [Repository structure](docs/architecture/repository-structure.md): ownership and future code boundaries.
- [Decision register](docs/decisions/README.md): what is settled and what still needs a decision.

Start with the documentation home rather than reading every research file. Working application records and credentials do not belong in Git. Examples in the docs are fictional, not records of delivered care.

[First-slice database specification](docs/architecture/database/README.md): schema/table chapters, exact fields/FKs/constraints/indexes, access/guard requirements and migration-order plan. Historical first-slice design input; current structural delivery is tracked in the [whole-platform specification](docs/architecture/database/platform/README.md).

[Whole-platform database plan](docs/architecture/database/coverage/README.md): all existing physical/logical owners, proposed missing records/fields/relationships, specialty gaps and the revised dependency-aware specification order. No migrations.

[Current whole-platform physical v1](docs/architecture/database/platform/README.md): selected shared contracts, exact table chapters and revised build order. The original first-slice and coverage plans remain historical inputs. No migrations or database objects.

[Execution/API/file contracts](docs/architecture/execution/README.md) and [toolchain/ports](docs/architecture/toolchain/README.md): selected whole-platform designs and exact package evidence, no installs, runnable endpoints or migrations.

- [Monorepo and database execution plan](docs/product/foundation-execution-plan.md): concrete P2–P8 tasks, code ownership, complete local database setup, separate hosted handoff and proof; planning only.
