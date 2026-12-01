# Reference and stack comparison

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="jayantgoyal-architecture-reference-and-library-decisions"></a>

## Jayantgoyal architecture reference and library decisions

**30 November 2026 — read-only local architecture review and proposed Rikuj decisions.** Jayant requested detailed inspection of his personal `jayantgoyal` repository, explicit RBAC/ABAC planning and library/monorepo comparison. The reference checkout is `/Users/jgoyal1510/Desktop/Jayant Goyal/Personal/GitHub/jayantgoyal`, local HEAD `274d72be` with15pre-existing working-tree status entries at inspection. Findings describe selected current working-tree source, not a clean-release/deployed-state/security certification. No reference file was changed; no dependency installation, test/build/dev server, CLI database command, hosted project query, credentials, environment file or live application was used.

**Read:** [observed structure](#observed-reference-repository-structure) → [runtime/source trace](#observed-reference-runtime-and-access-trace) → [reuse/adapt decisions](#what-to-reuse-adapt-and-leave-behind) → [library choices](#proposed-library-and-tooling-shortlist) → [candidate code placement](#proposed-code-placement-without-scaffolding). The [explicit hybrid access design](../platform/access/hybrid-access-model.md#explicit-rbac-abac-and-relationship-design) owns RBAC/ABAC semantics; this section owns repository/library comparison. Earlier research, clinical dictionary and tracker's append-only history remain intact.

<a id="observed-reference-repository-structure"></a>

### Observed reference repository structure

Observed product ownership is `apps/<product>/<platform>`, with `web` clients and an actual product contract workspace. Workspace globs are `apps/*/*` and `packages/*/*`; product/group directories are organisational containers, not themselves workspace packages. The four primary products are Portfolio, Studio, Admin and Auth. Two `apps/other` healthcare demos also exist; they are demos, not adopted Indian workflow/database foundations or an instruction to restore US RCM.

```text
jayantgoyal/
  apps/
    portfolio/
      web/                 public/editorial web client
      contracts/           Portfolio/Admin shared product contracts
    studio/web/            tools, personal workspaces and games
    admin/web/             administrative client with separate capabilities
    auth/web/              sign-in and account-security client
    other/{dental,us-rcm}/  separate grouped demo clients
  packages/
    foundation/identity/   framework-neutral person/product/host identity registry
    integrations/
      database/            server-only Drizzle/Postgres adapter and maintained schema
      github/              reusable provider integration
    web/
      ui/                  owned components and shared application shell
      auth/                Supabase SSR/session and verified database bridge
      brand/ urls/ seo/    explicit web identity/origin/metadata contracts
      tailwind-config/     web styling foundation
      demo/                demo-specific reusable web support
    tooling/
      eslint-config/ typescript-config/
  docs/                    current-state reference/product/engineering documentation
  scripts/                 architecture/security/source/docs/migration checks
  drizzle/                 new migration history/authoring workflow
  supabase/                platform configuration, snapshots and retained legacy history
```

**Observed dependency direction:** clients depend on shared packages and deliberately shared product contracts; clients do not import other clients' source. Framework-neutral foundation code is kept independent of web/provider/product dependencies. Provider adapters do not import web/client code. `scripts/check-architecture-boundaries.mjs` enforces directional imports and Portfolio's deliberate separation from the application shell. We inspected that checker and representative tests; we did not run it or claim the reference passes all current checks.

The root uses pnpm workspaces and Turborepo task dependency/cache configuration. Current manifests declare Next.js16.4.x/React19, TypeScript5.9 and Tailwind4 families; the exact installed/resolved versions and compatibility must be checked from the owning lockfile/toolchain at implementation. Root overrides/patches are specific to that repository's dependency state; they are not a Rikuj version policy. No lockfile/package manifest is added here.

<a id="observed-reference-runtime-and-access-trace"></a>

### Observed reference runtime and access trace

Paths below are relative to the inspected `jayantgoyal` checkout. They are source evidence pointers, not proposed Rikuj files or executable instructions.

| Concern | Inspected source evidence | What the source actually shows |
| --- | --- | --- |
| Product versus shared ownership | `AGENTS.md`, `docs/architecture/{repository-structure,ownership-boundaries,domains-and-contracts}.md`; root workspace/Turbo manifests | Product-specific rules remain local; packages have named responsibilities; only actual clients are created. Reference docs can be less complete than maintained manifests/code |
| Shared UI | `packages/web/ui/package.json`, `src/components/{select,application-shell,application-quick-tools,date-field}.tsx` | Local owned Radix-based UI primitives with Tailwind/CVA utilities; nested navigation, shell layout and app-supplied quick-tool contents. Studio's `components.json` is shadcn-related configuration, not proof every component is unmodified generated code |
| Product navigation | Studio `src/lib/config/{studio-surfaces,studio-inventory}.ts`, sidebar; Admin `src/lib/config/nav-config.ts` | Central surface metadata supplies labels/routes and presentation. Admin's inspected sidebar also uses coarse display roles. These UI registries are not complete backend permission enforcement |
| Marketing versus permission vocabulary | Studio `studio-inventory.ts`; Admin `src/lib/access.ts`; shared `authorization.ts` | Studio's `StudioProduct.capability` contains descriptive strings such as “Personal finance”; real IAM keys are separately shaped like `studio.finance.read`/`admin.users.read`. Do not wire catalogue copy as an authority predicate |
| Shared sign-in | `docs/shared-systems/authentication/README.md`, `packages/web/auth/src/{request-auth,database}.ts` | Auth client owns entry/security flows; shared adapter verifies exact token/user context. Identity proof may be reused within a request; membership/capability checks are separate. Cookie/session topology is reference-specific |
| RBAC core | Database `schema/iam/{roles,capabilities,role_capabilities,current-access}.ts`; web `authorization.ts` | Database-backed role/capability mappings, product/workforce membership and effective expiry/state checks. `listMyCapabilities` shapes UI but does not replace command checks |
| Attribute/relationship checks | `schema/studio/finance_transactions.ts`, `schema/studio/game_sessions.ts`, `current-access.ts` | Finance owner predicates supplement capability; game creator/state/participant relationships constrain reads. These are concrete condition/relationship checks, not a full general-purpose hospital ABAC implementation |
| Verified request and transaction | web-auth `database.ts`; database `rls.ts`, `authorization.ts` | Verified identity enters a restricted server database transaction, with transaction-local role/claims and connection-role checks. Protected writes can recheck current capability inside that transaction. No cookie-presence or arbitrary body actor is sufficient |
| Domain command ownership | Studio `src/app/api/finance/route.ts`, `src/lib/workspaces/database.ts` and selected finance integrity/read references | Route verifies identity/origin/input; product-owned read/write modules validate owner/resources/concurrency and use database adapter. This is a server application design, not browser Drizzle or automatic authorisation from ORM types |
| Database boundaries | `packages/integrations/database/src/schema/*`; data guide and `schema-ownership.md` | Actual private/intentional-exposure namespaces, maintained Drizzle definitions/policies plus reviewed SQL migration ownership. Reference guide describes retained legacy migration/reset limits; do not import that history into a clean project |
| UUID reference | database `schema/expressions.ts` | Custom SQL expression supplies UUIDv7-style defaults using built-ins. We observed the expression, not certified collision/order/security characteristics or selected it for Rikuj. Internal UUID and chosen public reference remain separate decisions |
| Calendar handling | UI `lib/calendar-value.ts`, `date-field.tsx` | Local calendar-date parsing avoids round-tripping a date-only value through UTC; editable native input plus calendar is intentional. This is not a complete clinical event/timezone/uncertain-date library |
| Verification architecture | root scripts; surface/auth test files; architecture checker | Vitest, type/lint/source/dead-code/docs/security-boundary checks exist. Source tests are evidence of intended cases, not tests executed in this review; remote/local DB scripts were not run |

**Illustrative source flow:** Studio finance API → same-origin/input/auth checks → product finance/read-write integrity → verified web-auth database bridge → restricted Drizzle transaction/current capability and owner/constraint checks → safe response projection/private caching. This is a traced source path, not a witnessed request. Backend-only grants intentionally rely on product command validation as well as table policy; an adapter alone cannot prove all business invariants. Some caller-filtered IAM views explicitly use owner-mediated access (`securityInvoker:false`) with identity filtering; they require their own reviewed trust boundary, not blind reuse as an all-table template.

**No overstatement of ABAC:** the inspected reference is accurately described as **RBAC/capabilities plus live membership, resource-ownership, state and selected relationship checks**. We did not find a general hospital field-policy engine, representative/disclosure/approval evidence model or a direct CASL/OpenFGA implementation in the inspected source/manifests. Nor did the inspected workspace manifests establish direct TanStack Table/Query or React Hook Form/Zod usage; a root dependency override is not proof of product usage. Recharts is declared in Portfolio, Zustand in Studio; this does not make either universal across all apps.

<a id="what-to-reuse-adapt-and-leave-behind"></a>

### What to reuse adapt and leave behind

| Reference pattern | Rikuj proposed treatment | Reason / boundary |
| --- | --- | --- |
| Product-first monorepo; explicit dependency direction | Adopt as proposed structural baseline | Keeps business ownership and framework/provider concerns distinct; monorepo does not require many deployed applications |
| Owned shadcn/Radix component package, tokens, shell and quick tools | Adapt the pattern after our task/page map; prefer existing primitives over new bespoke controls | Shell can accept product navigation/context/tools while patient/clinical/financial facts remain domain-owned. No visual UI mockup, clone or rendering claim in this review |
| Central page/navigation source | Adapt to our existing190page keys plus title/breadcrumb/scope/action metadata | Add business/site/field-aware access projections, not one public/account boolean or sidebar role check. Backend remains authoritative |
| Framework-neutral identity package | Reuse ownership principle, not its public-person/product content | Its “identity” is primarily technical/public identity, not a complete hospital patient/person model or healthcare IAM |
| Database-backed roles and dot capabilities | Adapt with our scoped assignments, ABAC/relationship/version/approval rules | Stable keys identify actions; DB role bindings, effective scopes/policy versions provide current authority; no `is_admin` shortcut |
| Owner-only personal data predicates | Replace with business/site/service/subject/purpose relationships appropriate to care | Several competent staff can work the same patient; `created_by` is audit attribution, not universal owner/access rule |
| Restricted Drizzle transaction/identity bridge | Evaluate for equivalent verified context, live checks and pool isolation | Good boundary pattern; actual driver/pool roles, RLS/view/grants and atomic conditions need an independently tested design |
| Shared Auth client/session across sibling products | Compare shared auth package first; separate interactive Auth app only if justified | Patient/staff/partner/company trust boundaries differ; do not copy shared cookie domain/origins or expose reference credentials/project |
| Private/custom database schemas | Adopt domain-ownership intent; choose our own namespaces later | `foundation`/`iam_private` are empty legacy namespaces in the reference guide; their names/count are not a necessary healthcare blueprint |
| Single migration-authoring/apply history | Adopt one reviewed new-project pipeline, not old migrations/snapshots | User wants a fresh database; reference legacy-reset constraints and zero-function/trigger policy are not automatically our rules |
| UUIDv7 default | Evaluate UUIDv7 separately from public-ID scope/format | Prefer vetted generation appropriate to selected PostgreSQL/runtime version; do not copy a custom expression without verification |
| Current-state docs and executable architecture checks | Learn from central ownership, reading paths and consistency checks | Rikuj is still research-first; retain existing source/history/append-only tracker. Do not replace its AGENTS instructions or reorganise/delete research because reference docs omit history |
| Demos, games, personal finance, Portfolio CMS and provider features | Do not copy domain rules/data/schema | They are different products. Indian care/business research remains our foundation |
| Vercel deployment and public analytics | Reference facts only, not adoption decisions | Hosting is end phase; patient/staff pages and public website have different privacy/indexing/telemetry requirements |

A reference `components.json` plus shared exports is useful evidence, but current [shadcn monorepo guidance](https://ui.shadcn.com/docs/monorepo) expects aligned workspace configuration/aliases. Configure new app/UI workspace targets deliberately at implementation rather than copying an older path/style setup and assuming CLI placement is correct. No reference configuration is “fixed” by this review.

<a id="proposed-library-and-tooling-shortlist"></a>

### Proposed library and tooling shortlist

**Status legend:** **baseline proposal** = recommended family/pattern for future implementation, not installed or user-finalised versions; **candidate** = prove against our workflows first; **defer** = need a concrete requirement. Pin compatible versions and reviewed lockfile at setup after rechecking security/support/runtime constraints. A component/ORM/schema-validation library does not supply clinical authority, financial correctness or GDPR/DPDP/other compliance.

| Layer / candidate | Evidence from reference | Rikuj recommendation and acceptance condition |
| --- | --- | --- |
| pnpm workspaces + Turborepo | Root workspace patterns, dependency/task graph and scripts | **Baseline proposal.** One repo, actual product/platform clients, explicit package exports and cache inputs; no empty apps, cache secrets or speculative package explosion. [Turbo structure guidance](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository) permits grouped workspace paths with no nested parent package |
| Next.js App Router + React + strict TypeScript | Four main clients and demos; Next16/React19/TS5.9 family | **Baseline proposal for web.** Thin routes, server-owned data/commands, client interactions only as needed. Not a native-mobile framework. [Next auth guidance](https://nextjs.org/docs/app/guides/authentication) recommends DAL/DTO checks close to data rather than proxy-only protection |
| Tailwind CSS + shadcn/ui with Radix primitives | Shared local components, CVA/clsx/tailwind-merge and Studio config | **Baseline proposal for web UI.** Shared controls/tokens, sheets/sidebar/dialog/select/combobox/table shells; select one coherent primitive family/config. These are owned source components, not a magic package providing the whole hospital UI or eliminating native HTML semantics |
| TanStack Table | Not a direct dependency in inspected manifests | **Baseline proposal for operational tables.** Headless table state with shadcn presentation; [manual pagination](https://tanstack.com/table/v8/docs/guide/pagination) supports server-paged data. Server must apply authorised filtering/sorting/grouping/counts; client only handles allowed current rows. Saved column/page preferences never widen projections |
| React Hook Form + Zod | Reference inspected forms/data use other explicit contracts/manual validation; no direct pair established | **Candidate preferred for complex capture forms.** [RHF resolver support](https://react-hook-form.com/docs/useform) and [Zod runtime schema validation](https://zod.dev/) are complementary. Prove conditional fields, unknown/date-only/partial values, repeat items, source versions and server validation; do not equate inferred type with permission |
| shadcn Chart + Recharts | Portfolio declares Recharts, not a verified Studio-wide chart layer | **Candidate for defined dashboard measures.** [shadcn Chart](https://ui.shadcn.com/docs/components/radix/chart) composes Recharts. Support accessible alternative tables, currency/unit/time labels, unknown/as-of states and authorised drill-down; no library creates KPI definitions or identifies causality |
| Server data access first; optional TanStack Query | Reference private/no-store routes, request-local identity verification, product reads | **Baseline server ownership; defer a global query client until repeated mutation/polling needs it.** If added, scope keys and clear data on actor/business/site/representation/policy change. Never put full authorised chart dumps in a universal client store |
| Local React state; optional Zustand | Studio declares Zustand | **Local state baseline; Zustand candidate only for justified shared UI state.** Sidebar/filter presentation is different from canonical clinical/financial/server permission state. Do not persist sensitive records/tokens or grants in local storage by convenience |
| Drizzle ORM/Kit + PostgreSQL | Server-only adapter, maintained definitions/policies and migration queue | **User-selected direction; baseline proposal for typed SQL/migrations.** Keep generated SQL reviewed, one owner pipeline, bounded queries, scoped transaction and row/field policy contract. Neither types nor private namespace automatically enforce access |
| Supabase Auth + private Storage/platform APIs | Shared auth bridge and source storage workflows | **User-selected platform direction.** Auth proves identity, not care/financial/representative authority. File metadata and object access share an explicit domain boundary; no source project/credentials/cookie topology copied |
| Typed policy module / CASL / OpenFGA | Reference hand-authored IAM/SQL/application checks; no direct policy-engine package established | See [policy-engine comparison](../platform/access/hybrid-access-model.md#policy-engine-and-enforcement-options). Prefer a typed in-process policy boundary as baseline, CASL as leading library candidate; external graph engine only for demonstrated relationship needs. No dual authority source or automatic Drizzle/RLS translation assumed |
| Calendar/date-time: Intl + date-fns / @date-fns/tz | Reference date-only helper is narrower than an event-time service | **Candidate.** [date-fns timezone utilities](https://github.com/date-fns/tz) are an option; prove civil dates, IANA zones, intervals and unknown source precision independently of UI locale. Do not force US formatting or convert date-only birth/service dates through UTC |
| Exact decimal calculations / decimal.js | Reference Drizzle numeric/finance logic; full healthcare money policy different | **Candidate if application decimal arithmetic is needed.** [decimal.js](https://mikemcl.github.io/decimal.js/) supports explicit precision/rounding. PostgreSQL numeric and string serialization still need defined scale/rounding/authority; avoid floating-point money and universal2decimal assumptions |
| Vitest + meaningful DB/API tests | Existing Vitest/structural checks and local/linked DB verification scripts | **Baseline proposal.** Test actual invariants, scope/revocation/field projection/decision/version/retry/financial totals—not only stubs or mirrors. Do not copy remote-writing verification commands as safe read-only checks |
| Playwright for later browser acceptance | Not a direct package in inspected manifests | **Candidate for web workflow tests.** [Playwright](https://playwright.dev/docs/intro) covers browser journeys; pair with server/DB negative tests. No browser test executed or dependency installed now |
| ESLint/TypeScript/dead-code/architecture/docs checks | Root scripts and shared tooling enforce ownership | **Baseline proposal.** Prevent cross-app imports, unreviewed shared-code leakage and stale registry/docs. Read reference quality checks as examples; our research docs are not subject to its no-history policy |
| Rich editors, document/PDF viewers, mobile runtime, queues and AI/BI infrastructure | Specific reference tools/demos do not establish our need or correctness | **Defer selection to actual task/file/provider contracts.** Prove versions, safety, licences, input limits, clinical/source provenance, offline/side-effect needs and Free-tier budget; no library catalogue becomes an install list |

<a id="proposed-code-placement-without-scaffolding"></a>

### Proposed code placement without scaffolding

The following is a **future placement convention**, not a new repository tree or committed set of apps. Concrete product names remain open; `care` illustrates a product slug, not a selected company brand, app count, customer target or mandatory clinic-first release. Patient/partner/company/public surfaces are evaluated separately, not pre-created. One main web app can host several enabled workspaces. Add a native client only when justified; shared React DOM components are not native components.

```text
apps/<product>/web/
  src/app/                         Next route/page/API adapters
  src/domains/<domain>/
    contracts/                     typed input/output and field contracts
    server/queries/                authorised reads and allowed projections
    server/commands/               transactional business actions/invariants
    server/policy/                 domain facts/conditions for access decisions
    ui/                            domain-specific forms and detail/queue views
  src/navigation/                  canonical page keys, titles, routes, breadcrumbs
  src/lib/                         client-bound adapters, not a miscellaneous domain dump
apps/<product>/contracts/           only when another real client consumes stable contracts
packages/foundation/<concern>/      framework-neutral types/access semantics when shared
packages/web/ui/                    shared primitives, shell, tokens and state components
packages/web/auth/                  shared SSR/session transport when genuinely reused
packages/web/<concern>/             stable web-only navigation/format helpers if reused
packages/integrations/database/     maintained definitions, connection/transaction mechanics
packages/integrations/<provider>/   stable shared provider protocol boundary, not business truth
packages/tooling/<concern>/         build, lint and compiler conventions
```

Every package has one purpose/public exports and real consumers; do not create all illustrative directories now or promote domain code before stable reuse. Avoid clients importing each other and adapters importing web UI. A policy engine/evaluator can be framework-neutral; verification, fact loading and execution remain server-owned. Product-owned query/command semantics must not disappear into a generic database CRUD package.

**Example placement, same intended URL:** `/patients/{patient}/edit` maps to an owning client's `src/app/(protected)/patients/[patient]/edit/page.tsx` adapter. Route groups do not add URL segments. A proposed `/api/patients/{patient}` handler validates actor/context/input, resolves the authorised public reference, invokes the patient command and returns the permitted DTO. The domain—not a generic page—owns normal correction versus reviewed relink, side effects and concurrency. The route path, permission key, business scope and PostgreSQL namespace are different contracts. These are examples only; no route/framework file exists in Rikuj from this work.

**Navigation registry proposal:** stable page key/path/title/breadcrumb/group, service applicability and action requirements are reviewed code contracts. Database-backed role assignments, current grants, option/status labels/semantics/presentation, effective business/service configuration and user page preferences remain separately governed data. A user-configured saved filter or status colour cannot redefine an action or bypass backend policy. Derive typed field references from settled contracts where useful; do not conflate a reusable name field with permission to read it in every domain.

<a id="reference-review-conclusion-and-next-decision"></a>

### Reference review conclusion and next decision

We have a concrete reference architecture and proposed library baseline, not a ready scaffold. Recommend product-first pnpm/Turborepo, Next.js/React/strict TypeScript for web, Tailwind/shadcn/Radix owned UI, server-paged TanStack Table, Drizzle/Supabase server boundaries and explicitly hybrid access. Forms/charts/date/decimal/policy libraries are shortlist decisions to prove against the researched cases; external policy/BI/native/offline infrastructure is not selected by analogy.

Next refine the exact logical role/capability/scope/field/decision contracts and use one representative patient registration→clinical capture→limited external report→bill/refund/disclosure path to assess candidate library fit at design level. Do not start a POC/install/scaffold without later implementation scope. Physical schema, runtime enforcement, field/grant verification, hosting and live integration remain later. Staff feedback later; target open;37AI U.
