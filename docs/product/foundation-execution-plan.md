# Monorepo, database and platform execution plan

**Current sequencing override, 1 December 2026:** the [UI rebuild execution plan](ui-rebuild-execution-plan.md) governs current presentation work. Preserve the existing workspace/database and build the shared foundation plus connected local journeys using fake adapters before real backend integration. Earlier database-before-UI sequencing and starting-state snapshots below are historical platform-planning context. This chapter does not authorise a reset or supersede the current checklist.

Status: **execution plan prepared 1 December 2026; P2/P3 execution now in progress**. Owner: Codex for engineering and witnessed proof; Jayant for product direction, unavailable material policy and external-action authorisation. The original request created the plan only. Later standing authorisation started implementation; the active checklist and DEC-025 record actual progress. Application hosting/pilot remains deferred.

The [implementation checklist](implementation-checklist.md) remains the single task-status queue. This chapter expands active P2–P7 tasks with paths, order and proof; P8 is retained as a deferred reference only. Update the queue rather than creating a competing tracker. Earlier design checkpoints stay historical. No completion percentage or date estimate is inferred from 438 tables or image counts.

## 1. Starting point and completion boundaries

| Area | Present now | Required result |
| --- | --- | --- |
| Repository | Documentation and Python documentation scripts | Runnable pnpm/Turborepo workspace, actual packages, one lockfile, automated boundaries and CI |
| Database | [438-table / 28-schema physical specification](../architecture/database/platform/README.md); no SQL objects | Complete reviewed local schema graph, Drizzle parity, guards/RLS/grants, bootstrap and runtime-role tests, then separately authorised hosted apply |
| Backend | 355 domain operations / 107 queries / 25 adapters documented | Implement only enabled actions with actual session/scope/field checks, transactional invariants, typed responses and meaningful negative tests |
| UI | Warm concept images; 15-page manual-flow packet, 16 visual corrections | Corrected built pages backed by the same local records; manual-first working flow, visible exceptions and browser proof |
| Expansion | All 50 workstreams mapped; clinical/specialty/payment variants documented | Complete domain slices in dependency order, each with its own commands, UI and failure/reconciliation proof |
| Application hosting / pilot | Deferred, outside current execution scope | P8 retained for later; resume only on Jayant’s explicit instruction, never automatically after P7 |

**Database structure comes before business UI expansion.** P2 may prove the shell/library boundaries with one form and table, but must not invent a disconnected product. Construct and verify the entire current physical database plan in P3, not just the historical 75-table slice. Construction does not activate all features, seed clinical/payer rules or require every API to exist. Corrections discovered in SQL/Drizzle/RLS proof return to the canonical specification before being accepted as drift.

Three separate milestones must be reported: **local structure verified**, **hosted structure verified**, and **feature enabled and tested**. No milestone substitutes for another. Hosted database setup is not application hosting and can follow P3 local proof before P4/P5; this planning request authorises neither action.

## 2. Jayantgoyal reference review

