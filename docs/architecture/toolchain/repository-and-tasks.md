# Repository, dependency and future task graph

Status: design selected 30 November; shared runtime architecture strengthened 1 December 2026. Staff web, contracts, values, shared UI, tooling and local database-preflight adapter now exist. Other domain/provider/worker paths below remain planned. [Actual commands/proof](../../engineering/README.md) distinguish installed leaves from the future platform. [Toolchain pins](README.md) · [Execution contracts](../execution/README.md).

## Package ownership and ports

```text
apps/care/web/                    first staff client; app routes, login, composition
apps/care/worker/                 only when actual outbox/file jobs are implemented
packages/contracts/care/         public DTO/Zod schemas, refs, action/field keys, API paths
packages/domains/<domain>/        domain queries/commands, invariants, projections, ports
packages/platform/access/         verified context types, typed current policy evaluation
packages/platform/operations/     operation/outbox/lease and transaction port contracts
packages/platform/files/          evidence/file application contracts, not provider secrets
packages/platform/values/         civil date/instant/decimal/quantity and safe format contracts
packages/integrations/database/   server-only Drizzle mappings, repositories, unit-of-work
packages/integrations/auth/       Supabase server session/provider verification adapter
packages/integrations/storage/    broker-only S3 byte operations
packages/integrations/<provider>/ only an actual accepted partner adapter
packages/web/ui/                  shadcn Radix source/tokens, table/card/chart primitives
packages/tooling/<config>/        real TS/ESLint/test consumers
scripts/{docs,quality,db,dev}/     repository checks/maintenance, not business logic
drizzle/                         active Kit SQL/snapshots/journal; sole application history
drizzle/legacy/                  frozen provenance, never an active replay queue
```

One responsive staff app supports configured clinics/hospitals/connected businesses. The worker is a backend runtime of that product, not another staff role/app or a reason to scaffold an empty package. Patient/partner/company/public clients remain deferred audiences with explicit contracts. Directory groups are not packages; use the existing two-level workspace pattern `apps/*/*`, `packages/*/*` only for actual leaf manifests/consumers. Do not create 28 packages merely to mirror private database schemas.

Dependency order: app composition imports domain services + concrete adapters; domain services import their own models/ports and public/platform contracts; adapters implement these ports and may import **type-only** domain port definitions. A domain does not import the concrete database adapter, Next request/cookie, UI, provider SDK or another app. Public contracts do not import Drizzle/schema/server-only modules. Cross-domain commands receive typed repositories from the same transaction/unit-of-work; no mutually importing services or nested separate DB commits.

Future exports separate public DTO/type entry points and `server` entry points; use `server-only` guards and build/import checks, not folder names alone. Frontend field constants come from approved DTO metadata; DB column constants stay server-side. App page/nav metadata owns route/title/description/breadcrumb/sidebar and display capabilities; API path/action metadata is separate but centrally typed. Neither registry is an access-control decision.

## Multi-client identity ownership

[SSO and client sessions](../execution/sso-and-client-sessions.md) owns the new central-entry requirement and reference review. Identity/session ports remain independent of app routing; each consumed client gets its own adapter/session. A future real `apps/identity/web` is a candidate central UI owner when multiple clients justify it, not a package to scaffold now. The Supabase OAuth server is a feasibility candidate, not a proven installed client library or a new package pin. Do not assume the existing SSR helper alone implements an OAuth-server client exchange.

## Pooling and session contract

Select postgres.js with Drizzle on the Node server. Ordinary application/job pool roles are restricted NOBYPASSRLS/invoker, never migration/owner/service credentials. Choose explicit transactions with `SET LOCAL` verified actor/context, reset by commit/rollback. Disable prepared statements (`prepare: false`) in the initial adapter so transaction-pool compatibility is not accidentally assumed; tune only after actual selected pool mode proof. Use direct local DB for migration/replay; hosted/session/transaction pool endpoint is not inferred from a URL string or port.

Initial budgets: web pool max 5 connections/process, worker max 2; connect timeout 10 seconds, idle timeout 20 seconds, interactive statement 5 seconds/lock 2 seconds. Aggregate process/worker/verifier budget must fit actual local/provider limits before activation; these are design caps, not a promise about free-tier capacity or a command to provision resources. Strict managed-session verification uses its separately reviewed minimum read-only port/privileges, not broad auth/schema reads. Never store request actor settings on a pooled session outside its transaction.

## One migration owner

Select **Drizzle Kit generation and Drizzle migrator application**, with reviewed SQL/snapshots/journal under `drizzle/` and one active `drizzle.__drizzle_migrations` ledger. [DEC-025](../../decisions/025-drizzle-migration-ownership.md) supersedes the earlier Supabase application-history choice under Jayant's explicit instruction. Schema, checks/indexes and all concrete FKs are maintained in the shared database package; native guard/security/deferral SQL uses custom migrations in the same journal. No schema `push`, competing Supabase apply or edits to applied SQL.

