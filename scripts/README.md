# Repository scripts

Runnable checks and maintenance commands live here, grouped by responsibility. Create a group only when it contains a real script.

## Current commands

| Script | Run from the repository root | Effect |
| --- | --- | --- |
| [Database specification checker](docs/check_database_spec.py) | `python3 scripts/docs/check_database_spec.py` | Reads structured table/field/FK/index/source mappings and reports consistency; no SQL, network or database access |
| [Documentation checker](docs/check_docs.py) | `python3 scripts/docs/check_docs.py` | Reads documentation and reports local link/anchor, transfer-manifest and dictionary checks; writes its validation report; no application/database/network operation |

The checker can optionally read an original research checkout with `--source-root` to compare transfer input hashes. No local machine path is required for its default run.

## Placement rules

- `docs/`: documentation checks and related maintenance.
- Add future groups such as `repo/`, `database/` or `dev/` only for actual tasks.
- Use descriptive action names, documented inputs, predictable exit codes and explicit targets. Never commit credentials. Scripts with destructive or external effects must state those effects and use the applicable authorisation rules.
- Keep business operations and runtime helpers in their owning packages rather than repository scripts.
- Shared configuration packages belong under `packages/tooling/` when required.
- Document new commands here; expose common commands through the root package manifest once a runtime workspace exists.

[Engineering instructions](../docs/engineering/README.md) · [Repository boundaries](../docs/architecture/repository-structure.md)

The database specification checker also supports `--self-test`: it creates temporary damaged metadata copies and confirms expected rejection, without editing the actual specification or connecting to a database.

## Current platform and execution documentation

| Command | Effect |
| --- | --- |
| `python3 scripts/docs/check_platform_coverage.py` | Reconcile original evidence/page/KPI/specialty ownership; writes static report only |
| `python3 scripts/docs/check_platform_spec.py --self-test` | Current full physical model/source/FK/index checks and damaged metadata rejection; no SQL |
| `python3 scripts/docs/render_platform_spec.py` | Render selected physical JSON into documentation chapters |
| `python3 scripts/docs/check_execution_contracts.py --self-test` | Command/query/input/writer/transport/pin metadata checks and six bad-copy rejections; writes reports only |
| `python3 scripts/docs/render_execution_catalogue.py` | Render the explicit operation registry into Markdown; no runtime API/schema generation |

Package/runtime installation, app/DB/file/browser execution and migrations are separate authorised work, not side effects of these scripts.

## Runtime foundation commands

Root manifests now orchestrate `pnpm check`, `pnpm build` and `pnpm dev`. [Architecture boundary checker](quality/check-boundaries.mjs) inspects actual package imports/dependencies and rejects forbidden examples. [Local engineering](../docs/engineering/README.md) records the pinned toolchain and actual local Supabase preflight. No remote apply or deployment runs from install/build/CI.

`pnpm catalog:check` verifies consumed exact direct dependency pins; `pnpm boundaries:check` runs the AST workspace checker and the unit suite tests prohibited on-disk examples. `pnpm db:inspect-local` performs the bounded read-only local Drizzle preflight through the shared database adapter; it rejects a hosted target and prints no credentials. It does not create tables, replay SQL or apply remote migrations.

Application migration commands now use Drizzle: `pnpm db:generate --check`, `pnpm db:migrations:check`, guarded local apply and structural replay. `scripts/db/render-structure.py` maintains typed schema mappings only and never emits migration SQL. Legacy Supabase SQL is checksum-frozen provenance; see [DEC-025](../docs/decisions/025-drizzle-migration-ownership.md).

Hosted Drizzle work is explicitly invoked with `pnpm db:migrations:check-hosted` or `pnpm db:migrations:apply-hosted`, followed by `--credentials-file /private/path/setup.txt --ca-file /private/path/supabase-ca.crt --project-ref <selected-ref>`. These commands are never install/build/CI side effects. The [migration decision](../docs/decisions/025-drizzle-migration-ownership.md#hosted-operator-controls) owns target/TLS/isolated-file/rollback controls.

`pnpm db:verify-common-local` creates only a new disposable proof database, stages accountable synthetic metadata before the guards, replays all remaining migrations and runs native audit/allocator/idempotency cases. It refuses an existing scratch database and drops only the one it created. `db:verify-structure-local` now also compares native function/trigger/sequence definitions, excluding mutable sequence values. Native constraint probes run at the pre-guard replay stage. Hosted apply requires both current proof reports bound to the exact migration hashes.


## Local Development Helpers

- [Care-web launcher](dev/start-care-web.mjs): the app's dev script calls this cross-platform Node entry. It defaults to Webpack, a 3,072 MiB Node heap when no explicit caller limit exists, and loopback binding; forwards port/bundler/options and exit/shutdown signals. It does not install, build, reset caches or touch data. See [current engineering limits](../docs/engineering/README.md#current-development-launcher--7-december-2026).
- [Memory report](dev/report-memory.py): `pnpm dev:memory` uses macOS vmmap for physical footprint and peak after verifying the listener belongs to this checkout. Read-only; RSS is not its replacement.