Read-only inspection on 1 December covered its root `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `AGENTS.md`, `docs/architecture/repository-structure.md`, database package manifest and database verification-script inventory. No reference application, script, migration or credential was executed or copied.

| Observed reference pattern | Rikuj treatment |
| --- | --- |
| `apps/*/*` and `packages/*/*` workspace leaves | Retain selected grouped layout; manifests only at actual package leaves, no nested workspaces |
| Root scripts orchestrate Turbo and focused architecture/database checks | Reuse the organisation principle; write Rikuj-specific targets, guards and checks |
| Web UI/tooling/provider packages separated from clients | Retain explicit exports, no app-to-app imports, server-only database boundaries |
| Many focused local constraint, migration, access and workflow scripts | Use separate proof responsibilities, not one green build standing for database safety |
| Current reference uses Drizzle-led application history, with legacy Supabase history frozen | Now aligned by Jayant's explicit instruction: [DEC-025](../decisions/025-drizzle-migration-ownership.md) selects Drizzle generation/application with one ledger; native healthcare/security guards remain Rikuj-owned |
| Existing Auth app, cross-product roles and personal-product features | Do not scaffold them here. Initial Rikuj login stays in staff web; multi-client SSO, patient/mobile/company/partner clients remain gated by real consumers |
| Reference dependency overrides, engine versions and domain schemas | Not Rikuj pins or healthcare policy. Reverify Rikuj's own selected toolchain at installation |

The reference is a maintainability example, not evidence that its permissions, migrations or staff workflows satisfy this product.

## 3. Target ownership and code placement

All paths below are future paths. Existing `docs/` and `scripts/docs/` stay in place. Create packages when their listed consumer is being implemented; do not create every directory as an empty promise.

```text
rikuj/
  package.json                  # private root, orchestrating commands, packageManager/engines
  pnpm-workspace.yaml           # apps/*/*, packages/*/*
  pnpm-lock.yaml                # one reviewed lockfile
  turbo.json                    # task dependencies, inputs/outputs and cache policy
  apps/care/web/
    src/app/                    # thin route/layout/API entry files
    src/features/               # page-specific UI and interaction composition
    src/navigation/             # central page keys, route builders, headings, sidebar
    src/server/                 # request/session adapters and composition root
    public/                     # actual served brand assets
    .env.example                # names/placeholders only; ignored .env.local has values
  packages/
    contracts/care/              # approved DTOs, field/action/ref/API metadata; no ORM
    domains/<domain>/           # models, invariants, commands, queries and typed ports
    platform/access/            # current verified context and typed access evaluation
    platform/operations/        # durable intent/idempotency/UoW contracts
    platform/values/            # civil dates, instants, decimal/unit and formatting
    platform/files/             # when the file workflow consumes it
    integrations/database/
      src/schema/<schema>/      # explicit owned-schema Drizzle table mappings
      src/repositories/         # typed port implementations
      src/transactions/         # restricted role/context/UoW and lock mechanics
      src/server.ts             # explicit server-only export boundary
    integrations/auth/          # server session/provider verification adapter
    integrations/storage/       # when actual broker consumes byte operations
    web/ui/                     # selected shadcn primitives/tokens, table/sheet/shell
    tooling/typescript-config/  # actual shared configuration
    tooling/eslint-config/
  scripts/
    docs/                       # existing pure metadata/navigation validators
    quality/                    # dependency/secret/client-server/route boundary checks
    db/                         # explicit target, replay, parity, provision and verification
    dev/                        # consumed local setup/fixture lifecycle commands
  supabase/
    <CLI-created config>        # actual pinned CLI chooses supported file/format
    migrations/                 # sole application SQL history; no invented filenames
  tests/
    fixtures/                   # fictional inputs/expected results, no credentials
    integration/                # local DB/API/current-role tests
    e2e/                        # actual browser journeys; protected traces stay local
  .github/workflows/            # code/docs CI and disposable-local DB CI; no deploy hook
  docs/                         # existing canonical facts, architecture and active queue
