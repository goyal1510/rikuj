# Staff Web UI Rebuild Execution Plan

Status: **U2–U6 local foundation delivered; continuous staff-web UI expansion active, 2 December 2026**. Owner: Codex for implementation, self-review and proof; Jayant for visual direction and material product choices. The [implementation checklist](implementation-checklist.md) remains the only delivery-status queue. This chapter defines the work packages, interfaces and completion rules behind that queue.

## Latest Reset Decision — 1 December 2026

Jayant explicitly requested removal of the entire current UI and a fresh one-by-one rebuild. This supersedes the earlier incremental retention of app screens in U0. The old app features/config/routes, fake login/context data, placeholder screens and component-reference route are removed; a blank app entry and framework/style/font loading remain. Shared reusable UI components and the accepted badge/picker direction are retained as building blocks, not active screens. Database, contracts, research and approved assets are untouched. [Recovery and exact scope](../engineering/evidence/ui-rebuild/ui-reset-receipt.json) records the preserved local checkpoint and every removed path. Do not rebuild another page as part of the reset. U1–U8 remain the broader sequence. The later explicit continuation activates remaining staff-web pages across UI-01–UI-09 in the active checklist. U2–U6 is an intermediate completed milestone, not a stop condition. Keep the fake-data/UI boundary; material clinical/legal/financial policy remains explicit rather than invented.

## 1. Outcome And Scope

Rebuild the staff web presentation layer around one tested visual foundation, shared shell and connected local journeys. Use fake login and fictional records first. Connect real sessions, APIs, files and the database after the core UI journey and its contracts are stable, then expand with complete domain slices. We are not restarting healthcare research, the monorepo or the database.

The earlier [platform execution plan](foundation-execution-plan.md) remains the backend/platform reference. Its database-before-UI execution order is superseded for this rebuild. Existing database structures stay untouched. A visually complete prototype is not a secure, clinically validated or financially operational product.

Current scope: responsive staff web for clinic and hospital configurations. Mobile web layout must remain usable; native iOS/Android, patient and partner apps, hosting, live messages/payments/filing, real patient data and operational AI are deferred. Patient-facing and connected-business needs remain in the existing page catalogue; they do not create extra apps in this increment.

### Decisions To Preserve

- Warm approved design direction and accepted centred login. Review all saved source boards before replacing a relevant page; no fresh palette or speculative redesign.
- Organisation and clinic selectors in the sidebar; direct login to an assigned primary context, without editable-default controls.
- Bottom-left account menu, without repeated role text; resizable/collapsible nested sidebar. No top-right avatar or Notes/Files/Assistance rail.
- Minimal copy and authored Title Case headings. Lists own one content H1; contextual records use the later approved shell breadcrumb/H1 and header actions without repeating a content heading. My Day includes Today's Tasks, one date and one timeline time marker.
- Use existing shadcn primitives, TanStack Table where consumed, selected font/assets and explicit package exports. Fix shared CSS conflicts rather than adding page-specific overrides.
- Fake identities and data remain an implementation detail, without demo/test labels in ordinary product screens. Their access simulation must never be reported as real authorisation.

## Contextual Record Shell — Approved 3 December 2026

This supersedes the earlier content-owned record heading/horizontal-record-section navigation. Keep one reusable application shell with global-list and contextual-record modes. Organisation/clinic selectors and the bottom account menu remain in the same sidebar. Opening a record replaces its menu with permission-filtered record sections, a Main Navigation switch first, then a compact Back link to the originating directory (full destination in its tooltip). Local switching reveals global navigation without leaving or discarding the record form; following a link still uses the existing unsaved-change guard. Sidebar resizing, icon collapse, mobile drawer and focus behaviour remain shared.