The first 21 local-only SQL files are frozen byte-for-byte in `drizzle/legacy/` with their checksums; the old database ledger remains provenance and receives no new application entries. Local migration/seed automation in Supabase config is disabled. Supabase-managed platform migrations remain infrastructure-owned. Fresh application databases replay Drizzle from empty; existing local adoption requires exact frozen versions and a verified catalogue fingerprint, never a blind timestamp stamp.

Normal flow: approved physical change → maintained Drizzle definitions → `pnpm db:generate change_name` → SQL/native security review → `pnpm db:migrations:check` → guarded apply/replay and access tests. `--custom` uses the same journal after schema drift is resolved. Generation creates no connection. Actual local apply is under an advisory transaction lock and exact hash/time prefix validation. Application hosting remains deferred. The later explicitly authorised structural baseline may be applied to the verified hosted target with writes disabled; remaining common/business protection tests gate write activation.

## One lockfile and scripts

Use one future root `pnpm-lock.yaml`, exact direct version pins from the evidence manifest, `workspace:*` for internal packages and explicit package-manager/runtime pins. No separate npm/yarn/app lockfiles, unchecked postinstall scripts or copied broad overrides. Root scripts orchestrate; leaf scripts own build/type/lint/test tasks. Shared configuration is imported from consumed tooling packages; operational scripts do not become a hidden domain layer.

| Task | Dependency / input contract | Cache policy and proof |
| --- | --- | --- |
| docs:check / contracts:check | Markdown, public registry, physical JSON, pins/evidence, validators | Pure local content check; no external/DB mutation. Cache only exact inputs, never claim semantic/runtime proof. |
| lint / typecheck / boundaries | Dependency types/build outputs where needed; source/config/lockfile | Pure output with complete task/hash inputs; forbid cross-app/client→privileged imports and unbound/duplicate field/action paths. |
| test:unit / test:component | Contract/domain source, fixtures, pinned test environment | Deterministic isolated tests; no secret or real-record fixtures. Mock adapter tests are labelled mock. |
| build | `^build`, source, lockfile, relevant typed config | `.next`/dist outputs only; environment-dependent identity/auth output not reused across contexts. No migration/provider call in build. |
| test:db / test:api | Explicit disposable local target, replayed SQL/runtime roles and actual server | Uncached; fixture scope/transaction/concurrency/RLS proof, not owner connection only. Never default to a hosted environment. |
| test:e2e | Local app + local seeded DB/actors and prior applicable checks | Uncached; real browser modal/form/table/files/error/revocation flows, traces contain fictional data only. |
| dev / worker:dev | Actual consumed leafs/environment | Persistent and uncached; no background process started by docs/build validation. |
| db:generate-review / db:replay-local | Approved model, pinned actual CLI help/target/clean local DB | Uncached, explicit local target and mutation budget; no hidden network apply. |
| db:migrations:apply-hosted | Explicit Drizzle command, verified project/history and isolated reviewed SQL | Structural baseline authorised and verified on 1 December; never a default CI/build hook or permission to enable business writes. |

Sensitive DB queries, reports, exports, fixture secrets and local `.env*` never enter remote Turbo caches or uploaded test artifacts. Environment and input files that affect pure builds are declared in task hashing; absence is a real error, not an implicit fallback to another project. A cache hit does not prove a new permission or data-repair result.

## Implementation gate

Before P2/P3: recheck pins if stale, record deterministic installation/strict peer result, freeze actual local CLI configuration and image/engine tuple, verify migration/runtime/verifier/storage credential separation and run the acceptance matrix. No test bypass flag, owner connection or `--force` is accepted to make a declared contract appear green. Hosting remains the final phase.