```

Later create `apps/care/worker` only for an implemented outbox/file job. It is not another role-facing application. Do not create empty mobile/PMS/RCM/market apps or one package per database schema. Initial domain packages are organisation, patient, scheduling and clinical as consumed; subsequent domains join with their real commands. A full Drizzle schema mapping may precede the corresponding business service.

App composition injects database/auth implementations into domain ports. Domains never import Drizzle, Supabase SDK, Next request/cookies or UI. Adapters may import domain port **types**, not start circular service dependencies. Cross-domain effects share the owning transaction. UI uses public contracts and current allowed actions, never SQL columns as arbitrary write inputs. Navigation visibility is not access enforcement.

## 4. Phase-by-phase execution order

All tasks below are **not started** unless the main queue says otherwise. Owner is Codex; material external inputs remain with Jayant. Dependencies refer to actual passed proof, not documentation existence.

### P2 — runnable monorepo and shared boundaries

| Order / queue task | Concrete work and paths | Acceptance / proof |
| --- | --- | --- |
| 1 — P2.1 | Inspect current checkout/preserve changes; verify actual runtime, pnpm and selected pins. Create root manifests, workspace, strict peer/install-script settings and one lockfile | Record tool versions and peer report; deterministic frozen-lockfile install works; no force/broad override hiding incompatibility |
| 2 — P2.2 | Create `apps/care/web` and consumed contracts/UI/tooling/platform/domain/adapter leaves in dependency order | Workspace discovery/export checks; no app-to-app or client-to-privileged import; each package has a real consumer and meaningful check, not a no-op success task |
| 3 — P2.3 | Add type/lint/unit/boundary/docs/build tasks and CI; declare env-sensitive build inputs | Clean local checks; broken import/dependency fixture rejected; build performs no migration/provider call; no secrets/DB outputs in Turbo caches |
| 4 — P2.4 | Typed env readers, placeholder examples, local target identity contract, separated migration/runtime/verifier/broker ports | Missing/invalid config fails clearly; no automatic hosted fallback; browser bundle contains no DB/service credentials |
| 5 — P2.5–P2.6 | One consumed form/table, warm shared tokens/shell, shadcn controls and TanStack table, central page/path/sidebar metadata | Keyboard/state/component proof and production build; organisation/site remain sidebar context; unsupported destinations/actions do not masquerade as working features |

**P2 exit:** a runnable local repository and tested boundaries. P2 does not mean login, database or patient workflow works. Corrected image work can continue alongside it; it is not a prerequisite for package manifests or local database construction.

### P3 — complete local database structure, access and hosted handoff

Follow the existing [D00–D60/B01–B02 dependency order](../architecture/database/platform/build-order.md). Keep selected table/field/FK/index manifests authoritative; the first 75-table specification is historical input, not the migration target.

| Order / queue task | Work | Acceptance / proof |
| --- | --- | --- |
| 1 — P3.1 / D00 | Verify pinned CLI help/config and actual container/Postgres image tuple/digest. Initialise isolated local Supabase, not a linked remote target. Record extension/constraint support and connection mode | Identify disposable local target before any reset; migrations and role tests cannot silently use a hosted connection. Actual CLI/engine evidence, no fabricated compatibility claim |
| 2 — P3.1 / D10 | Create reviewed migrations through the pinned Drizzle generation/custom workflow. Build all 28 private owned schemas and 438 selected application tables/columns, finite record kinds/namespaces and six-column infrastructure | Manifest-to-catalogue table/column/type/nullability parity. Supabase-managed Auth/Storage/catalogues remain provider-managed; no healthcare tables moved into `public` |
| 3 — P3.2–P3.6 / D20–D30 | Add PK/unique/check/index graph and every concrete FK; build organisation/person/engagement, IAM, patient, scheduling and clinical structures plus all remaining physical domains | Exact referenced unique targets, code/version companions, typed roots/owners and cycles reviewed; no permanently disabled FK or fake actor to make seed order work |
| 4 — P3.3/P3.6 / D40 | Implement UUIDv7 validation, public numbering/retry semantics, actor audit stamps, immutable identity, current revisions and sealed/version/amount/unit/temporal guards | Reject forged actors/IDs, stale versions, wrong scope/kind and invalid amounts. Concurrent public-ID and aggregate tests; `updated_at` is not a version token |
| 5 — P3.7 / D50 | Restricted migration/runtime/job/bootstrap/verifier roles; grants, FORCE RLS, policy-fact visibility and invoker views; deliberate API-exposure/default-privilege configuration | Ordinary web requests never use owner/service-role credentials. No accidental anon/authenticated custom-schema access. Runtime-role read/write/count/join denial tests, not only owner SQL |
| 6 — P3.1/P3.6 / D60 | Empty replay, forward-upgrade rehearsal, maintained Drizzle mappings for all selected tables and SQL/ORM parity | Native checks/functions/policies/grants/indexes compared as well as columns; one Drizzle ledger and no schema `push`. Failed migration leaves a known history/schema state |
| 7 — P3.3/P3.8 / B01–B02 | Real local Auth test identities; attributable bootstrap then closure; reviewed option versions/duties/context and isolated fixtures | Initial actor cycles use the explicit bootstrap contract, never made-up hosted Auth UUIDs or null audit actors. Replay seed is bounded/retry-safe; optional policy/licensed datasets not invented |
| 8 — P3.2–P3.8 | Verify every declared table in catalogue and exercise each guard family/domain invariant using actual runtime roles | Table-by-table parity/coverage report: tested invariant, exempt with reason, or open. Schema presence alone cannot mark a financial/clinical workflow enabled |
| 9 — P3.9 | Once authorised for hosted setup, inspect the intended single project read-only: identity, region/version, extensions, connection paths, existing objects/history, API exposure and limits | Target record contains no secret values. Existing data/history or engine drift is reconciled before apply; never assume an empty project or create a second hosted environment |
| 10 — P3.10 | Separately authorised reviewed apply, from controlled workdir under the remote-migration skill, with local proof, exact migration set/checksums, recovery/export plan and current history | Immutable forward history, correct target and advisor/grant checks; no shared-project reset, unattended CI apply or unrelated pending migration |
| 11 — P3.11 | Read-only hosted catalogue/history/role verification; explicit separately authorised bounded fictional runtime smoke tests if needed | Compare actual hosted schema to local proof; record limitations if only structure is verified. No real clinic data, submission/payment or application deployment |

**P3 exits:** (a) local complete-structure proof, (b) optional separately authorised hosted-structure proof. P4 can continue against the locally verified DB if hosted credentials/project access are pending. A physical capability that fails SQL/invariant proof stays open and disabled; do not report all 438 complete merely because tables exist.

### P4 — real sessions, commands, files and public API

| Queue task | Delivery | Required proof |
| --- | --- | --- |
| P4.1/P4.5 | Patient search/detail/register and separate patient-targeted contact/address actions; typed joins and bounded pagination/filter/sort | Field/record/site checks before projection/count, conditional unknown data, stable ordering, no population dump/N+1, partial-save recovery and duplicate-intent tests |
| P4.2 | Request/availability/confirm/reschedule/cancel; attendance plus separate queue entry/call/redirect | Individual-clinician calendar guard, locked old/new reservations and history atomicity; four new/returning × booked/walk-in paths; attendance saved/routing failed retry |
| P4.3/P4.8 | Actual clinical start, saved note versions, exact-version signing and addendum with server-resolved participants | Actual author differs from booked doctor where appropriate; stale/conflicting save/sign denied; original signature preserved; no automatic release/departure/billing-ready |
| P4.4 | Scoped file lifecycle, actual private storage broker/scanner and local worker when consumed | Wrong subject/type, interruption, quarantine, failed scan, exact-version preview, signed URL and retry tests; unavailable scanner fails closed. File failure does not block manual note capture universally |
| P4.6 | Safe errors/correlation/audit, durable intent/outbox/reconciliation for consumed effects | Logs contain no clinical body/token/secret; uncertain result returns original intended result after reconciliation, no duplicate effect |
| P4.7 | Server-only password/recovery/TOTP protocol, live session-verifier port and current context transports | Login/reset/MFA/callback/cookie/refresh/revoke/current grant tests; `getClaims`/`getUser` alone is not the selected immediate-revocation proof. No unsupported recovery codes or cross-app SSO promise |

Use [manual-flow contracts](../architecture/execution/manual-flow-contract.md) and registry operation keys, not new generic CRUD. Frontend and future mobile consume the same public domain API; web transport/session adapters remain explicit. No native client is scaffolded. Unknown operation outcomes are not confidently shown as failed, signed or paid.

### P5 — first complete local staff workflow

1. P5.1: real sign-in/current context and permission-aware nested sidebar, using central route/heading metadata.
2. P5.2: patient search/new/detail, optional contact/address recovery, unknown particulars and separately permitted summaries.
3. P5.3: request/booking/change, actual booked or walk-in arrival, routing and attendance detail.
4. P5.4: clinician Waiting/Started work and actual consultation on the same patient/attendance.
5. P5.6: manual draft/save/review/sign/exact signed detail/addendum, with one utility rail; optional AI/audio remains disabled until G09 is separately resolved.
6. P5.5: execute the 22 planned FLOW cases and multi-site/independent-business denials through real browser + local API + DB assertions. Use one coherent fictional fixture, not different boards' IDs or records.

Each page first uses its [corrected visual/state packet](../applications/first-flow-ui-specification.md#saved-image-and-page-state-review-1-december-2026). Do not translate known erroneous pixels into working controls. Keep warm colours and library primitives; no duplicate headings, generic Completed visit, editable signer or Sign and release. Test keyboard, zoom, long names, loading/no-match/restricted/failed/stale/expired-session and dirty context-switch states. UI data must come from the real local adapters, not disconnected mock screens.

**P5 exit:** one usable local staff flow with traceable records and negative proof. This does not finish the whole hospital platform or activate billing/AI.

### P6 — whole-platform feature expansion

Database construction is already covered by P3; each wave implements and proves domain logic/UI over its verified owners. If actual implementation finds a necessary field/constraint change, first update the canonical specification, then add an immutable forward migration and replay tests.

| Queue tasks / wave | Scope | Minimum cross-record proof |
| --- | --- | --- |
| P6.1 | Extended assessment/findings, plans/items/revisions, actual work, prescription/request and result review; dental and another specialty transfer | Completed work remains on original version; future changed intent is explicit; received/amended report is reviewed separately; basic note/sign already delivered in P4/P5 |
| P6.2–P6.3 | Laboratory/specimens/material lineage/report versions; imaging/procedure/device and independent testing handoff | Request vs collection vs processing; released vs received/reviewed; unknown unit/source context preserved |
| P6.4 | Pharmacy/partial supply/returns, stock/lot/expiry/unit and procurement dependencies | Ordered vs supplied vs administered; actual accepted quantity/custody; no duplicate stock or false supplier payment |
| P6.5–P6.6 | Admission/ward/bed/nursing/medicines/movement/discharge/readiness; applicable ICU/OT/day-care branches | Allocation vs occupancy, actual movement/receipt, care responsibility, discharge decision/summary/departure/bed readiness distinct; pending results continue |
| P6.7–P6.8 | Rates/charges/bills/responsibility, self-pay/insurer/TPA/scheme/employer/reimbursement; collections/allocations/refunds/ledger/bank/period review | Effective source financial authority, assessed != paid, no duplicate receipt from bank matching, balances/control totals, partial/refund/reversal history, retired reference designs not imported |
| P6.9–P6.10 | Referrals/home services/transport/accepted onward work; workforce/credentials/assignment and support operations | Independent-business scope/recipient/version, accepted responsibility, resource/custody/work completion separate from payment |
| P6.11 | Dashboard/KPI/reports/insights/admin | Actual metric definition, denominator/window/timezone/freshness; permitted drill-down/export; absent data != zero |
| P6.12 | Additional patient/helper/partner/company/public clients; multi-client SSO; mobile/offline and AI only when selected | Reuse domain API, independent client/session/representation, exact source/recipient and manual fallback; no automatic sharing from same phone or login |

This is the full expansion map, not a requirement to enable every specialty before a limited pilot. Define a bounded pilot feature set after usable local work exists; target remains open. No current state/central Junction/QA/work-round or US claims workflow is reinstated from retired research or reference repositories.

### P7 — local reliability and release readiness

Complete applicable P7.1–P7.6 checks incrementally and again against the selected release: current access/revocation, schema replay and forward changes, partial/duplicate/concurrent operations, date/precision/zone round trips, scoped query plans/load, usable keyboard/zoom, production build and local backup/export/restore/downtime recovery. Review actual code and adversarial direct HTTP/SQL requests, not only internal helper tests. Document unavailable hosted restore capabilities separately from successful local restore. No access shortcut or weaker assertion closes a failed gate.

### P8 — application hosting and pilot: deferred

**Deferred by Jayant on 1 December 2026. Outside the current execution scope, unscheduled and not a gate for completing P2–P7. Do not start deployment preparation, provision hosting or automatically proceed after P7. Resume only on an explicit later instruction.**

Retained future scope, when resumed after local readiness: region/vendor/security/retention/capacity review, actual hosting/secrets/origins/callbacks, reviewed database release process, monitoring/support/incident/restore procedures, onboarding/training and limited pilot. Staff feedback begins once there is a usable product; no interview gate blocks the current engineering foundation. No deployment infrastructure is created during this plan.

## 5. Database-specific contracts that cannot be skipped

- **Six common columns:** every application-owned entity/association has immutable server UUIDv7 `id` and `public_id`, database-derived `created_at/by` and `updated_at/by`. Supabase-managed tables are excluded. Human/service writer attribution and unknown source clinician remain different facts.
- **Readable IDs:** implement existing issuer/kind/minimum-eight-digit growing sequence, immutable issuer code and replay/concurrency behaviour. No UUID in public paths and no global patient merge from matching public/local references. Numbering namespaces and audit actors bootstrap through their real cycle contract.
- **Multiple schemas:** all 28 selected healthcare/platform owners are explicit and private. Schema ownership is not tenant isolation. No automatic `public` fallback or bulk schema exposure to make SDK calls succeed.
- **One history:** maintained Drizzle schema → reviewed Kit-generated/custom SQL under `drizzle/` → one Drizzle migrator ledger. Frozen prior local Supabase SQL is provenance only; no competing apply, schema `push`, copied reference history or edits to applied migrations. See DEC-025.
- **Runtime privileges:** migration owner, limited web/job roles, bounded bootstrap and minimal verifier/broker powers differ. Trusted server establishes transaction-local actor/context; browser cannot choose or forge them. Test reset on commit/rollback and reused pooled connections; do not leave session-level actor settings.
- **Access:** enforce complete grant paths and required sites, field/action restrictions and typed references; no blending role from one business with another site's membership. RLS, grants, views and server commands must agree. An organisation/admin label is not clinical signing authority.
- **Units/time/precision:** civil date strings do not become midnight UTC, event/entry/audit clocks remain distinct; timestamps preserve chosen precision, clinical values carry units, exact money/currency never uses binary float. Test DB-driver-wire-display round trips.
- **Constraints and workload:** inspect declared integrity and access indexes for redundancy and actual plans, not blanket create/drop. Measure total schema/index size, full replay time, role/filter query latency and connection use. Current design caps are web 5 / worker 2 connections per process; total processes/verifier must fit measured actual project limits before activation.
- **Reference data:** publish reviewed versioned options/labels/chip tokens and finite server transitions. No licensed code list, payer rule, medical threshold, tax or legal retention seeded from an image/example. Unknown material values keep the affected feature disabled rather than inventing data.
- **One hosted dev/production project:** preserve the user's choice. Verify actual tier/limits and existing data when access is authorised; local disposable replay never authorises a remote reset. Full schema footprint must be measured before promising Free-tier suitability; capacity evidence can require a scope/plan decision.

## 6. Commands and CI to build

These `pnpm` names are a planned operator interface, **not existing commands**. Discover underlying pinned CLI commands during implementation. Existing Python docs scripts remain runnable now.

| Planned root command | Responsibility | Environment / cache |
| --- | --- | --- |
| `pnpm dev`, `build`, `lint`, `typecheck`, `test:unit` | Consumed workspace tasks through Turbo | Build/unit only pure declared inputs; dev persistent/uncached |
| `pnpm docs:check`, `contracts:check`, `boundaries:check` | Existing docs validators, DTO/physical parity, server/client/package/route boundaries | No DB or external mutation |
| `pnpm db:check-local-target` | Verify explicit disposable local identity/role before mutation | Uncached, refuse remote or absent target |
| `pnpm db:replay-local` | Canonical empty local replay, no business data until full protection exists | Explicit local target only; never a build side effect |
| `pnpm db:parity-local`, `test:db` | SQL/Drizzle/catalogue parity, current-role constraints/RLS/guards, transaction/concurrency | Uncached; no production secret, owner-only pass or placeholder success |
| `pnpm db:seed-local` | Attributable reviewed options/bootstrap and fictional fixture scopes | Explicit local, no broad global cleanup |
| `pnpm test:api`, `test:e2e` | Real local API and browser flows; meaningful negative tests | Uncached; confidential fictional traces local or carefully scoped |
| `pnpm db:check-remote-history`, `db:apply-reviewed-remote` | Later explicitly authorised read/apply under controlled operation | Never default CI or install/build; target/history/recovery gates |

CI should run code/docs/contracts/boundaries/unit/build on changes, disposable-local DB replay/parity/security tests for SQL/mapping/guard changes, and applicable first-flow browser tests. Pin CI/runtime/container versions and checksum relevant fixtures. No deployment or hosted migration credentials in ordinary CI. Full replay and scope tests remain required for release; splitting jobs for speed cannot skip affected cross-domain constraints. Store only redacted test output and synthetic traces; do not upload environment files, local DB dumps, auth secrets or raw clinical payloads.

## 7. Verification matrix and evidence format

| Proof ID | Mandatory assertion | Evidence / phase |
| --- | --- | --- |
| EP01 | Fresh workspace install and boundary/build checks | Exact versions, commands and exit results; P2 |
| EP02 | Every selected table/column/key/index/FK and six common columns represented | Live local catalogue vs specification vs Drizzle; 438-table coverage, differences explicit; P3 |
| EP03 | SQL guards/bootstrap/audit/public numbering work under concurrency | Native DB negative and multi-connection tests, bounded initial actor closure; P3 |
| EP04 | Wrong business/site/field/action, forged actor and direct SQL/API paths denied | Actual limited roles/current contexts and direct HTTP cases; P3/P4 |
| EP05 | Server session/revoke/MFA/context survives expiry/refresh safely | Provider/local session adapter and pooled-context leakage tests; P4 |
| EP06 | Local registration before any appointment; unknown DOB/phone and similar names | Allowed search/detail plus wrong-scope denial, contacts follow-on retry; P4/P5 |
| EP07 | Booking race/reschedule/cancel and partial check-in | Current material+history+reservation assertions, one intended attendance/routing effect; P4/P5 |
| EP08 | Exact manual note signature/addendum without AI or billing side effects | Actual version/digest/author assertions, conflict/retry/direct API tests; P4/P5 |
| EP09 | File quarantine/failed scan/wrong scope/download and worker retry | Broker/scanner/restricted storage evidence; P4 |
| EP10 | Hosted history/schema matches approved local proof | Read-only actual target/history and separately authorised smoke evidence; P3.9–P3.11 |
| EP11 | Applicable FLOW cases and accessible states work in browser | 22 planned cases become witnessed pass/fail/deferred with reason; P5/P7 |
| EP12 | Wider domain financial/custody/version and reporting invariants | PV01–PV18 and per-wave end-to-end proof, not merely table existence; P6/P7 |
| EP13 | Restore/upgrade/build/performance against release scope | Timed results, recovery limits and unresolved risks; P7 |

For each active queue task record: owner, dependency proof IDs, affected paths, commit or working-tree snapshot, exact tool/engine/role identity without secrets, command or witnessed browser action, expected and actual result, pass/fail/deferred reason, retained evidence location, limitations and next task. Use a bounded proof note beside the queue item, not a second status ledger or an unbounded chat history. Only actual passes close checkboxes; static checks never count as live DB/browser proof.

## 8. External inputs and stop conditions

**No secret or project access is needed to prepare this plan.** At actual hosted setup, retrieve the selected project through an approved local/connected mechanism: project identity/region, existing history/data status, authorised connection roles and Auth redirect settings. Do not ask to paste passwords into chat. If no project exists, creation is a separate explicit action; local work can continue meanwhile. Current actual project identity remains unverified.

Routine reversible local implementation choices proceed within the future authorised stage. Stop dependent operations for conflicting target/history, real data at risk, unsupported engine/plan capacity, secret exposure, unresolved material clinical/financial authority, or a failed invariant requiring canonical redesign. Continue independent authorised work. A failing provider/CLI approach gets bounded diagnosis and a different approach, not an unattended retry loop. Never weaken constraints, use an owner role or silently omit tests to make a gate green.

## 9. Immediate execution entry point

The active next action is **U0** in the [UI rebuild plan](ui-rebuild-execution-plan.md): inventory exact replacement paths, preserve recoverability and establish a reproducible baseline. Follow the [single checklist](implementation-checklist.md#foundation-repair-before-more-pages). Resume the backend packages below only at the relevant U7 slice gate; historical P2/P3 starting instructions are not current commands.

## Sources and recheck triggers

Official documentation consulted read-only on 1 December 2026; these support mechanics, not Rikuj's business design. Existing pinned versions are revalidated at installation, not upgraded by writing this plan.

- [Turborepo repository structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository): workspace/package dependency organisation.
- [Drizzle migration approaches](https://orm.drizzle.team/docs/migrations): external migration ownership is supported; Rikuj deliberately keeps its selected SQL owner.
- [Supabase changelog](https://supabase.com/changelog.md): CLI configuration changes make version-specific help/config verification necessary. Recent Swift/branch changes do not select native clients or hosted branches for this plan.
- [Supabase database connections](https://supabase.com/docs/guides/database/connecting-to-postgres): migration/native-session connections differ from pooled application traffic; verify actual network mode, not a guessed port.
- [Supabase local development](https://supabase.com/docs/guides/local-development): actual local services are distinct from the hosted project.
- [Supabase securing the Data API](https://supabase.com/docs/guides/api/securing-your-api) and [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security): API exposure/grants and row policies are distinct layers; private domain SQL still needs its actual limited-role enforcement proof.

Recheck on package/CLI/engine change, physical/API/access contract change, new client/provider, actual target/tier change or first real data. No current legal/clinical or hosting compliance certification is implied.

Current execution supersession: [DEC-025](../decisions/025-drizzle-migration-ownership.md) replaces the original SQL-history selection. The runtime has a complete locally replayed structural baseline; guard/access/bootstrap activation remains pending, so planning checkboxes do not imply hosted readiness.

Hosted structural execution update, 1 December: the later explicit hosted-apply request authorised the verified Drizzle baseline with writes disabled, ahead of common/bootstrap/positive-access completion. [Hosted proof](../architecture/database/platform/hosted-structure-verification.json) records full catalogue parity and zero pending migrations. This changes the earlier apply sequencing only; guard/access gates for real writes and deferred application hosting remain intact.