The top bar owns a clickable directory > dynamic record name > current section breadcrumb, with one accessible H1 for the same context. Patient Information repeats the patient name with a compact registration-state icon; Registered is a green check with a hover/focus/tap label, not an identity-verification claim. Other and unknown registration states must not show a success check. No repeated content breadcrumb, record heading or horizontal row of the same record sections. Record actions and the labelled Actions/reference-copy menu use a shared shell header slot, with a mobile overflow alternative. Content retains actual record fields and small local tabs such as Current/History. Unknown/unavailable records must not expose a previous record's name or sidebar. Record names must follow existing scope and display rules, including provisional identity descriptions; generated IDs do not become headings. Application header state must be derived from the current route/workspace and owning record, not a stale effect from a previous child page. Browser-tab titles retain the framework-owned page-type metadata; the contextual record name lives in the application top bar. Putting patient names into browser history/tab metadata requires a separate real-data privacy decision.

Page metadata declares each record family's owner, dynamic parameter, directory and ordered section keys. Existing section titles, route builders and declared display permissions remain the source of truth. Shared UI owns shell geometry and heading placement. Domain adapters own record lookup and availability. Begin with Patient and Hospital Stay as two real consumers, then expand record-family configuration incrementally; never build a bespoke shell per entity.

Canonical resource routing follows `patients/page.tsx` (directory), `patients/new/page.tsx` (capture), `patients/[patient]/page.tsx` (overview), `patients/[patient]/edit/page.tsx` and named section routes such as documents/appointments. Existing `/patients/{reference}/detail` links redirect to the canonical overview. Dynamic parameter folder names describe the entity and do not change URL values. Keep database references and existing records unchanged. Further family route conversion is bounded and keeps old links working.

