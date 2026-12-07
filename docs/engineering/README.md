# Local engineering

Updated 1 December 2026. The first runnable workspace now exists. Initial staff app: `apps/care/web`; public contracts and civil-date values are consumed from real workspace packages. This is a **foundation**, not a patient application: the first database adapter and structural tables exist, while login/Auth/business commands, positive access policies and operational UI remain unimplemented. Application hosting/pilot stays deferred.

## Current Local UI — 2 December 2026

The activeUI-first goal now has the new sidebar, shared table/form/work-card patterns and connected fictional clinic and bounded hospital journeys. It does not use the existing database adapter. Fake account entry is presentation only; browser-local data must never contain real records. See [UI proof and current limits](evidence/ui-rebuild/README.md#autonomous-local-ui-goal--2-december-2026), [coverage/integration overlay](../applications/web-design-coverage.md#local-runtime-and-integration-readiness--2-december-2026) and the [single checklist](../product/implementation-checklist.md). Earlier foundation statements below describe their dated checkpoints, not today's local UI coverage.

## Temporary Vercel UI Review — 4 December 2026

Jayant explicitly requested temporary deployment of the current fake-data app to share for review. This supersedes the hosting deferral only for this UI preview; real authentication, database/API integration and production readiness remain deferred.

For the Vercel project `rikuj-care`, select **Root Directory `apps/care/web`**, Framework Preset **Next.js**, Node.js **26.x**, and keep **Include files outside the root directory in the Build Step** enabled so the app can consume shared workspace packages. Use the framework-default build command and workspace pnpm installation; explicitly set **Output Directory `.next-build`** to match the production Next config. The app itself owns `next` in its dependencies; adding Next.js to the monorepo root is unnecessary. The production Next config uses `.next-build`, keeping local development output separate.

The initial `NEXT_NO_VERSION` failure used `apps/care` as the root, one directory above the app package. Correcting this is a Vercel project setting, not a `vercel.json` root-directory property. A redeployment must use the updated project settings. The first corrected-root build completed compilation, TypeScript and route generation, then failed packaging because default `.next` did not match `.next-build`; the explicit Output Directory override addresses this second mismatch.

This UI uses fake account selection and browser-local fictional data. Records created on localhost are not transferred to the deployed origin or another person's browser; shared baseline fixtures come from the code. No Supabase credentials are required for these current UI flows. Do not add server credentials to public environment variables or use real patient data in this preview.

References: [Vercel monorepos](https://vercel.com/docs/monorepos), [root-directory build settings](https://vercel.com/docs/deployments/configure-a-build#root-directory).

## Toolchain and commands

Activate Node **26.13.1** (`.node-version` / `.nvmrc`) and pnpm **12.23.0** (root `packageManager`). Global machine defaults were not replaced. On this workstation the verified project-specific tools are under the user's `.cache/rikuj-toolchain/`; they are not tracked or required as absolute repository paths. Strict engines/peers and explicit Vite peer apply; do not bypass them with force.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm --filter @rikuj/care-web dev
```

`pnpm check` runs package boundaries, typecheck, lint, the current unit suite, documentation and execution-contract metadata checks. CI configuration performs these plus build; GitHub CI has not been executed by this session. Source contracts/values are directly transpiled by their actual consumer; they do not declare fake build scripts.

Historical first-foundation root stated that patient records/sign-in were not enabled; the current root routes to the local work surface, with fake account entry when needed. `/api/health` is public liveness only and returns no database/configuration details with `Cache-Control: no-store`. A successful build or health response proves neither authentication nor database readiness.

## Local database preflight

Supabase CLI **3.4.0** created `supabase/config.jsonc`. An isolated Colima profile `rikuj` runs the local stack; the active default Docker context and global Node/pnpm were not changed. The profile was created with two CPUs, 4 GiB RAM and 30 GiB disk. It is not registered as a login service.

For local CLI commands select that profile explicitly through command-scoped `DOCKER_HOST=unix://$HOME/.colima/rikuj/docker.sock`, or inspect containers with `docker --context colima-rikuj ...`. Do not infer the intended target from the current global Docker context. No remote project is linked and the private Desktop credential template was not copied into Git or used as the app's database role.

Verified local image: `public.ecr.aws/supabase/postgres:17.12.0.002`, digest `sha256:0b64586fb84124b9070525a6528616594a1aa84a75d84cd4c3d43acc8de3ba92`; actual engine PostgreSQL 17.12/aarch64. Local database, Auth, storage, gateway and mail services started successfully. Realtime, image proxy, Studio, Edge runtime, analytics/log-forwarder and Supavisor were deliberately excluded for this initial preflight; their features are not claimed tested. API exposure/default privileges remain to be reviewed before application tables are introduced.

The 438-table structural baseline now exists locally and replays through Drizzle; [current proof](../architecture/database/platform/local-structure-verification.json) records native catalogue and mapping checks. P3 still requires actor/public-ID/audit guards, positive role/access policies, bootstrap and concurrency/workload tests before hosted apply. The initial container success does not close those gates. Never reset a hosted project using a local replay procedure.

## Evidence and limits

Witnessed: pinned tool verification, strict install and frozen-lockfile repeat, five leaf workspaces, four forbidden architectural examples rejected, three unit tests, type/lint, production build, HTTP 200 expected-content checks for `/` and `/api/health`, production dependency audit with zero reported vulnerabilities, documentation/contract validators and actual local PostgreSQL version/image. The docs scanner now prunes dependency/build output; a regression check retained authored docs while excluding dependency fixtures.

No browser/accessibility, actual user session, positive healthcare workflow, common guard/bootstrap, realistic concurrency/workload exists yet. Hosted structural/default-deny proof now exists in the later checkpoint below. Local structural migration replay and default-deny role tests now pass; they do not prove positive access. Continue from the [active checklist](../product/implementation-checklist.md) and [execution plan](../product/foundation-execution-plan.md).

## Shared-package implementation checkpoint

Reusable UI now lives in `packages/web/ui`, with explicit Button/Card/cn/style exports, upstream source attribution and one warm token stylesheet. The normal and error pages consume it; this is component integration, not a finished healthcare screen or browser accessibility pass. Public health/reference and civil-date contracts use focused subpaths. Installed direct dependency versions are centrally catalogued and checked; peer ranges remain explicit compatibility constraints.

`pnpm catalog:check` and the AST-based `pnpm boundaries:check` run inside `pnpm check`. See the [ownership/extraction contract](../architecture/toolchain/repository-and-tasks.md#shared-ownership-and-extraction-rule-1-december-2026) for package placement and limits. Unit fixtures deliberately attempt prohibited imports and privacy-boundary bypasses.

`pnpm db:inspect-local` consumes the server-only shared Drizzle/postgres.js adapter and the canonical local-target validator. It privately reads local CLI status, requires the isolated Docker profile, rejects hosted/ambiguous/overridden targets and runs an actual read-only database transaction. Output includes safe engine/read-only identity only; it does not print credentials or raw provider errors. It uses the local owner for preflight and **does not** prove restricted application roles, RLS, 438 table mappings or migration replay. No hosted connection or migration is part of this command.

Shared-architecture verification, 1 December: seven leaf workspaces / 22 source modules passed the AST boundary audit; 24 consumed direct catalogue pins passed metadata parity; ten unit tests passed across four files. Strict install and frozen repeat, type/lint/contracts/docs checks and production build passed. Shared UI source is compile-verified, not browser/accessibility-certified. The local Drizzle inspector completed a PostgreSQL 17.12 transaction with `transaction_read_only=on`; it did not mutate schema or use hosted credentials. The CLI launcher uses its installed declared Node entrypoint rather than assuming a shell wrapper can be spawned directly. Full application database construction, restricted-role tests and hosted work remain open.

## Current migration commands — Drizzle ownership

[DEC-025](../decisions/025-drizzle-migration-ownership.md) owns the cutover and command contract. `pnpm db:generate --check` verifies maintained schema/checkpoint parity; `pnpm db:generate name` and `--custom name` write reviewable SQL/snapshots in `drizzle/`. `pnpm db:migrations:check` validates local immutable history; `pnpm db:migrations:apply-local` uses the locked actual Drizzle migrator. `pnpm db:verify-structure-local` replays into a freshly created temporary local database, compares the whole structural fingerprint and runs native rejection/default-deny probes. It drops only the scratch DB it created and preserves the original local database.

The 21 original local SQL files are frozen under `drizzle/legacy`; no active SQL remains in `supabase/migrations`. Local Supabase migration/seed automation is disabled. Its historical database ledger remains unchanged. The one-time local adoption was catalogue/history-verified; new hosted databases must replay Drizzle rather than masquerade as that old local history. The later explicit request authorises hosted structural apply with writes disabled; remaining protections still gate positive business writes.

The current exact-value client restores strict date/numeric/bigint codecs after Drizzle initialisation. Driver bigint metadata permits safe integers only; public/domain wire contracts still use exact strings. `pnpm db:inspect-local` also tests actual civil-date, six-digit microsecond, large-integer and decimal round trips inside a read-only transaction. This is not a claim that every workflow's field/value policy is implemented.

## Hosted database checkpoint — 1 December 2026

The two reviewed Drizzle migrations now exist on the verified Rikuj hosted project, with zero pending entries. [Hosted receipt](../architecture/database/platform/hosted-structure-verification.json) records exact full-structure parity with local replay, disabled roles/no unexpected grants, forced RLS on all 438 tables and three actual assumed-role read denials. Provider metadata and the original zero Auth-user/storage-object counts remain unchanged. No business or fabricated Auth records were seeded.

Use `pnpm db:migrations:check-hosted` for explicit catalogue/history reads and `pnpm db:migrations:apply-hosted` only for an authorised reviewed set. Both require `--credentials-file /private/path/setup.txt --ca-file /private/path/supabase-ca.crt --project-ref <selected-ref>`. The [operator contract](../decisions/025-drizzle-migration-ownership.md#hosted-operator-controls) describes target/TLS/hash/transaction/isolation controls and the resolved shared-lock limit. Credentials stay outside the repository; ordinary install/check/build/CI never invokes hosted work.

Remaining: common audit/ID allocation, actual actor bootstrap, positive business/facility/field policies and domain guard/runtime proof. These tables are a protected structural foundation, not a finished usable database. Application hosting stays deferred.

Hosted security advisors completed successfully: zero warning/error findings; 438 informational `rls_enabled_no_policy` entries match the deliberately disabled application tables. These do not justify adding permissive policies before scoped access is implemented.

## Common record layer checkpoint — 1 December 2026

The [audit owner](../platform/data/audit-write-contract.md#runtime-checkpoint-1-december-2026) describes the implemented shared server helpers and six private invoker functions. `pnpm db:verify-common-local` passes 30 bounded database cases; the unit suite has 19 passing tests, including actual UUID helper execution in independent server processes and regressing clocks. Frozen install and build pass. The 438 application tables have 1,752 native trigger attachments; structural and native-definition fingerprints are checked independently.

Real first-actor commissioning and positive scope/field policies remain pending. The API still exposes no patient writes, and no operational UI is implied by these helpers. The test-only pre-guard fixture is not a production setup path or a fabricated hosted Auth user. Use the active checklist for remaining work.

Hosted rollout of that common increment also passes: four forward migrations took the hosted ledger from two to six entries, with zero pending. Both structural/native fingerprints match local replay; Auth/storage remain unchanged and application access stays disabled. See the [hosted receipt](../architecture/database/platform/hosted-structure-verification.json). This verifies installed mechanisms without creating a dummy administrator or pretending to prove positive patient permissions.

## Local staff shell and approved My Day — 1 December 2026

Run `pnpm --filter @rikuj/care-web dev --port 3191` and open <http://127.0.0.1:3191/my-day>. The app now has a local interactive shell and illustrative My Day, not protected patient functionality. The saved [patient-access board](../applications/assets/web-design/patient-access.png) owns the composition: compact sidebar scope selectors, warm olive/sage tokens, two summary figures, Now/Next task timeline and a single Notes/Files/Assistance column. The earlier generic four-card dashboard was removed after visual review. [Visual review](../../design-qa.md) records the comparison and remaining source-asset quality limitation.

`apps/care/web/src/config/navigation.ts` owns the 39 workspace destinations, titles, groups, routes and capability-display requirements. Thin organised route files compose app-local features; 38 destinations remain explicitly Coming soon. The separate login gate collects no credentials and does not simulate authentication. Capability filtering is presentation only; it grants no server access. Organisation/facility fixtures are display examples, not hosted records. Changing to a facility without the current module returns to My Day and removes stale module content.

Reusable upstream shadcn sidebar/select/sheet/menu/input/textarea primitives, warm tokens and the single responsive utility panel belong to `packages/web/ui`; source provenance and local adaptations are in its `upstream.json`. App-local Notes are session-memory scratchpads scoped by organisation/facility/page, survive close/reopen and clear on refresh; they are not clinical notes. Summaries/task creation/files/AI remain unconnected.

Verification: 22 unit tests passed, including navigation catalogue/permission vocabulary/route ownership; architecture, catalogue, lint/type/docs/contracts and production build passed. Type checks regenerate Next route types before TypeScript validation. Browser checks exercised scope switches, planned routes, desktop utility state, narrow navigation/utility sheets and restored focus; no browser console errors were recorded in the final desktop pass. `format:ui` uses selected pinned Prettier and excludes generated database source. No hosted database action, migration or application deployment occurred in this increment. P2.5 conditional form/server-paged table and P3 real actor/Auth/access/business writes remain open.

### UI-first demo login — 1 December 2026

Jayant selected fake login/data to settle the UI before real access integration. Open <http://127.0.0.1:3191/login>, choose Doctor (Dr Nandini Rao), Reception (Anita Sharma) or Administrator (Arjun Mehta), then Enter workspace. No password or real credentials are collected. The browser session stores only the selected example-profile key; refresh retains it, and Sign out of demo clears it. The shell shows the selected name/initials. All three currently explore the same display catalogue: role labels do not claim implemented role permissions. This is not Supabase Auth and never grants API/database access.

Implemented owners: `features/auth/ui-session.ts`, `features/auth/sign-in-form.tsx`, central login route and shell account menu. Fake users and existing patient examples remain separate from domain/hosted records. Browser-witnessed Doctor entry, logout, Reception selection, refresh retention and zero console errors; saved [login capture](evidence/shell/demo-login.jpg) and [My Day capture](evidence/shell/demo-my-day.jpg). More compact timeline/sidebar spacing now follows the saved image more closely. Current priority is UI review; protected commands/access, other operational pages and hosting remain pending.

User-facing copy refinement: removed demo/test/fake/preview badges and disclosures from login and account chrome at Jayant’s request. Profile selection still uses local fixture users; this copy change does not implement authentication or broaden database access. Original approved boards remain in `docs/applications/assets/web-design/`; screenshots of the current implementation are separate engineering evidence.

Login ownership correction: `/login/page.tsx` composes `features/auth/sign-in-form.tsx`; `features/auth/ui-session.ts` owns the currently local-only profile adapter. The shell consumes that adapter and the sign-in form, rather than owning authentication UI. Temporary `demo-login`/`demo-session` component names and unused disclosure styles are removed. This is code organisation, not implemented Supabase Auth.

### Login image fidelity correction — 1 December 2026

The gallery’s final `entry-and-setup-refined.png` explicitly supersedes `remaining-01` and `remaining-02` login panels. Replaced the divergent split marketing/profile selection layout with its centred Welcome back/email/password composition, shared shadcn Inputs/Button, visibility toggle and conditional neutral error. [Source left / built right](evidence/shell/login-comparison.png); [current visual report](../../design-qa.md). No other screen advanced.

Fake login remains browser-local: `neha@rikuj.example`, `anita@rikuj.example` or `arjun@rikuj.example`, password `rikuj`. These reserved-domain fixture accounts are not real credentials or Supabase Auth users. Profile picker instructions above are superseded. Recovery is not connected; no emails are sent. Browser proved invalid error, password visibility, successful Doctor fixture entry and narrow overflow check. Real Auth, hosted writes, MFA and context flow remain pending.

### Working context UI — 1 December 2026

Login now opens `/context`, owned by the central entry metadata and `features/auth/context-selection.tsx`. It follows the bottom-left panel of the final entry/setup board: simple logo/account header, Organisation selector, Site choices and Continue. The account menu can return to Change working context. [Approved source left / actual built page right](evidence/shell/context-comparison.png); [narrow capture](evidence/shell/context-narrow.jpg).

Local UI selection is owned by `features/auth/ui-session.ts`; it validates organisation/site pairs against `config/workspace-fixtures.ts`, clears context on new sign-in/sign-out and retains the choice on refresh. The shell and context page consume the same selection. Changing organisation replaces the pending site with one of that organisation’s sites; selection is only committed on Continue. This is fixture presentation, not grants, Auth claims, API authority or a database command.

Browser proof: fake login → context; Sunrise switch displayed only Sunrise Clinic; Continue/refresh retained Sunrise; returning to context loaded saved choice; Savera/Jaipur Hospital opened hospital My Day; Jaipur Clinic opened clinic My Day; narrow screen had no horizontal overflow; sign-out returned to login and new sign-in cleared selection. First visual capture placed Continue below the panel; reduced excess padding and gaps, then recaptured. A stale organisation handler introduced during state refactoring was caught by both typecheck/browser and corrected before successful re-execution; the captured log retains that earlier error, not a claim of an error-free editing session. Build/type/lint/architecture and 22 existing tests passed. No hosted changes.

### Primary clinic login — 1 December 2026

The normal entry flow is now **login → My Day in the user’s primary organisation/clinic**, superseding mandatory `/context` selection above. Doctor and Reception fixtures initially use Savera Health / Jaipur Clinic; Administrator initially uses Savera Health / Jaipur Hospital. Sidebar switching changes the active session context only. Account menu → Set current clinic as default explicitly persists a per-profile browser preference; signing out clears active context/profile but preserves that preference. The menu identifies when the current clinic is already default. [Actual menu capture](evidence/shell/default-clinic-menu.jpg).

`ui-session.ts` owns local storage of defaults separately from session storage of active context. Invalid/unavailable stored defaults leave active context unresolved, so the existing context selection screen is used as fallback; no silent substitution. This is browser-local UI state, not database user preferences, Auth claims or new access. Future real preferences and current access validation stay database/server owned.

Proof: browser verified direct Doctor entry to Clinic, temporary Hospital switch → logout/login returns to Clinic, explicit Hospital default → logout/login opens Hospital, Reception remains Clinic. Final browser error log was empty. Five regression tests cover initial defaults, temporary switching, explicit persistence/user isolation, invalid default fallback and invalid/signed-out writes. Unit total 27; type/lint/boundary/build pass. Hosted services untouched.

### Sidebar user menu and deferred default controls — 1 December 2026

Jayant moved the user control to the bottom of the left sidebar and deferred Set current clinic as default / Current clinic is default. The top-right account trigger and the editable-default implementation are removed. Login still opens the assigned primary clinic; temporary sidebar switches do not change the next login. Old browser default-preference keys are no longer read or written. No database changes.

Read-only reference inspected: personal `jayantgoyal` Studio sidebar passes its account control as the sidebar footer, using `packages/web/ui/src/components/application-user-menu.tsx` with an upward-opening menu. Rikuj follows this placement/presentation through its own shared `@rikuj/ui/application-user-menu`: compact initials/name trigger, email/role and Sign out. It composes existing shadcn Button/DropdownMenu; the application supplies the profile and sign-out callback. No reference Auth/theme/account workflows were copied or pretended complete. [Actual built screenshot](evidence/shell/sidebar-user-menu.jpg).

Browser checks passed expanded/collapsed sidebar, Escape focus return, mobile navigation-sheet menu, sign-out and subsequent direct primary-clinic login; final browser error log was empty. Type/lint/boundary/build and 26 unit tests pass; regression cases now cover assigned primary, temporary switching, sign-out and invalid pairs. User-editable defaults are deferred.

Sidebar account correction: removed the repeated role line and adapted the reference width to Rikuj’s narrower sidebar. The reference’s 240px minimum was inappropriate here. Menu now uses trigger width without that minimum and stays within sidebar bounds; opening from the collapsed desktop rail first expands the sidebar. Browser measured menu x8–207 / width199 inside sidebar x0–215, and verified containment after opening from collapsed mode. Final browser error log empty; type/lint/build passed. [Corrected screenshot](evidence/shell/sidebar-user-menu-fitted.jpg). No role/permission data was deleted; only its redundant menu display was removed.

### Minimal copy and deferred right-side utilities — 1 December 2026

Jayant removed Notes, Files and Assistance from the current shell and deferred that surface. Its invocation, scratchpad state and app imports are removed; the shared unused primitive remains available for a later explicit design decision. Main content now uses the freed width. My Day omits its redundant date/clinic subtitle, duplicate status text below patient IDs, extra Today’s tasks heading and implementation-only row-menu label. Placeholder routes show only the page heading and Coming soon; optional context selection omits its explanatory subtitle. Main headings, essential labels, states and errors remain accessible.

[Actual simplified My Day](evidence/shell/my-day-no-utilities.jpg). Browser verified no utility controls on desktop/narrow, no horizontal overflow at 390px, minimal My Work placeholder and working sidebar account menu. Browser console errors empty. Type/lint, 26 existing tests and build pass. No database changes or deployment. This later user direction overrides right-side panels and subtitles in the older generated images.

### Shared visual foundation — 1 December 2026

Pinned Inter Variable4.1 is locally loaded through Next font; font file/license/hash/provenance are in `apps/care/web/public/fonts`. Family tokens belong to shared UI styles; root app owns loading. Shared `@rikuj/ui/icon` sets16px/1.75px physical strokes with10px/1.25px timeline markers; semantic symbols live in `config/icons.ts`. Central navigation titles now use Title Case; shared header owns the only workspace H1. Repeated placeholder/body headings are removed. Current source/built comparison and all limits: [visual report](../../design-qa.md).

`features/shell/workspace-search.tsx` searches only the visible page catalogue using shared Input/Card. Results are bounded to8, support click/Enter/Arrow keys/Escape, show no matches, and reset on organisation/clinic switch. No patient data search, new API, real permissions or hosted writes. Browser verified scope omission, keyboard focus, narrow overflow and one H1 on normal/nested routes.27 tests, type/lint/boundaries/build passed. Temporary font-comparison public files were removed; proof screenshots retained.

## UI Rebuild U0/U1 — 1 December 2026

[Current inventory, recovery receipt and browser/technical proof](evidence/ui-rebuild/README.md). U0 complete; U1 in progress. Development output `.next/dev` is now separate from production `.next-build`; Turbo caches only the latter. `/dev/ui` is a local-only component reference and returns 404 from the production build. The actual app remains incomplete; no database changes, dependency additions or push occurred.

## App UI Reset — 1 December 2026

The later explicit removal request supersedes the running component-reference preview above. [Reset scope/recovery/browser proof](evidence/ui-rebuild/README.md#user-authorised-app-ui-reset). Current `/` is blank; old login/workspace/dev-reference routes are absent. Shared primitives/accepted controls and all backend/database work remain.

## Core Registry And Shell — 1 December 2026

[Implemented contracts and proof](evidence/ui-rebuild/README.md#registry-and-shared-shell-foundation). Root remains blank; `/dev/shell` is a local-only minimal assembly and production404. Shared exports own metadata/paths, shell slots, page header/layout and mobile focus restoration.25unit tests plus compile-time route cases pass. Full sidebar behaviour is still pending; no login or business pages restored.

## Current Development Launcher — 7 December 2026

`pnpm --filter @rikuj/care-web dev --port 3191` now runs [the portable care-web launcher](../../scripts/dev/start-care-web.mjs). It selects Webpack for local development and defaults Node old-space to 3,072 MiB because the pinned Next CLI otherwise selects half the machine RAM before native/compiler costs. Caller NODE_OPTIONS instrumentation and explicit heap settings are preserved; an existing lower limit is not raised. The heap default is not a total memory cap. Arguments and shutdown signals/exit status pass through to Next; the app stays bound to 127.0.0.1. Ordinary build/start commands and production .next-build output are unchanged.

For a deliberate compiler comparison, pass `--turbopack` after the dev command; the launcher does not also add --webpack. Existing Turbopack eviction/cache/GC options remain configured. Short repeated-route/rebuild measurements and their limits are in the [dated comparison](evidence/ui-rebuild/audit-177/resume-2026-12-07/README.md#local-development-compiler-comparison--expansion181). Do not interpret a short sample as a long-session leak fix or disable the workstation resource guard. Heavy builds/tests still use the shared queue; persistent dev runs separately.

## Development Memory Controls — 3 December 2026

Long UI sessions use the pinned Next.js 16.4.6 compiler. `apps/care/web/next.config.ts` keeps development output in `.next` (normalised by Next to `.next/dev`) and production output in `.next-build`. Development now explicitly enables the filesystem cache, full memory eviction after persisted snapshots, and garbage collection with a 60-second TTL for unanchored compiler roots. This does not expire application records, local browser data or active routes. The settings are phase-specific; production configuration is unchanged.

The installed package's configuration schema, normalisation and bundled documentation are the version-specific evidence. The current online [eviction reference](https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopackMemoryEviction) and [GC reference](https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopackGc) describe the controls; their newer-version defaults must not replace the pinned package's observed defaults. In 16.4.6, eviction defaults to `auto` and GC is off unless configured.

Run `pnpm dev:memory` on macOS (optionally `pnpm dev:memory --port 3191`) to inspect the current checkout's listening care-web process using `vmmap`. This is read-only and refuses a listener belonging to another checkout. Compare physical footprint and its peak; a small RSS reading can hide gigabytes of compressed/swapped memory. Keep production builds sequential and outside active dev rebuild verification. Restart only the identified Rikuj process when necessary; never use a blanket Node process kill. If a cache must be moved aside, stop that server first and target only its generated `.next/dev/cache/turbopack` directory, preserving source edits, `.next-build`, browser records and other projects.

Measurements, workload, cache recovery and limits are recorded in the existing [UI execution evidence](evidence/ui-rebuild/README.md). No long-session leak elimination is inferred from a short local test.
