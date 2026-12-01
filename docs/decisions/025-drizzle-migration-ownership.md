# DEC-025 — Drizzle owns application migrations

Status: selected and locally implemented **1 December 2026**, following Jayant's instruction to align migration ownership with the personal reference and continue. This supersedes DEC-022's Supabase application-history choice; it does not copy the reference's schemas, credentials, business rules or prohibition on database guards. Owner: Codex for implementation/proof; Jayant retains business policy. Hosting stays deferred.

## Selected approach

Maintain tables, columns, keys, indexes, checks and concrete FKs in the shared database package. Drizzle Kit snapshots/diffs generate normal SQL. Custom SQL for native constraint deferral, FORCE RLS/grants, guard functions/triggers and data changes uses the **same** Drizzle journal. `drizzle.__drizzle_migrations` is the sole active application ledger. It is framework-managed metadata, outside the six-column application-entity convention.

Supabase supplies infrastructure and local Auth/storage/database services; its application migration/seed automation is disabled. No `drizzle-kit push`, separate Supabase application apply or schema mutation in install/build/ordinary CI. Applied migrations are immutable; correction requires a forward migration. Native guard and positive authorisation work remains pending despite the complete structural baseline.

## Safe local cutover

The first 21 Supabase SQL files were applied **only locally**, never hosted. Their bytes/names/checksums remain frozen under `drizzle/legacy/`, with `history.json` as provenance, not another replay queue. The existing Supabase database history is retained unchanged. One empty unapplied placeholder was removed.

Kit generated the initial schema snapshot. Before any Drizzle application, its baseline SQL was reviewed to preserve the exact native DDL already verified locally, including security and deferrable FKs that Kit does not fully represent. Original local adoption required exact legacy versions and the verified catalogue fingerprint before recording the baseline hash; no existing tables/data were rebuilt. The next custom migration grants the migration operator explicit SET access to test roles with INHERIT FALSE; it gives application roles no owner powers.

Fresh local databases use the actual Drizzle migrator to replay the baseline and forward migration. Existing targets require exact ledger hash/time prefixes; a latest timestamp alone is insufficient. An advisory transaction lock serialises the runner. The pinned postgres.js adapter maps the stock migrator's inner transaction to a public savepoint within that lock; it does not cast a Drizzle transaction into a database or call a non-existent driver begin method.

## Commands

| Command | Effect |
| --- | --- |
| `pnpm db:structure:check` | Approved-spec to maintained-mapping parity; no migration SQL written |
| `pnpm db:generate --check` | Offline maintained Drizzle schema/checkpoint drift check |
| `pnpm db:generate change_name` | Generate SQL/snapshot/journal for review; no DB connection |
| `pnpm db:generate --custom change_name` | Create a reviewed custom-SQL slot in the same journal, only after schema drift is resolved |
| `pnpm db:migrations:check` | Guarded local ledger/file/hash/order check |
| `pnpm db:migrations:apply-local` | Locked Drizzle apply against the explicit local target |
| `pnpm db:migrations:adopt-local-baseline` | One-time original-local cutover, exact legacy/catalogue checks; not a generic stamp/bypass |
| `pnpm db:migrations:check-hosted` | Explicit read-only hosted catalogue/history inspection; requires private credentials path, CA path and project reference |
| `pnpm db:migrations:apply-hosted` | Explicit hosted replay from an isolated checksum-verified copy; no reset, adoption or application-write enablement |
| `pnpm db:verify-structure-local` | Complete catalogue/Drizzle mapping parity, fresh Drizzle replay and native rejection/default-deny probes |

The later explicit instruction on 1 December authorises applying the structural baseline to hosted Rikuj before the remaining guards, while keeping application writes disabled. The operator-only hosted commands use the same Drizzle history, target checks, immutable prefix and transaction lock. They never adopt/stamp a fresh hosted database as if the old local Supabase history existed there. Guards/access/bootstrap tests remain gates for enabling business writes, not permission to bypass them.

## Evidence and limits

[Local verification](../architecture/database/platform/local-structure-verification.json) records 438 tables / 28 schemas / 12,189 columns / 4,601 indexes / 4,934 FKs / 7,170 native checks and 438 PKs. Fresh replay matches the original structural fingerprint. Real assumed-role denial tests, four invalid-value checks, actor FK rejection and rollback-only default-deny RLS passed. No test record or temporary test grant is committed.

The 3,705 remaining semantic-guard declarations include repeated common patterns (734 distinct rule texts), not 3,705 independent finished features. Common audit/ID allocation, real actor bootstrap, positive business/clinical/financial policies, meaningful concurrency/workload proof and hosted verification remain open. Runtime roles remain NOLOGIN and application writes disabled.

Primary mechanics: [Drizzle migration approaches](https://orm.drizzle.team/docs/migrations), [custom migrations](https://orm.drizzle.team/docs/kit-custom-migrations). Versions remain pinned; native security additions receive explicit review instead of being inferred from a snapshot.

## Hosted operator controls

Hosted commands require `--credentials-file /private/path/setup.txt --ca-file /private/path/supabase-ca.crt --project-ref <selected-ref>`. The private file must have owner-only permissions and matching project name/reference/API URL/standing authorisation. The direct database host, user, database and port are checked independently; query overrides and alternative endpoints are rejected. TLS verifies the CA and hostname. Certificate trust follows [Supabase SSL guidance](https://supabase.com/docs/guides/platform/ssl-enforcement). Credentials are not copied into the isolated workdir or exposed through shell arguments.

The temporary apply directory contains only the active SQL files and journal, hash-checked against reviewed files. It is deleted afterward. A fresh baseline refuses existing application schemas or roles. All pending statements and ledger writes remain transactional; the complete structural fingerprint must match the witnessed local replay before commit. The post-apply receipt compares provider-object metadata and Auth-user/storage-object aggregate counts, disabled role flags, grants, RLS and exact ledger state. It does not certify positive business access or platform completeness. No install/build/CI task invokes hosted apply.

On SQLSTATE `53200`, stop and inspect rollback/history before retrying. The first hosted attempt rolled back completely. Hosted defaults were 60 connections and `max_locks_per_transaction=64`; the unchanged full baseline exceeded the available shared-lock capacity. The selected project was verified through the CLI account, and only the lock setting was increased to 256 using merge semantics with a database restart. No paid plan change, history rewrite or partial nontransactional replay was used. The live setting was verified afterward. See [configuration receipt](../architecture/database/platform/hosted-config-operation.json) and [Supabase configuration guidance](https://supabase.com/docs/guides/database/custom-postgres-config).

Common-layer execution update, 1 December: native custom guards remain in the same immutable Drizzle journal; no applied SQL was rewritten. Subsequent corrections are forward migrations. Hosted application now validates current local structural and common-behaviour proofs against every migration hash and compares both table structure and native function/trigger/sequence definitions inside the applying transaction. Installed sequence values are excluded from schema fingerprints. Six ledger entries now pass; bootstrap and positive business access remain separately gated.
