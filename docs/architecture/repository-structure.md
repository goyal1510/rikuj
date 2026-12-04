# Repository and implementation boundaries

Status: first runtime workspace implemented on 1 December 2026. The detailed [package/port/task contract](toolchain/repository-and-tasks.md) remains the design owner; [local engineering](../engineering/README.md) records actual commands and limits. Staff-web/contracts/values/shared-UI/tooling and a local database-preflight adapter now exist; other paths below remain planned.

**Current app state:** the normal `/` entry remains blank after the user-authorised reset. The typed page registry and shared shell/page contracts now exist, with one local-only assembly at `/dev/shell`. The old login, fake identities, business screens and placeholder route catalogue are not restored. Shared package/toolchain/database work stays intact. [Registry/shell proof](../engineering/evidence/ui-rebuild/README.md#registry-and-shared-shell-foundation) distinguishes this core increment from the unfinished full sidebar.

## Existing layout

`docs/` contains the organised research, logical models, page/access mappings and active implementation queue. `scripts/docs/` contains the dependency-free document validator. The root README and AGENTS point to current owners. Root manifests/lockfile, the first staff app and consumed contracts/values/tooling packages now exist. Drizzle application history and local/hosted structural verification now exist; this does not prove positive business access or enabled operational features. The current UI rebuild preserves them and makes no database changes.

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

## Shared Page And Shell Implementation Boundary

Status: core registry and shell/page compositions implemented locally on 1 December 2026; full sidebar navigation/resizing and business pages remain pending. The [current page/sidebar requirements](../applications/navigation-and-page-catalogue.md#current-page-and-shell-foundation-contract) own configuration and behaviour. Reuse the existing package rather than adding another UI framework or app.

```text
apps/care/web/src/
  app/                         # thin Next route/layout/error/loading entry files
  config/navigation.ts         # typed declarative page/group registry; existing owner
  config/icons.ts              # semantic app icon map; existing owner
  features/shell/              # scope/session-aware assembly; no second shell primitive
  features/<domain>/           # page composition, data adapter, actions and local parts
packages/web/ui/src/
  components/                  # upstream shadcn primitives and shared compositions
  lib/                         # pure UI helpers and validated sidebar preferences
  styles.css                   # semantic tokens, font roles and base layer
```

Implemented shared exports are ApplicationShell, ApplicationHeader, ApplicationSidebarFrame, ApplicationSidebarTrigger and PageLayout/PageHeader. Consumed form/table/state patterns remain planned. Extend the existing sidebar/provider exports before adding another provider. Promote a domain-neutral composition to this package before its second consumer; keep clinical rules and data loading out of UI primitives.

Use the hierarchy **shadcn primitive → shared composition → domain feature → thin route**. Wrappers accept typed slots and finite variants such as content width, density and action placement. Avoid one universal page component with dozens of unrelated flags; do not make every screen override shared geometry with arbitrary classes. Keep semantic tokens authoritative and inspect computed styles: a wrapper's icon size prop is ineffective if a Button selector overrides it.

PageHeader owns the single content H1 and optional action slots; the shell's compact title is a navigation label. My Day also has Today's Tasks as a section heading, one date display and a timeline time marker. Layouts handle min-width, scrolling, responsive changes and sticky regions consistently. Shared error/loading/empty/forbidden states must not invent successful data. Local fixtures should implement stable safe projection contracts, replaceable by API adapters without rewriting the screen or suggesting that fake login enforces real permissions.

Keep development output outside restored production build artifacts. U0/U1 now uses `.next/dev` for development and `.next-build` for production, with Turbo restoring only production output. A production build with the dev server running left the development reference reachable; see [actual proof](../engineering/evidence/ui-rebuild/README.md). The previous `.next/**` cache ownership was a risk, not proof of the cause of every stale render. Do not delete or restore the active development tree during build checks.

Verification requires an in-app development-only component/state reference using the same exports, representative page compositions, fixed fixtures/viewports and image comparisons. Do not expose an unrestricted component/debug page in normal navigation. Add automated screenshot regression once deterministic scenes are established; retain human source-to-built review because a baseline can preserve an incorrect design. These mechanisms are planned, not installed by this documentation update.

## UI Composition And Reference Architecture

Status: selected planning direction, 1 December 2026; the compositions below are not all implemented. Execution follows the [UI rebuild plan](../product/ui-rebuild-execution-plan.md), with actual status in its linked checklist.

```text
Thin Next route
  -> Domain page feature + typed page identity
     -> Shared page pattern and shell
        -> shadcn primitives + semantic tokens/icons
     -> Typed query/action adapter
        -> Fictional local repository now
        -> Server API/domain adapter at the integration gate
```

The shared shell receives a navigation model and named slots; it does not fetch clinical records. Table/form compositions receive rows/values, definitions, state and handlers; they do not know Supabase or the fixture store. Route/page identity is code-owned and central; domain data and business decisions keep their existing owners.

### Implemented Registry And Shell Contracts

| Owner | Implemented responsibility |
| --- | --- |
| `packages/web/ui/src/lib/page-registry.ts` → `@rikuj/ui/page-registry` | Framework-neutral registry factory and declarative types; encoded typed path building, exact/static-first matching, parent validation, breadcrumbs, browser titles and module/capability/availability display filtering |
| `apps/care/web/src/config/navigation.ts` | Current mounted route identity, titles, parents, display requirements and grouped navigation; normal local journeys plus explicit Coming Soon destinations. The190-page research catalogue is not blindly mounted |
| `packages/web/ui/src/components/application-shell.tsx` → `@rikuj/ui/application-shell` | Existing shadcn sidebar provider/primitives composed into shared geometry and named brand/context/navigation/footer/header slots. One canonical header trigger restores focus after the mobile Sheet closes |
| `packages/web/ui/src/components/page-layout.tsx` → `@rikuj/ui/page-layout` | Bounded standard/wide/full width and comfortable/compact density; one content H1 and optional action/breadcrumb slots, without automatic subtitles |
| `apps/care/web/src/features/foundation/shell-reference.tsx` | Minimal dev-only composition; no login, user/clinic fixture, record query or real permission claim |
| `tests/unit/page-registry.test.ts`, `tests/typecheck/` | Behaviour and compile-time route contract proof. `pnpm test:types` is included in `pnpm check`, already used by the existing quality workflow |

Route builders use literal `[parameter]` segments; missing, extra, empty or dot-only parameter values fail, and values are encoded before becoming paths. Catch-all/optional patterns are explicitly unsupported in this first contract; add them only with tested semantics. Static routes win over record parameters regardless of declaration order. Missing breadcrumb record parameters produce an unlinked label rather than an invented record path; features may supply a safe record label without loading data inside the registry.

Visibility combines allOf, anyOf, module and development/planned availability. It is presentation filtering, not current-session or field/record authorisation. Action keys, icon keys and view-preference references are declarative extension points; an action renderer, saved views, full typed icon/group registries and query-state adapters are not implemented merely by defining those fields. Slot consumers own record actions; shared UI never imports domain/database adapters.

The later2Decembergoal implements resizing/collapse persistence, nested presentation filtering, sidebar organisation/clinic selectors, footer account and scope reset. See the current proof below; these remain fixture display mechanisms rather than real record authorisation.

### Current Local UI Ownership — 2 December 2026

```text
apps/care/web/src/
  app/                       # Thin Next routes, shared loading/error/not-found
    login/
    (workspace)/
      my-day/ patients/ appointments/ arrivals/
      clinical/consultations/ hospital/
      diagnostics/ pharmacy/ stock/ records/
      billing/ operations/ reports/ directories/ administration/
  config/
    navigation.ts            # One mounted page/route/title/sidebar definition
    icons.ts                 # Semantic Lucide map
    workspace.ts             # Fictional profiles, primary sites, display duties/modules
  features/
    workspace/               # Shell composition, guarded links, context/search/breadcrumbs
    access/ start/ patients/ scheduling/ clinical/ hospital/
    diagnostics/ pharmacy/ finance/ documents/
    local/                   # Fictional browser store and shared local context/draft hooks
packages/
  web/ui/                    # shadcn primitives, tokens, shell, form/table/work-card patterns
  contracts/care/            # Explicit UI projections/field metadata; not new SQL/wire schemas
  platform/values/           # Civil-date validation/formatting
  database/                  # Existing server-only foundation, unused by this UI increment
```

Independent pages are split into list/form/detail/review files under their owning feature. Local repositories and pure projection validation are separate from JSX; the small pharmacy/finance panels consume their repositories, rather than hiding commands inside the component. Routes do not query the database or own workflow transitions. Do not add a generic package for each page or a second sidebar per domain. The shared `DataTable` accepts column/row/view/handler inputs; it does not import Next, patient fixtures or Supabase. `MetricCard`, `WorkItemCard`, `FormSection`, `FormField`, `FormActions`, `PageLayout` and `PageHeader` are consumed compositions, not speculative framework layers.

Fictional committed records and unsaved form drafts have distinct browser keys; layout preferences are separately namespaced by profile/context/page. Attachments use local IndexedDB for binaries plus separate metadata. These adapters are deliberately not production persistence, multi-user transactions or actual access control. Replacing them with server domain adapters atU7requires the [current integration overlay](../applications/web-design-coverage.md#local-runtime-and-integration-readiness--2-december-2026), not direct browser SQL or copying fixture types into migrations.

Current technical proof checks all mounted static/record metadata against real route files and the canonical capability vocabulary, in addition to package import direction/export/cycle/client-boundary and exact-clone checks. Framework-generated/build outputs remain excluded while authored-code violations are tested. [Evidence](../engineering/evidence/ui-rebuild/README.md#autonomous-local-ui-goal--2-december-2026).

### Reference Roles And Reuse Decisions

| Input | What it informs | What it does not decide |
| --- | --- | --- |
| Approved Rikuj images and latest user decisions | Warm visual direction, hierarchy, spacing and required controls | Clinical rules, financial authority or permission grants |
| `jayantgoyal` source | Candidate package boundaries, sidebar provider/frame/preferences and account-menu composition | Mandatory architecture, default dimensions, healthcare rules or the only proof of feasibility |
| shadcn | Primary primitives and applicable composition patterns for navigation, controls, overlays and presentation | A replacement for domain semantics or automatic feature completeness |
| Airtable documentation and later visual comparison | Compact select chips, configurable grid views, filter/group/sort controls and manageable information density | A dependency, unlimited editing of clinical records, or a requirement to reproduce a spreadsheet application |
| Official framework/library documentation and maintained examples | Validate mechanics, compatibility and alternatives when a concrete gap appears | Reason to replace working infrastructure or restart broad research without a material question |

Prefer an existing installed primitive, then an applicable upstream pattern, then a small shared composition. Custom behaviour needs a documented gap and an actual consumer. Preserve upstream provenance/licences and review adaptations. Do not add a second table engine or another global component library merely to imitate a reference.

### Component Families And Responsibilities

| Family | Shared implementation direction | Domain responsibility |
| --- | --- | --- |
| Shell/navigation | Sidebar, Collapsible, Dropdown Menu, Sheet, Tooltip and breadcrumb composition; resize/persistence extension in the shared sidebar owner | Allowed destinations, scope options and current page identity |
| Page framing | PageLayout/PageHeader and action slots with finite width/density variants | Record label, contextual sections and action handlers |
| Fields and selection | Existing Input/Select plus applicable upstream field, checkbox, radio, command/combobox and popover patterns when consumed | Field profile, requiredness, conditionality, vocabulary and validation messages |
| Badges/chips | Shared semantic badge, editable select-chip composition and removable filter-chip composition | Actual state/option/filter meaning and allowed changes |
| Tables | shadcn presentation with TanStack Table as the selected behaviour direction; generic toolbar, filter sheet, column menu, pagination and grouping presentation as needed | Typed columns, row identity, allowed filters/actions, safe projections and totals |
| Detail/dashboard | Consumed Card, Tabs, Accordion, Separator and chart patterns, avoiding card-per-field layouts | Grouping of domain facts, metric definitions, source and drill-through |
| Feedback | Consumed Alert/Dialog, Skeleton, toast and error/empty states | Truthful outcome, retry safety and confirmation requirements |

This is a component selection plan, not a claim that every named primitive or TanStack dependency is installed. Check current official sources and the selected pins before additions. Existing `@rikuj/ui` exports cover only part of the table above. Keep the current `components/`, `lib/` and explicit-export conventions; this plan does not move files merely for cosmetic grouping.

### Badges, Chips And Table Contract

Use separate types/components for **status badge** (read-only fact), **selection chip** (editing an allowed value) and **filter chip** (a removable view condition). A decorative badge must never suggest an editable dropdown. Pair colour with text and visible focus. Keep status labels concise and single-line; show detailed reasons in record detail and preserve accessible overflow text. Filter/selection controls are rectangular; read-only badges remain compact. Searchable selection uses the shared Command/Popover composition, with single/multiple modes, checked state and keyboard/search/empty behaviour. Unknown/unmapped values must not become an invented successful state. Domain vocabulary uses stable keys; approved semantic colour tokens can be mapped from configurable metadata later, with safe fallbacks. Do not scatter status hex codes or permit arbitrary executable styling.

The table contract separates column definitions, controlled view state and data results. View state includes versioned filter operators, multi-sort, column visibility/order, density, pagination/page size and optional grouping. Selection uses stable record identity; define select-page versus select-all-matching semantics before enabling bulk actions. Source-provided totals distinguish filtered totals from loaded rows; grouped totals must not imply they cover unloaded data.

Local adapters exercise the same filter/sort/page semantics planned for the API. At integration, permission-scoped filtering/sorting/pagination happens at the server; do not download an entire patient list for browser filtering. Choose offset/cursor and grouping query support with the actual API contract, not a widget default. Virtualisation is an evidence-based optimisation for a measured need, not a substitute for bounded queries. Hidden columns are a view preference, not field-access protection.

Persist personal view preferences under page/user/context namespaces as appropriate. Personal column/page-size changes must not alter a shared team view silently; shared view editing needs its own later access contract. Context switching clears selected record data and rejects late old-context results. Row editing is opt-in by action/field policy; signed notes, approved decisions and money facts require their own correction commands.

### Example Assembly: Patient Directory

The patient-list route resolves its registry key and renders the patient feature. The feature supplies permitted patient-summary columns and a typed query adapter. PageLayout owns width/spacing; PageHeader gets its title from the registry and a Register Patient action slot; the table composition owns the toolbar, filter Sheet, view controls, selection and pagination presentation. A read-only registration-state badge uses the shared semantic badge. Opening a row uses a typed patient-detail path builder, not a hardcoded URL. Neither the shared table nor the static registry imports patient fixtures or a database client.

Initially the query/action adapter uses the local fictional repository. Replacing it with the real server adapter must preserve safe projection and action semantics, while adding actual session/scope checks. A DTO gap is reconciled with its canonical contract before changing a screen or proposing a migration. No patient-table copy or generic spreadsheet schema is introduced to support this UI.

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