Acceptance: direct/deep links and refresh; back/forward; active section and contextual title; permission-filtered sections; patient-to-patient navigation; unknown/provisional records; clinic/account changes without old-name leakage; Main Navigation/return; edit draft retention and guarded links; sidebar resize/collapse; keyboard and mobile drawer focus/overflow; one contextual H1 and no repeated record breadcrumbs. Keep existing local form/workflow behaviour, global queue headings and all real integrations deferred. Vercel's [published sidebar redesign](https://vercel.com/changelog/new-dashboard-navigation-available) and Cloudflare's [account/zone navigation](https://developers.cloudflare.com/fundamentals/concepts/accounts-and-zones/) are reference patterns, not claimed logged-in dashboard audits or copied healthcare models.

## 2. Controlled Reset

No broad deletion is part of preparing this plan. Before replacement, inventory both tracked and untracked UI work, preserve an exact recoverable Git checkpoint under the applicable account rules, and confirm that no secrets or real records enter it. Do not run reset/clean commands against the working tree or delete other contributors' changes. Replace incrementally in the existing app; do not keep two competing shells as the final architecture.

| Existing material | Treatment before replacement |
| --- | --- |
| Research, dictionaries, physical specifications, migration history and proofs | Preserve; not UI-reset targets |
| Workspace manifests, pins, boundary checks and scripts | Retain and verify; isolate build/dev artifacts where necessary |
| Upstream shadcn primitives, provenance and licences | Retain; audit existing adaptations and actual rendered output |
| Approved design boards, source-backed assets, Inter font and licence | Preserve and reference; original generated font identity remains unknown |
| `config/navigation.ts` and `config/icons.ts` | Evolve into the typed page/icon contracts, avoiding a second registry |
| Login, My Day and shell feature composition plus app CSS | Replacement candidates after reference/state inventory; accepted behaviour remains a requirement |
| Fake session/context code and inline records | Inspect and move behind typed local adapters where useful; no fake production-auth contract |
| Screenshots, reports and old acceptance notes | Preserve as historical evidence; mark superseded baselines clearly |
| Unused utility pane or obsolete selectors | Remove only after proving references/consumers are gone; no premature shared-package purge |

U0 produces an exact path-level keep/change/remove manifest and recoverable checkpoint reference. This table is a policy, not an assertion that every candidate can be deleted safely.

## 3. Ownership And Interfaces

Follow [repository boundaries](../architecture/repository-structure.md#shared-page-and-shell-implementation-boundary) and the [page/sidebar contract](../applications/navigation-and-page-catalogue.md#current-page-and-shell-foundation-contract). Do not create packages with no consumer.

The [UI composition architecture](../architecture/repository-structure.md#ui-composition-and-reference-architecture) now makes reference roles explicit: shadcn is the primary primitive source; TanStack Table is the selected table-behaviour direction; Airtable informs chips and view interactions; `jayantgoyal` is one package/sidebar reference among other relevant sources. None is a wholesale application template. Compare concrete alternatives when the chosen approach leaves a real gap, and record the resulting decision/proof in the existing owners.

| Boundary | Owner / contract |
| --- | --- |
| Page identity | `apps/care/web/src/config/navigation.ts`: typed keys, paths/builders, parents, titles, icon references, layout and declared display capabilities |
| Thin framework routes | `apps/care/web/src/app/`: resolve route input and compose the owning feature, including loading/error/not-found boundaries |
| Shared appearance and interaction | `packages/web/ui`: tokens, shadcn primitives, shell/sidebar, page layout/header and consumed form/table/state compositions |
| Domain screen | `apps/care/web/src/features/<domain>`: domain-specific fields, actions and presentation; no copied shell or new token palette |
| Public values/projections | Existing `packages/contracts/care` and `packages/platform/values`: safe DTO/value contracts; additions map to canonical owners rather than forcing a database change |
| Local data | App-local fixture repository and adapters, with separate scenario data and explicit reset/version policy; no direct fixture imports inside shared UI |
| Real integration later | Server/session/domain/provider adapters implement the same approved read/action contract; credentials, internal roles and privileged clients never enter browser components |
| Navigation preferences | Validated versioned width/group/view preferences, separate from record data, scope and permissions |

Page metadata stays declarative: it must not import every feature or contain arbitrary executable callbacks. Features provide action handlers through typed slots. Bounded variants govern density/width/state; one universal component with unrelated boolean flags is not the goal.

For local persistence, distinguish committed records from unsaved drafts. Include fixture version, context namespace, deterministic clock and public-reference allocation. Persist committed fictional changes across navigation/reload; define migration-or-reset behaviour when the fixture version changes. No hidden reset button in ordinary product UI. A development-only reset must be deliberate and cannot target hosted data.

## 4. Ordered Work Packages

Each package has one owner, Codex. The checklist records actual status. Do not start the next dependent package with unresolved structural or material visual findings; independent documentation can continue. No duration or completion percentage is inferred from page count.

### U0 — Baseline, Inventory And Recovery

Depends on: this plan and existing workspace state.

1. Inventory current files, routes, shared consumers, screenshots, pins and running processes. Record existing failures separately from introduced failures.
2. Produce the path-level replacement manifest and recoverable checkpoint; preserve untracked assets.
3. Record reference precedence: latest user instruction, accepted design board, then documented variants. Use the existing entry/setup and patient-access boards; capture their exact crop/viewport before comparison.
4. Inventory screens by implemented behaviour, partial UI and placeholder status. A sidebar destination does not count as a finished screen.
5. Validate dev/build output separation, cache policy and reproducible startup. Never reuse an unexplained stale render as visual proof.

Exit: recoverable baseline; source/built evidence identified; local startup is reproducible; no product/database deletion. Proof: manifest, checkpoint reference and actual command results in the existing engineering evidence owner.

### U1 — Visual Tokens And Component Reference

Depends on: U0.

1. Consolidate colour roles, font roles, spacing, radii, borders, focus rings, shadows and density. Separate control borders from layout dividers.
2. Verify the selected font is loaded and the semantic icon map renders the intended size/stroke. Resolve Button SVG sizing and CSS-layer precedence centrally.
3. Build a development-only component reference within the existing app using real exports: button/input/select/checkbox, badges, cards, menus, Sheet, tooltips and consumed date controls.
4. Show normal/hover/focus/disabled/loading/error/long-text states. Static disabled actions must not pretend to save.
5. Measure computed styles and compare one limited source-backed scene; remove obsolete overrides after consumer checks.
6. Inventory installed versus missing upstream primitives and actual consumers. Compare read-only badges, editable select chips and removable filter chips side by side; preserve their different semantics. Latest user refinement requires short single-line badge labels, rectangular filter/selection controls and a searchable selectable View Options picker; use the shared upstream-based composition rather than inserting an input into an action menu. Add only the upstream pieces needed by this phase or its immediate consumer, with compatible pins and provenance.

Exit: one coherent component set, documented variants, keyboard focus and consistent physical dimensions. No new visual language chosen without showing the comparison. The reference is not in normal sidebar navigation and must be excluded/disabled outside local development.

### U2 — Typed Registry And Application Shell

Depends on: U1.

1. Extend the current registry with typed route builders, parent/breadcrumb identity, icon keys, grouping/order, layout, delivery state and visibility requirements. Detail/edit routes are not automatically sidebar entries.
2. Implement the shared provider/frame/page-layout boundaries; app shell supplies current context and permitted destinations.
3. Implement expanded/icon/mobile sidebar states, nested active ancestors, pointer resizing with cancellation, keyboard width control/reset, validated preference persistence and safe initial render.
4. Keep account/context controls usable at min/max/collapsed widths. Ensure overlays fit the viewport and long names truncate accessibly.
5. Add top-bar search/bell and page-title composition; search explicitly covers available pages until record search exists. Do not invent a live feed.
6. On context change, handle unsaved work, clear stale selections/results/overlays and define fallback routing for unavailable pages.

Exit: login plus shell work for clinic/hospital and representative simulated duties, including direct URLs, nested pages, refresh and sign-out. No cross-context records or duplicated title sources. Reference width bounds remain proposals until verified in this package.

### U3 — Reusable Page Patterns

Depends on: U2.

**Additional reference — Airtable, 1 December 2026:** Jayant suggested its badges/chips and tables. Its official [view guide](https://support.airtable.com/articles/5189551686-getting-started-with-airtable-views), [single-select guide](https://support.airtable.com/articles/1905277605-Single-select-fields-in-Airtable), [grouping guide](https://support.airtable.com/articles/7361540623-Grouping-records-in-Airtable) and [record-colouring guide](https://support.airtable.com/articles/9047816169-Record-coloring-in-Airtable) describe useful reference patterns: compact colour-labelled selections, configurable columns/row heights, filtering/sorting/grouping and saved view configurations. Documentation review is not a completed visual audit or acceptance of the whole Airtable interaction model. Compare these patterns in U3 using shadcn compositions and TanStack Table; Airtable is a design reference, not a selected dependency. Distinguish read-only status badges, editable selection chips and removable filter chips. Keep labels legible without relying on colour; inline edits and shared saved-view changes require explicit action/access semantics. No arbitrary spreadsheet-style editing of signed clinical or financial facts.

| Pattern | Required proof before domain reuse |
| --- | --- |
| Dashboard / My Day | Summary cards, schedule/work section and Today's Tasks; one date; meaningful empty state; cards link to a defined filtered view only when that view exists |
| Directory / queue | TanStack Table, search/filter side sheet, semantic chips, sorting, column visibility, page size, pagination and filtered totals. Grouping only where the work requires it; reset and loading behaviour defined |
| Detail | Record identity, summary, related records and contextual actions; sections preserve their domain owners; no forced common tab set |
| Create / edit | Required and conditional fields, unknown values, errors, dirty navigation, save/cancel/loading/conflict states and accessible labels |
| Worklist / action review | Consistent selection, relevant next action, evidence and confirmation; bulk actions only with defined semantics and partial-failure feedback |

Native form event contract (verified 4 December): controlled native inputs use the established onInput capture pattern. Submission must preserve the actual entered value after blur and after changing another field. For civil dates, verify the displayed date against the saved record without host-timezone conversion; partial/unknown values retain their existing domain rules. Browser checks must exercise value entry and subsequent save, rather than accepting a changed DOM value as evidence that component state committed it. Reuse the existing shared Input and form compositions; a new date library or duplicate field wrapper is not justified by this event-capture correction.

Build one realistic example per consumed pattern, rather than an empty generic component for every possible pattern. Separate display preferences from server business options; preference capability does not make statuses or permission policy user-editable.

U3 table delivery includes: explicit row identity; a controlled filter/sort/page/column/density contract; defined filtered totals; empty/error/loading state; a user-visible reset for view changes; and persistence with clear personal versus shared ownership. Compare an Airtable-like grouped example only when grouping is meaningful, and test that its totals are not merely page totals labelled as complete. Keep signed/financial cells read-only unless a specific approved action exists. At U6, map these view/query contracts to server capabilities so U7 does not replace pagination or security with whole-dataset browser filtering.

U3 evidence must show a compact default table, filter Sheet open, column menu, sorted state, optional grouped state, pagination/page-size controls, long badge labels and keyboard focus. Record which controls are functional, which are deliberately absent and why. Source inspection alone does not pass this gate; use actual built screenshots and a black-box interaction run.

Exit: the patterns reuse shared components and deterministic adapters; loading/error/empty/narrow states are exercised. No independent CSS system per pattern.

### U4 — First Connected Clinic Journey

Depends on: U3. Existing [first-flow specification](../applications/first-flow-ui-specification.md) owns exact fields/routes/actions and exceptions.

1. Accepted fake sign-in → primary clinic → My Day.
2. Search for a patient → reuse existing registration or register a new patient → open detail.
3. Book/change/cancel an appointment, preserving the original context; separately support a walk-in without fabricating a booking.
4. Check in and route today's attendance → doctor sees it in the worklist → starts consultation.
5. Enter manual history/findings/assessment/instructions and document metadata; save draft → review the saved version → sign that version.
6. Show follow-up instructions and later correction/addendum as distinct from silently editing signed history. AI remains optional/deferred, not required to complete the manual path.

Fixtures must test unknown DOB/age context, absent phone, shared family contact, possible duplicate, returning walk-in, reschedule, no-show uncertainty, late save response and cancelled navigation. Do not invent new clinical or consent policy to fill a UI gap.

Exit: the same patient, attendance and consultation connect throughout; reload preserves committed fictional changes; repeated save does not create another record; signed content is not silently overwritten. Review the journey as reception and doctor separately. Local timestamps and dates use the selected value contracts, not host-timezone guesses.

### U5 — Hospital Configuration And Cross-Domain UI Proof

Depends on: U4. This is a bounded second journey, not every hospital specialty.

Exercise one hospital patient through admission recommendation, actual stay, ward/bed assignment and move, nursing work, an investigation request/result, medicine order versus supply/administration, discharge summary versus physical departure, and bill/collection presentation. Model source facts and actual events separately; no payment-before-care/exit rule. Test one pending report after departure and one cancelled item without cancelling the whole request.

Use scoped fictional people and records; where a domain screen is not built, its action remains unavailable and its status is honestly tracked. A polished link to Coming Soon is not completion of this journey. Keep diagnostics, pharmacy and finance records owned by their respective features while linking them from the patient.

Exit: clinic shell/patterns support hospital work without a separate shell, forced department hierarchy or duplicate patient copy. All enabled actions in this bounded journey work locally. Material domain ambiguities go back to their canonical docs.

### U6 — Remaining Page Coverage And Integration Readiness

Depends on: U5. Use the existing full page catalogue, not a new collection of speculative screens.

Reconcile patients/appointments/clinical work; wards/nursing/procedures; lab/imaging; pharmacy/stock; billing/collections/receivables; medical records/requests; workforce/operations; directories/onboarding; administration/access; dashboards/reports/insights. For each destination record its shared pattern, owning feature, prerequisite records, enabled actions, fixture scenario and integration readiness. Keep unsupported destinations Coming Soon, with a missing-work entry.

Dashboard/report definitions must specify scope, time basis, numerator/denominator where applicable, source records, freshness and drill-through filters. Do not generate impressive numbers without a reproducible fixture calculation. AI Insights remain distinct from verified operational metrics.

Before backend work, prioritise a bounded integration slice: U4 first, U5 next, then domain expansions in dependency order. We do not need every future page polished before beginning integration, and we do not call the whole platform complete after these two journeys. U6 identifies the remaining backlog explicitly.

Exit: no orphan enabled screen/action; first integration slice has approved DTO/action/file/time/access mappings and no unresolved representational gap. Visual acceptance and real access correctness remain separate milestones.

### U7 — Real API And Database Integration

Depends on: U4 visual/local-functional acceptance and U6 integration mapping for that slice; U5 can remain local while the clinic slice integrates.

Replace local adapters one domain at a time with real server reads/commands, sessions, scoped field projections and file broker operations. Reuse existing backend/data contracts and Drizzle history. Check actual database state independently: preserve local/hosted structural evidence, identify remaining bootstrap/guard/positive-access work, and do not assume table presence proves readiness.

Verify cross-clinic and field access, current session, revocation, validation, transactions, concurrent edits, retry/idempotency, pagination/filter semantics, file failures, safe errors and audit attribution. No service credential enters client code. Require successful migration review/local replay if a newly justified schema change is needed; this UI plan does not itself authorise new hosted mutations.

Exit: the selected journey works against the real local backend, including deny/failure paths. Fake login and fixture adapters cannot accidentally serve as the real authenticated path. Record local and hosted proof separately. No hosting or live external submissions.

### U8 — Expansion And Local Readiness

Depends on: each domain's accepted UI contract and corresponding U7 integration.

Expand by completed domains rather than all-UI then all-backend indefinitely. Re-run integrated journeys, accessible keyboard/focus/zoom checks, realistic list performance, date/decimal semantics, file handling and recovery. Audit package boundaries, unwanted duplication and stale placeholders. Reconcile the platform coverage matrix with actual implementation before reporting remaining work.

Exit: each selected release-scope journey has design, behaviour, integration and failure proof. Application hosting and a real pilot remain a separate deferred phase with their own entry decision.

## 5. Verification And Proof Ledger

| Acceptance area | Required evidence |
| --- | --- |
| Route/config correctness | Unit cases for unique keys/patterns, encoded parameters, parent/active matching, availability and separate all/any visibility rules |
| Component consistency | Computed font/icon/border dimensions plus reference page screenshots; keyboard/disabled/loading states |
| Sidebar | Browser proof at proposed min/default/max widths, collapsed and narrow; drag/cancel/reset, keyboard, reload, nested navigation, long names and account bounds |
| Local journey | Black-box browser actions from login through saved/signed records; refresh/retry/dirty-navigation and cross-context negative cases |
| Visual fidelity | Source-left/built-right with source crop, viewport, scope, fixed date/data and open states recorded; intentional differences listed |
| Regression | Deterministic browser screenshots for login/shell/patterns/journey checkpoints; inspect diffs before accepting any baseline update |
| Architecture | Existing catalogue/boundary checks, relevant unit/type/lint/build checks and review of changed shared consumers |
| API/database later | Contract and actual restricted-role integration tests, deny paths, concurrency/replay, audit and fixture-to-real parity |

Use desktop 1280×720 and a larger desktop plus narrow 390px as initial scenarios; test intermediate sidebar breakpoints and browser zoom too. Device emulation does not equal native-app testing. New browser tooling is selected/validated in implementation, not claimed installed by this plan.

Each completed task records: ID, changed paths, environment/command, exact scope/fixture, expected versus observed result, screenshot/report path, remaining limitations and decision references. Current evidence lives in `docs/engineering/`; visual results in `docs/engineering/design-qa.md`; only the checklist owns task status. Never overwrite historical source boards or turn a failed baseline into a pass by silently updating expected images.

## 6. Review Gates And Stop Conditions

Codex self-audits before presenting a phase: inspect every relevant source board, compare actual screenshots, review changed code/shared consumers and run black-box failure cases. A separate reviewer is useful later but is not required to spawn agents without authorisation. Routine matching work continues without repeated permission prompts. Ask Jayant only for unresolved material product/visual choices; the review packet shows a concrete built result, intentional differences and remaining issues.

Block dependent work for a lost baseline, secret/real-data exposure, inconsistent accepted references, unresolved data ownership/clinical/financial authority, broken shared behaviour, or a failed visual/functional invariant. Preserve work, explain the issue and continue only independent tasks. Do not weaken tests, invent policy or connect real data to bypass a gap.

**Current execution entry:** the later user-authorised reset is complete and the app is blank. Retain the shared approved building blocks; resume U1 in small pieces before the shared shell, without restoring the old app screens or creating more business pages automatically. The original plan-writing increment did not execute deletion; the later reset has its own explicit instruction and proof above.

## Local Versioned Record Command Reuse — 2 December

Engagement, site-responsibility and workforce attendance owners now consume `features/local/record-store.ts` for browser persistence, duty-before-replay checks, canonical save receipts, scope-preserving row replacement and next-record numbering. Owners retain field/source schemas, exact dependency snapshots, site rules and immutable-version checks; presentation uses existing shared configured fields, searchable shadcn controls, semantic record lists and date-only formatting. Existing storage keys, record shapes and receipt signatures are preserved. This is a fictional browser adapter, not an API or real authorisation contract. Finance's source-work store remains separate because its source-event sequence semantics differ; do not force unrelated counters or histories through a record-only abstraction.

Linen and waste quantity observations share `@rikuj/care-contracts/source-quantity-view`: optional exact source number/unit, explicit quantity-basis context and same-unit comparison. Owners determine item/consignment scope, current correction lineage, comparable observations and human labels. Counts, mass, stock availability, quality, custody and regulatory/clinical decisions remain separate.

## Domain Page Metadata Behind One Registry — 2 December

`apps/care/web/src/config/navigation.ts` is the 64-line public facade for the application title, ordered sidebar groups and composition of 17 declarative domain owners in `config/pages/`. Keep page keys, paths, titles, parent/breadcrumb, module, capability and navigation metadata in their relevant domain owner. Consumers continue to import the same `pageRegistry`; page components and thin Next.js routes do not duplicate route strings. Domain metadata imports the shared `PageDefinition` type and contains no stores, React components, data fetching or credentials.

The shared `composePageDefinitions` helper rejects duplicate keys across domain files. `createPageRegistry` still validates paths, ambiguous route shapes, parameter names, parents and cycles. Composition preserves literal page keys and required path parameters; negative type-contract checks cover both ordinary and composed definitions.

One-time extraction proof compared all 220 mounted definitions, all generated route matches, per-group sidebar ordering and nearest active owner across seven fake account/site contexts. All were retained. Declaration/cross-group enumeration is now grouped by domain; that raw enumeration order is not promised as the sidebar order. These are mounted route definitions, not 220 completed platform modules or proof that the wider research catalogue is done. The [parity receipt](../engineering/evidence/ui-rebuild/domain-page-registry-parity.json) and [browser plan-route check](../engineering/evidence/ui-rebuild/expansion-domain-registry-plan-route.jpg) preserve the evidence.

Suggested ownership for later increments:

- `config/pages/<domain>.ts`: declarative page/navigation/access-display metadata.
- `features/<domain>/`: feature presentation, local adapter and source-scope logic; reusable app-local interactions stay in `features/local/`.
- `app/(workspace)/<domain>/.../page.tsx`: thin route composition and metadata.
- `packages/contracts/care`: reusable input/view/source contracts, without browser or persistence dependencies.
- `packages/web/ui`: shared visual components and typed registry primitives, without feature stores.
- `packages/platform/values`: domain-neutral exact decimal, civil-date/instant and version-history values.

Real access enforcement, APIs/database integration and hosting remain separate deferred work.

## Identifier Presentation Refinement — 2 December 2026

Apply the [current public-reference presentation](../platform/data/public-identifiers.md#current-ui-presentation--2-december-2026) before continuing unfinished pages. Shared table visibility and detail Reference controls own the behaviour; domain owners provide readable labels and preserve exact link destinations. Public IDs are retained for URLs, search and optional lookup, with source/operational references kept distinct. A hidden first ID column must not remove the only record-opening action. Scope, persisted records, versions and database/API contracts stay unchanged.