Primary references: [pnpm workspaces](https://pnpm.io/workspaces), [Turborepo structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository), [Drizzle migration approaches](https://orm.drizzle.team/docs/migrations), [Supabase connections](https://supabase.com/docs/guides/database/connecting-to-postgres). The selected package/port/task/migration choices are Rikuj decisions; no source template is treated as automatically compatible.

Lossless DB value mapping is mandatory: date/timestamp string modes, numeric/bigint strings, transaction-local UTC, and exact six-digit timestamp handling are tested separately from display helpers. The driver default Date parser is not accepted as proof of microsecond preservation. Python documentation scripts use standard-library Python 3.11+; record the actual interpreter in validation evidence, without adding a Python application dependency.

Select strict peer-dependency validation and disable automatic peer installation in the future pnpm workspace configuration; pin required peers explicitly. Optional adapter/compiler peers are not pulled in merely because another package lists them. Verify the actual setting/behaviour under the pinned pnpm during P2, without using force or broad overrides to hide a conflict.

## Shared ownership and extraction rule 1 December 2026

Jayant requires reuse to be established instead of paying for repeated implementations. Before a second feature/client uses the same implementation, extract it to the right existing package, migrate the original consumer and use public exports in both. Do not copy first and promise later consolidation. A unique page can retain its own composition; reusable behavior must not be duplicated there. Add a new package only for a concrete responsibility and current consumer, rather than creating a catch-all `shared` or `utils` library.

| Reused responsibility | One owner / public surface | Consumer rule |
| --- | --- | --- |
| Button/Card and future selected form/table/sheet primitives | `@rikuj/ui/button`, `/card`, `/cn`, `/styles.css`; source `packages/web/ui` | Current normal and framework error pages consume the same components. Other primitives are added when consumed, using shadcn/Radix or selected libraries, not bespoke copies |
| Warm surfaces/fonts/action/border/focus tokens | UI package stylesheet | App global CSS imports it and declares its own Tailwind source scan; do not duplicate palette files per feature. Database status presentation stays separate |
| Public schemas, branded references, approved wire field/action/API metadata | `@rikuj/care-contracts/health`, `/references` now; domain-specific subpaths as implemented | Backend and UI consume the same accepted contract. Never generate unrestricted frontend write schemas from all database columns |
| Civil dates and future exact-value helpers | `@rikuj/values/civil-date` | No React, Next or provider coupling. Civil date, event instant, numeric quantity and audit timestamp retain separate semantics |
| Domain queries/commands, clinical/financial invariants and typed ports | Owning `packages/domains/<domain>` | Page/API/worker reuse the same command; do not reimplement validation, access-sensitive transition or balance rules in UI or scripts |
| Current actor/context/access and durable-operation interfaces | Owning `packages/platform/<capability>` | Domain-facing interfaces stay framework/provider neutral. A role label or hidden button is never the enforcement boundary |
| Database transaction/client/mapping and safe local inspection | `packages/integrations/database`; current exports `/local-target`, `/local-inspection` | Server/scripts consume explicit ports. Browser/client graph cannot reach provider/DB code. Current owner-role inspection is read-only preflight, not an application pool or RLS proof |
| Future Auth/storage/provider transport | Owning integration package, when consumed | No repeated SDK setup in route handlers; credentials and provider error handling remain server-side |
| Page key/path/title/breadcrumb/sidebar and page orchestration | App's single navigation/feature owner | Shared package types/controls may be reused, but private app routes are not exported to other apps. No cross-app source imports |
| Dependency versions | Consumed `catalog` in `pnpm-workspace.yaml`, reconciled with selected metadata pins | Installed direct dependencies use `catalog:`; internal links use `workspace:*`; peer compatibility ranges are separate. No unused catalogue entries or copied overrides |
| TS/ESLint configuration | Existing consumed tooling packages | Leaf configuration imports its owner; no diverging copied config blocks |

Public exports are exact subpaths, not `src/*` imports or wildcard access to the package internals. TS source packages are transpiled by the actual Next consumer; CLI-specific TypeScript entrypoints use the selected Node toolchain and explicit server condition. Do not add fake build tasks to source-only packages. A real non-transpiling consumer later requires an explicit compiled export contract, not an assumption that TypeScript executes everywhere.

### Enforcement and limitations

`pnpm catalog:check` verifies consumed direct catalogue pins against the selected metadata. `pnpm boundaries:check` now parses source imports/re-exports with TypeScript's AST; checks declared workspace/external dependencies, published subpaths/targets, package direction/cycles, cross-package relative imports, non-literal dependency loading, client-to-privileged transitive reachability and substantive exact source clones. It follows app-local `@/` imports and current relative/workspace exports; adding another alias/export strategy requires matching checker tests. Runtime configuration and third-party implementation are still verified by type/build/runtime tests; this is not a complete security or semantic-duplicate analyser.

On-disk fixtures test private-subpath/relative bypass, commented client directive plus re-export into server code, cycles, direct provider dependencies in contracts, opaque imports and invalid exports, plus a legitimate allowed contract consumer. Pure code reuse does not imply permission to share another clinic's data, session or cache entry.

Upstream Button/Card source and MIT notice are preserved with `packages/web/ui/upstream.json` and `LICENSE.shadcn`; imports are adapted to the package's single `cn` owner. `components.json` records shared aliases in app and UI; no untested CLI scaffolding command is claimed executed. Future component additions use the selected CLI/registry style and inspect their actual dependency/license/content changes.

Official sources reviewed read-only on 1 December: [Turborepo internal packages](https://turborepo.dev/docs/core-concepts/internal-packages), [pnpm catalogues](https://pnpm.io/catalogs), [shadcn monorepo support](https://ui.shadcn.com/docs/monorepo). These support packaging mechanics; the ownership and access rules above are Rikuj decisions.
