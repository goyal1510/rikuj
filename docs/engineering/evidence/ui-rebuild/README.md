# Staff UI Evidence Index

Current acceptance is owned by [Staff UI Completion And Remaining Work](../../../product/staff-ui-status.md). The dated milestones below retain their original proof and limits; their old next-step/status wording does not override that current owner.

Date: 1 December 2026. U0 is complete; U1 is in progress. This is scoped engineering proof, not acceptance of the complete app or a final shell visual pass. The [execution plan](../../../product/ui-rebuild-execution-plan.md) owns scope and [checklist](../../../product/implementation-checklist.md#foundation-repair-before-more-pages) owns task status.

## Recovery And Exact Replacement Inventory

[Checkpoint receipt](recovery-checkpoint.json) names all 46 pre-change modified/untracked paths and the local Git recovery ref `refs/checkpoints/ui-foundation-2026-12-01`, commit `35b111d5d4d395a99041a387b8afef0f97d0f4b4`. The checkpoint uses a temporary index and a separate local ref; main, the working index and working files were not reset or switched, and nothing was pushed. It covers nonignored repository content, including untracked assets; ignored credentials/build output are deliberately excluded. It is a recovery snapshot, not a reviewed release. Inspect a path through `git show refs/checkpoints/ui-foundation-2026-12-01:<path>`; do not reset the working tree to recover one file.

| Exact path / family | Disposition |
| --- | --- |
| `drizzle/`, `supabase/`, `packages/integrations/database/` and database specifications | Keep unchanged by this UI increment |
| Root/package manifests, lockfile and quality scripts | Keep; no new library/dependency installation |
| `.gitignore`, `turbo.json`, `apps/care/web/next.config.ts`, `apps/care/web/tsconfig.json` | Adapt build ownership: dev `.next/dev`, production `.next-build`, production-only Turbo outputs |
| `packages/web/ui/src/components/button.tsx`, `badge.tsx`, `select.tsx`, `dropdown-menu.tsx`, `sheet.tsx`, `input.tsx`, `card.tsx`, `skeleton.tsx`, `tooltip.tsx` | Retain upstream primitives; use actual exports in the reference. Existing local adaptations remain visible in provenance |
| `packages/web/ui/src/components/icon.tsx`, `packages/web/ui/src/styles.css` | Adapt centrally: explicit physical size classes and shared type/control/chip tokens |
| `packages/web/ui/src/components/chips.tsx` | Add shared Badge/Button/Select compositions; no domain status machine |
| `packages/web/ui/package.json`, `upstream.json` | Extend explicit export/provenance; no hidden private imports |
| `packages/web/ui/src/components/sidebar.tsx`, `application-user-menu.tsx` | Retain pending U2 shared state/resize/frame work; do not copy a second sidebar |
| `apps/care/web/src/config/navigation.ts`, `icons.ts` | Keep as registry owners; typed registry expansion remains U2 |
| `apps/care/web/src/features/shell/workspace-shell.tsx`, `workspace-search.tsx`, `workspace-notifications.tsx`, `workspace-context.ts` | Retain behaviour until U2 replacement/assembly; no new patient data access |
| `apps/care/web/src/features/auth/sign-in-form.tsx`, `context-selection.tsx`, `ui-session.ts` | Preserve accepted local sign-in/context behaviour; no real Auth commissioning |
| `apps/care/web/src/features/day/my-day.tsx`, `features/shell/planned-page.tsx` | Retain baseline; replace composition through later shared page patterns, not another isolated redesign |
| `apps/care/web/src/app/globals.css`, `layout.tsx` | Retain selected font loading; start token consumption without deleting all entry/shell styles before replacements exist |
| `apps/care/web/src/features/foundation/component-reference.tsx`, `src/app/dev/ui/page.tsx` | Add local-only diagnostic consumer; no normal sidebar entry; production request returns 404 |
| `apps/care/web/public/fonts/` and existing brand assets | Keep licensed/source-backed assets |
| `packages/web/ui/src/components/utility-panel.tsx` | No active consumer added; remains deferred, not silently restored |
| Existing route entry files, research/source boards, unit tests and evidence | Preserve; no bulk scaffold/removal. Obsolete code is removed only when replacement consumers are verified |

## Witnessed Baseline And U1 Checks

- Before any U1 edit: [login](u0-login-before.jpg), [My Day](u0-my-day-before.jpg), 1280×720 CSS viewport. Local fictional doctor, Jaipur Clinic, 1 December 2026. Browser measured one H1, border rgb(182,192,159), bell 16px despite requested 20px.
- Local reference: `http://127.0.0.1:3191/dev/ui`; [desktop](u1-components-desktop.jpg), [390px narrow](u1-components-narrow.jpg), [open Sheet](u1-filter-sheet.jpg). It is a diagnostic workbench, not a new product design board or live patient form.
- Clicked Working Clinic Select and chose Jaipur Hospital; clicked removable Waiting chip and observed Restore Filter; clicked reference Save Changes and observed Saved/Changes Saved. Reference Save is local component state only, not persisted patient data.
- Opened Filters Sheet; Escape closed it and restored focus to Filters. Opened View Options, clicked Clear Filters, observed Restore Filter; disabled Shared View remained unavailable.
- Measured notification icon at 20px in reference and actual My Day; icon-scale row measured exactly 10/14/16/20px. Outline border rgb(182,192,159). At 390px, document width was 390px; long badge wrapped to 256×42px. No horizontal overflow.
- Verified My Day hospital context reports 8 waiting/3 pending reviews, content H1 28px, title/tasks present, no right utilities. Notifications opens No Notifications without invented unread state. No captured browser warnings/errors in these checks.
- Dev server remained reachable after production build. Actual HTTP checks: dev reference 200, production reference 404, production login 200. Temporary production server stopped after checks. No hosted service contacted.
- Technical proof: catalogue/boundaries pass, typecheck/lint pass, 27 unit tests pass, production build passes. `next-env.d.ts` is framework-generated and follows generated type paths; tsconfig includes both output trees. No claim of comprehensive accessibility or all-role workflow proof.

## Visual Review And Remaining Gates

[Source-left/current-right comparison](u1-source-built-comparison.jpg) uses the existing 1280×720 source crop (it contains 109px bottom canvas), versus actual 1280×720 hospital capture. Original source date is 30 November; built fixture date is 1 December. User-approved overrides intentionally remove right utilities/top avatar and duplicate date/subtitle; account is in sidebar and task actions remain disabled. These must not be reported as accidental omissions.

Remaining U1 work: complete the consumed component/state inventory, hover/focus/reduced-motion checks and consistency across existing consumers before accepting U1 as complete. U2 still owns sidebar resizing/state and shared page assembly; U3 owns the rich table. The current reference does not install TanStack Table or prove those later controls. The shared badge theme is presentation, not database-backed status configuration. Whole-app design QA remains blocked until the corresponding rebuild gates, rather than relabelling historical screenshots as a pass.

## U1 Follow-Up — Compact Badges And Searchable Pickers

The first U1 screenshots above are retained as history. Jayant rejected the sentence-length badge and pill-shaped selection/filter controls. Current evidence: [revised controls](u1-refined-controls.jpg), [filtered/selected View Options](u1-search-select.jpg), [narrow open picker](u1-search-select-narrow.jpg).

Implemented: Document Needed replaces the long sentence; semantic badges are bounded/single-line with full accessible text. Selection/filter controls use a 6px rectangular corner radius; clinic selection uses the white outlined surface. The duplicate visible clinic label was removed. `SearchablePicker` composes shadcn Command and Popover for single/multiple selection; it is shared by clinic selection and View Options. The reference demonstrates selectable display options, not an actual table or persisted saved view.

Witnessed: type attendance → one result; Enter selects Last Attendance and a second Enter deselects it while staying open; no-match query displays No Results Found; Escape restores focus to View Options. Search jaipur → Enter selects Jaipur Hospital and closes the single picker. At 390px, scroll width stays 390 and popup edges are 49–305px; badge height is 24px and control radii are 6px. Browser error/warning capture empty. New dependency cmdk1.1.1 has compatible published React18/19 peers, an exact consumed catalogue pin and lockfile entry. Official registry source hashes/adaptations are recorded in shared UI provenance; unused CommandDialog is omitted rather than importing an unconsumed dialog family.

Technical follow-up found that the boundary scanner had not excluded `.next-build` after output isolation. Its exclusion is now explicit, with a regression fixture proving generated output is ignored while opaque imports in authored source still fail. Boundary/catalogue/type/lint/build checks pass; 28 unit tests pass. No database, Auth or hosting changes. U1 remains in progress for the broader component consistency gate; this scoped refinement is verified.

## User-Authorised App UI Reset

On 1 December 2026 Jayant requested removal of the entire current UI to rebuild one piece at a time. [Exact reset receipt](ui-reset-receipt.json) lists 59 removed app/UI-test files and two replaced files. A new local checkpoint preserves the latest pre-reset working state, including the accepted compact searchable controls: `refs/checkpoints/ui-reset-2026-12-01`, commit `695172ea5854ead1e6959365642501b062cfe4c6`. The earlier U0 checkpoint is also retained. Neither changes main or publishes to GitHub.

Removed: all app `features/` and `config/`, workspace routes/layout, login/context/dev-reference routes, custom error screen, old app-specific CSS and the two tests exclusively exercising the removed navigation/fake-session code. Their historical proof above does not describe the current runtime. `format:ui` now targets existing app/shared component paths rather than deleted route files. Stopped the verified app dev process and discarded only its generated Next outputs before regenerating routes, so deleted screens/types cannot persist in cached output.

Retained: root metadata/font loader, minimal global shared style import, a blank root `main`, existing API health, shared shadcn/primitives/compositions/tokens, public brand/font assets, toolchain and backend/database/contracts/research/design evidence. No database or API behaviour changed.

Browser verification at `/`: zero visible text, forms, buttons or navigation; root `main` exists; no captured warnings/errors. `/dev/ui` is a framework404. [Blank-app screenshot](blank-app-after-reset.jpg). No new replacement screen was implemented. Full route/build/technical results are recorded in the current checklist/reset completion note; old UI-only test cases are removed with their deleted implementation rather than reported as still passing.

Reset final checks: build/typecheck/lint/boundary/catalogue/docs checks passed;20remaining unit tests pass in8files. Root200; login/My Day/patients/dev-reference404; health200. Production route map contains root, framework not-found and API health only. Database-related working paths show no changes.

## Registry And Shared Shell Foundation

1 December 2026: implemented the explicitly requested core shared application architecture, without restoring the removed application. Code ownership is in the [architecture contract](../../../architecture/repository-structure.md#implemented-registry-and-shell-contracts).

- Shared registry builds encoded static/record routes, matches static paths before parameters, rejects duplicate/ambiguous shapes and parent cycles, generates titles/breadcrumbs, and filters presentation by module/all/any capabilities and availability. Only blank root and dev shell are mounted in the app; dynamic patient paths exist in test fixtures only. Unsafe/missing values fail; unknown breadcrumb parameters leave labels unlinked. No records or sessions are loaded by metadata.
- Shared ApplicationShell/ApplicationHeader/ApplicationSidebarFrame/ApplicationSidebarTrigger compose existing shadcn primitives. PageLayout/PageHeader supply bounded width/density/action slots and exactly one content H1. Header title is compact text, not a second H1. Brand/context/nav/footer are slots, not hardcoded clinic/user data. The demonstration uses a text brand label, not a final logo treatment.
- Runtime unit checks:25passed, including5new contract cases covering encoding/injection boundaries, static precedence/malformed paths, missing breadcrumb parameters, combined display requirements and invalid hierarchy/patterns. Compile-time test command verifies unknown keys, wrong/missing parameter names and static-page parameter misuse fail. Existing quality CI runs `pnpm check`, which now includes `pnpm test:types`.
- Browser at1280×720: document title Shell Foundation | Rikuj, one main/one H1, zero nested mains, no horizontal overflow. Skip To Content moves focus to page-content. Upstream base collapse reached48px; final width/resizing/persistence are not implemented. [Desktop capture](registry-shell-desktop.jpg).
- At390×844: mobile Sheet opens/closes, no horizontal overflow. Initial check found focus returning to BODY after Escape; shared canonical trigger/ref focus correction now returns focus to the BUTTON with slot sidebar-trigger and label Toggle Sidebar. [Narrow capture](registry-shell-narrow.jpg). No captured warnings/errors. This is scoped interaction proof, not full accessibility certification.
- Root still displays zero visible text/buttons. Actual checks: dev root200, dev shell200, old login404; production root200, dev shell404, API health200. Development remained usable during isolated production build. Type/lint/build/catalogue/boundary/docs checks pass; no dependencies added and no database paths changed.

Remaining: full sidebar width/keyboard resize/preferences/nested groups and context/account content; shared action/query/view renderers; rich tables/forms; real access/API integration; visual approval of the actual rebuilt sidebar. No other business page or fake authentication was introduced. Historical component/reset screenshots above remain valid for their observation time only.


## Autonomous Local UI Goal — 2 December 2026

Authorised scope: U2–U6, fictional local records and fake profiles, with autonomous routine implementation and self-review. Real Auth, API/database connections, migrations, native applications, hosting, live actions and pushing are deferred. [Recovery receipt](goal-checkpoint.json) retains the goal-start snapshot in a local checkpoint ref; no main/index rewrite or push.

### Sidebar And Context

Implemented shared width/collapse preferences, pointer and keyboard resize, nested navigation, searchable organisation/facility selection, page search and bottom account menu. Local profile/site/module simulation is presentation only, not actual security. Page registry owns mounted paths, title, parent, grouping and declared display requirements. Coming Soon pages are real mounted destinations, not completed modules.

Witnessed desktop: resize200–360px by keyboard,208px increment,240px reset, pointer240→300px; width/collapse persist across reload. Collapsed group click expands; active ancestor opens; clinic→hospital exposes Hospital; switching hospital admission page to clinic safely returns My Day. At200px, bottom menu remains within sidebar. At390px mobile navigation closes after selecting a route and returns focus to trigger; no page overflow. [Desktop](goal-sidebar-desktop.jpg), [narrow](goal-sidebar-narrow.jpg). Pointer cancellation logic exists but was not separately browser exercised.

### Patient Table And Registration

Shared TanStack Table9.3.1 feature-based composition uses shadcn Table/Checkbox/Popover/Sheet/Command. Scope/user/page-specific view preferences include recognised visibility, sort, grouping, density and bounded10/20/50page size. Row selection is transient; shared views and API/manual pagination are deferred. Data remains a bounded local array.

Witnessed28North records with pagination/search, descending name sort, page selection, grouping and column visibility retained across reload. Filter Sheet remains open while selecting status and gender (fixed a keyed-subtree unmount); combined filters yielded4records. At390px the table scrolls internally without page overflow. Hydration gate prevents briefly rendering a default workspace or preferences. [Table](goal-patient-table.jpg), [narrow table](goal-patient-table-narrow.jpg).

Registration form/detail/edit reuse shared FormSection/FormField/FormActions/Tabs/Breadcrumbs and canonical person-field metadata. Missing name/identity produces linked error and focus. Registered Mira Sethi with reported age37, no invented DOB, related person Ravi Sethi for Appointment Contact; same record immediately visible without an appointment. Edited language and saw two revisions under the same patient ID, with actor/time retained. [History](goal-patient-history.jpg). Automated checks prove scoped reads, invalid org/site rejection, retry/payload mismatch, stale revision rejection, prior-value preservation and clearing removed optional values. This is a browser-local simulation, not multi-user atomic storage or production access enforcement. Name-match suggestions do not merge people. Unsaved drafts are separate from committed registrations; navigation/scope/beforeunload guards do not claim all browser-history interception.

Technical checkpoint:34unit tests passed, including registration/revision/scope and bounded table-preference cases. Earlier U2 type/lint/build passed; latest form changes await repeated type/lint/build checks before phase acceptance. Browser console checks were clean after dependency relinking; earlier transient missing-link errors remain historical. U3/U4 remain in progress; dashboard, appointments, documents, signed consultation and hospital work are not completed by this proof.


### Connected Clinic — Current Local Proof

The standalone account entry now chooses a fictional account and lands directly in its assigned primary clinic. It does not take a password or contact an identity service; no real login/security claim. Sidebar Sign Out returns to that entry. Profile-specific navigation is exercised separately from future enforcement.

Appointments preserve local date/time plus explicit Asia/Kolkata context. Browser review caught a native time-input mismatch; submit now reads displayed date/time controls, with input events updating the draft. Re-tested Asha's appointment10:00→11:30: current time11:30, original10:00 retained. Mira's appointment, check-in and routing are separate, linked records. Browser saw Routing Needed after check-in and Routed only after Route To Doctor. [Arrival](goal-arrival-routing.jpg). Automated tests cover confirm/change/cancel, stale revision, repeated check-in, cancelled booking and wrong duty/site. Slot capacity, request/preferences, no-show evidence, left-before-service and redirects remain explicit future work, not fabricated rules.

Switched through the normal account entry to Dr Nandini Rao. My Day showed2appointments,1waiting patient,29permitted local registrations and0unsigned notes, computed from the local stores. [My Day](goal-my-day.jpg). Started Mira from that routed attendance, saved manual note version1, reviewed that exact version, signed it, added reasoned version2addendum and signed it. Both original and addendum remain visible and read-only in [signed history](goal-signed-note-addendum.jpg). Signing creates no release, departure, bill or claim. Automated checks reject unsigned/empty/stale/wrong-doctor paths, signing an old draft, and overwriting signed text.

Documents reuse one patient/consultation panel. Local fictional binaries are in IndexedDB, metadata/provenance in a separate scoped store; allowed PDF/PNG/JPEG/text with5MB bound. Received does not mean clinically reviewed, scanned, shared or signed. Uploaded a fictional text attachment, reloaded, downloaded through the UI and compared its exact contents successfully. [Document](goal-patient-document.jpg). Production storage, antivirus, encryption/retention, signed URLs and actual file authority remain deferred; browser-local storage must never receive real records. Early transient package-link errors and image-sizing warnings are historical; brand proportions were corrected and await a fresh warning check.

Current technical checkpoint:39unit tests, typecheck and boundary checks passed before the latest document/brand refinement; repeated full checks pending. U4 is not yet accepted as a whole: narrow-screen clinical checks, cancelled navigation, cross-role direct-route checks, negative attachment feedback and reload proof remain to run. Hospital work and U6 mapping follow; no backend activation.

### Bounded Hospital — Current Local Proof

Hospital, diagnostics, pharmacy and finance own separate app-local repositories/projections. Framework routes are thin; clinical worklist/editor/review and hospital queue/detail/summary are split by responsibility. Shared controls, work cards, page/form/table layouts remain in `@rikuj/ui`. No app feature is copied into a shared primitive, and no new empty package is created.

At Jaipur Hospital, Sanjay Garg has one supplied admission recommendation. Recorded actual admission; allocatedGW-01 while actual occupancy stayed Not Recorded; separately recorded bed arrival. AllocatedGW-02 and separately recorded movement, preserving one stay and previousGW-01occupancy. Vacated bed needed cleaning, not automatic availability. [Movement](goal-hospital-movement.jpg). An initial deep-link test exposed a premature redirect before saved workspace hydration; fixed the redirect effect to wait for hydration and verified hospital direct-link/reload remains on that record.

Doctor recorded two investigation items, cancelled onlyB, and recorded a supplied fictional medication order. Nurse Kavita Menon entered her hospital primary context, recorded nursing receipt and separately recorded administration; missing supply metadata did not imply a missed administration or impose an invented supply-before-care policy. Operations later recorded the supply receipt independently. [Nursing](goal-hospital-nursing.jpg). These bounded facts do not implement prescribing, dispensing, dose checks, stock or medication safety protocols.

Doctor made a discharge decision, saved a summary explicitly noting pending investigationA, reviewed and signed version1. Operations loaded the bounded supplied financial presentation: bill₹12,000, patientportion₹4,000, employerportion₹8,000, collection₹5,000, application₹4,000, confirmedrefund₹1,000, patientremaining₹0, employerreceivable₹8,000, unapplied₹0. Integer-minor-unit checks prove the totals. [Finance](goal-hospital-finance.jpg). This is a fixture read-model of already assumed financial facts; it is not a real bill issue, approval, refund execution, ledger posting or bank reconciliation workflow.

Physical departure was separately recorded with the employer receivable and investigationA still pending. BedGW-02 went Cleaning Needed→Readiness Check Needed→Ready via two separate recorded actions. Operations recorded reportA receipt after departure; doctor then recorded review of that exact version. The entered review note mentions follow-up, but no separate accepted follow-up task/communication has been implemented or proved. Original signed summary remains unchanged. [Discharge history](goal-hospital-discharge-history.jpg). Automated checks also prove an amended report requires its own review and cannot backfill the original summary. Detailed local cleaning/readiness stages are scenario controls, not a universal hospital protocol.

At390px hospital detail has one main/oneH1 and document width390; [narrow](goal-hospital-narrow.jpg). Repeated type/lint checks pass after the page/repository split;43unit tests pass, including3hospital cases and attachment validation. Production build, complete regression/coverage reconciliation and remaining UI negative cases are still pending. Image-size warnings were found in browser logs and remain open until the intrinsic94×31asset correction is freshly checked. No migrations, backend connections, live actions, hosting or push.


### Final Scoped Regression And Handoff

The U2–U6local foundation goal is delivered within its fictional/local boundary. [Machine-readable verification](goal-verification.json) records commands, log hashes, HTTP checks and the remaining limits. Latest type/lint/build, exact catalogue pins, package boundaries, route compile checks and44unit tests in17files pass. Both documentation execution suites pass their static negative cases. The protected database/migration/configuration baseline has50files compared to the goal-start checkpoint with zero changes.

Additional witnessed checks: reception-only navigation; direct clinical URL returns to permitted My Day; wrong-clinic patient does not render its name; a returning walk-in creates another attendance on the same patient without creating another booking. A later consultation can start on that separate attendance without a blanket one-patient-per-day limit. My Day keeps a started consultation with no note visible as Write The Consultation Note, rather than losing it merely because it started.

Registration showed possible existing-name suggestions; unknown-name registration saved as Provisional without inventingDOB/age/phone. A futureDOB was rejected from the actual native date field. [Narrow registration](goal-registration-narrow.jpg) and [narrow editor](goal-note-editor-narrow.jpg) each have document width390 and oneH1. Cancelled dirty navigation retained the input. Two-window patient edits rejected the competing save and Load Current Record explicitly discarded the unsaved edit and recovered the committed revision. Payload changes now get a new local save reference while unchanged retries retain theirs; no database-grade cross-window atomicity is claimed. Clinical/summary conflicts have the same explicit discard/reload recovery affordance, with their command invariants unit tested.

Unsupported binary upload produced an inline format error and no received-document row. Successful attachment bytes were already verified after reload/download. Unsubmitted file selection now participates in the shared dirty-navigation guard and has Clear Selection. Final25-row control showed26table rows including header, matching the existing10/25/50API plan; the earlier20-row observation above is historical. Brand uses actual intrinsic94×31dimensions. A fresh window of browser logs spanning account entry/navigation/registration/clinical work had no warnings/errors; earlier module-link and image-sizing warnings are retained as historical observations.

Local production build was started only at127.0.0.1:3192, verified account entry→primary clinic→derived dashboard and patient table, with no captured warnings/errors, then stopped. Actual productionHTTP: login200, health200/no-store, dev-only shell404 and unknown page404. Development at3191remained available during/after build. [Final development preview](goal-final-my-day.jpg). Production preview used its own origin-local fixture state; no hosted application or external service was contacted.

The existing coverage owner now has all190rows with explicit states:17connected-local catalogue pages,13partial embedded portions,12ComingSoonpages,119unbuilt and29deferred audience destinations. These are coverage classifications, not a product completion percentage. Runtime registry also contains root, dev shell and added exact-note sign-review step. Catalogue `clinical.review` still means result review; runtime `clinical.signreview` deliberately has a distinct key. All190rows retain their canonical record/authority references, with feature/pattern/prerequisite/action/fixture/integration handoff in the same coverage document. U7real-session/backend/file enforcement and wider domain implementation remain deferred; exact image fidelity and comprehensive accessibility/security/clinical/financial acceptance remain open.


## Continuous UI Expansion — Directories And Offerings

2December2026: Jayant explicitly asked to continue the remaining staff pages. The broad UI expansion goal is active; the previous goal-completion/checkpoint describes only the foundation milestone. No backend/hosting activation.

Implemented finite directory kinds: facilities, professionals, services, tests, products, funding parties, partners and classifications. Central page registry remains the sole page-title/path owner; domain definitions own field/column labels. The same form-fields composition serves add/edit; shared scoped table preferences now have one app owner consumed by Patient Directory and all directories. New entry receipts prevent duplicate create on unchanged retry; stale edits and wrong scope/duty reject. Professional references remain supplied source context, not verified credentials. No directory edit changes actual fixture grants. Contact/source changes have changed-field history with actor/time. No full clinical/legal vocabulary or licensed file was imported.

Browser: facility list scoped toNorth; renamedNorthClinic→NorthClinicJaipur, supplied reception email, saw prior revision and reload persistence, and sidebar label updated under the same context. Professional missing-registration-source save rejected, then supplied-source reference saved without aVerifiedbadge. Newservice required fields linked/focused; savedExtendedReviewConsultation with effective2December. Product search returned one matching row; hidingManufacturer survived reload. All six additional catalogue tables were opened and their purpose-specific columns observed. Doctor could read the newservice and had noEditEntrycontrol; unknownkind returned unavailable. At390px directory detail has oneH1 and no page overflow. [Detail](expansion-directory-detail.jpg), [narrow](expansion-directory-narrow.jpg), [products](expansion-product-directory.jpg).

Separate service-offering configuration now owns service/doctor/clinic/effective-date association. Before configuration, ExtendedReviewConsultation was absent from appointment choices. Added its offering forDrNandiniRao, booked the existingMira at14:00 and saw the same patient/service/doctor and correct saved time. Deactivation preserved the existingConfirmedappointment while removing the offering from newbooking; reactivated it for continued local use. [Offering](expansion-service-offering.jpg), [appointment](expansion-configured-appointment.jpg), [narrow setup](expansion-setup-narrow.jpg). This is fake configuration, not a clinical grant, actual capacity/session check or verifiedcredential. Recorded arrivals remain facts; routing/service descriptions are not medical priority.

Technical checkpoint:50unit tests pass, including directory scope/revisions/creation receipts and offering date/applicability/history/retry cases. Type checks pass; lint's removed unused import is fixed and recheck/build follow below. Earlier clean browser windows cover directory controls. Transient missing-old-exportHMRerrors occurred while moving the service list; after both consumers were migrated, fresh reload/setup-sheet checks had no captured warnings/errors. Do not report the entire historical console as empty. Goal remainsactive; calendar, rates and remaining staff pages continue next.


### Continuous UI Expansion — Calendars, Rates And Patient Context

On 2 December 2026, continued the same active goal rather than treating the previous checkpoint as completion. No database, migrations, API/auth activation, hosting, external actions or push. Exact local fixtures retain their source uncertainty; this is UI/interaction proof only.

- Service sessions now have explicit civil start/end dates and times, an optional configured booking capacity and separate close/reopen history. Booking checks the selected offering/session and linked capacity; source appointments without that link remain visible and explicitly need session review, rather than guessed backfill. Browser created sessionSVR-SES-00000007, booked Asha asSVR-APT-00000006, rejected a second booking at capacity with input retained, closed/reopened without cancelling the existing booking. [Capacity](expansion-calendar-capacity.jpg).
- Rates show a supplied tariff and append immutable draft revisions. Browser saved version2 at exactly₹600.123456 and an unknown price, then reopened supplied version1 with₹500.00/₹800.00/₹300.00 unchanged. No publication, charge calculation, rounding or financial policy is inferred. Distinct source/price-unit bases can reference the same catalogue item; an exact repeated basis is rejected. [Earlier version](expansion-tariff-version.jpg), [narrow](expansion-tariff-narrow.jpg).
- Users And Access lists only accounts assigned to the selected site and derives visible pages from the existing registry/display capabilities. Reception's Clinical search returns no matching pages. This read-only presentation is not real IAM or an account/grant mutation workflow. Change audit projects recorded directory, session, tariff and appointment events in the selected scope; access/export events are explicitly not connected. During self-review corrected the session event label to interpret its saved **prior** closed value, preserving the existing history rather than rewriting it.
- Patient contextual routes now include people/contacts, appointments, clinical history and documents with one shared patient header/navigation and scope lookup. Asha's appointment page shows the sameAPT1/APT6 as scheduling. Mira's clinical page opens the originalCON1 signed note and signed addendum; a started note-less consultation remains visible. Contact corrections use the canonical registration form; attachments reuse the original file flow, not another metadata store. Empty patient history/documents are explicit. [Narrow patient context](expansion-patient-context-narrow.jpg).
- Tariff tests cover unknown versus zero price, exact six-place decimal preservation, history, unchanged retry, stale revision, site/duty rejection, conditional price units, period validation and distinct source bases. Latest local checks:56unit tests/22files, typecheck and lint pass. Final build/boundary/docs checks for this increment are recorded next after completion, not inferred from these results.

Remaining: configuration publication/approval, real authority and audit/storage enforcement, patient identifiers/funding/coordination/account and wider domain screens. The continuous goal stays active.


#### Source Reference And Registration Review Follow-Through

Added dedicated patient identifiers and Registration Review routes. Browser recorded Mira's Lakeside referenceLAB-2031 with its issuer/system/source context, flagged a spelling discrepancy and opened that exact issue from the review queue. Saved an attributed review note; the row became Review Note Recorded while the original flag, supplied number and patient particulars stayed unchanged. [Review](expansion-registration-review.jpg). Provisional/marked registrations and source flags are separate review items; a note is neither merge approval nor a corrected registration. Duplicate source numbers on different people/issuers are not automatically matched. Unit checks reject saving a review against changed source context and reject wrong-site/unauthorised actions; unchanged retries do not append copies.

Latest unit suite59tests/24files and lint/typecheck pass. Earlier expansion02 build and boundaries passed at640modules; subsequent reference/review additions require the next build gate. Narrow review queue measured390px document width and oneH1. Existing UI fields are finite local projections, not new physical database definitions or activated source verification/identity policy.


### Continuous UI Expansion — Documents, Funding And Coordination

Continued locally on2December. Document metadata has one feature owner, reused by the patient panel and new regular document queue/detail pages. Download checks scoped record/patient access and exact saved size/SHA-256 before returning binary content; missing/corrupt bytes preserve the received metadata and show an error. Browser opened Mira's existingDOC1 from the queue, downloaded the original and verified changing to the hospital makes the same document unavailable. Download operations are ignored after the owning page/scope changes. This is local fixture protection, not real auth, scanning or disclosure enforcement.

Sanjay's Patient Account reuses the same hospital financial component/source:₹12,000bill,₹4,000patientportion,₹8,000employerportion,₹5,000collection,₹4,000application,₹1,000confirmedrefund,₹0patientremaining,₹8,000employerreceivable,₹0unapplied. No new posting or inferred liability. [Narrow account](expansion-patient-account-narrow.jpg). Funding intake independently supports multiple supplied arrangements and immutable source revisions; source period is optional and its Through date explicitly inclusive. Browser saved employer referenceEMP-721, revised toEMP-722, reopened version1 and sawEMP-721 retained. Verification stays Not Recorded; no coverage order/active entitlement/approval or bill change is inferred. [Funding source version](expansion-funding-version.jpg).

Requests have exact patient and optional stay/own-consultation/document context. A recipient must be an existing fictional account assigned to the same site; attachment references must concern that same patient/site. Read/reply simulation is participant-scoped with the operations fixture's read oversight; it does not grant real source-chart access. Browser Anjali createdREQ1 for Sanjay/STY1 and assigned Kavita; signed into Kavita's own account, opened that same request in My Work and replied. Anjali closed it with a reason, then reopened it with a reason; all original messages persisted. Cross-site deep link was unavailable until the selected site was restored. My Day now includes assigned requests through the same personal-task component as My Work, correcting the stale No Pending Tasks state found during review. Reply does not automatically close a request or clear a clinical/financial blocker. No QA/work-round model added.

Shared searchable form controls now accept linked form IDs/error descriptions and expose visible labels. Empty multi-selects say Attach Documents instead of a contextless Not Selected; filters retain compact rectangular controls. The first request screenshot was captured before the reply render settled and is retained only as a layout observation; subsequent DOM checks prove the saved reply/closure/reopen. Updated screenshot proof follows after final rendering. Narrow conversation and account each measured390px document width/oneH1. Latest tests66/27files plus typecheck/lint pass; build/boundary/docs revalidation follows this increment.


#### Settled Conversation And Investigation Follow-Through

[Settled request history](expansion-request-history.jpg) captures the saved reply, closure and reopening after the DOM rendered. The earlier reply image is a layout-only observation as noted above. The same request remainedREQ1; replies did not mutate discharge, clinical review or ledger facts.

Clinical now has a dedicated investigation request queue/detail and Results Awaiting Review queue. These reuse the bounded hospital request store; they are not represented as a finished LIS, imaging service or general OPD ordering implementation. Unclassified source InvestigationA/B is not relabelled a lab/imaging test. Exact review route is `/clinical/investigations/[request]/items/[item]/reports/[version]`; these are actual source identifiers/ordinal, not a fabricated public review ID. Canonical catalogue `clinical.review` remains partial; runtime `clinical.reportReview` is the explicit step.

Browser on Sanjay's existingINV1/STY1: operations recorded separate amended sourceLAB-2026-DEC-02-V2-AMENDED. Review queue showed only A/version2. Entered doctor's own account/site, opened that exact row, recorded its attributed review, then confirmed pending queue empty. Detail retained A/version1's original review, A/version2's separate review and B's cancellation. [Investigation history](expansion-investigation-history.jpg). This is a fictional entered review/source-reference test, not witnessed reading of an actual medical report or automatic clinical/communication outcome. Report receipt alone leaves Review Needed. Existing source/source-note inputs now participate in dirty-navigation handling and clear after a successful action. Narrow detail measured390px document width/oneH1. Personal tasks include unreviewed received versions on the fictional doctor's own requests without creating another task/source record.


### Continued After Pause — Plans And Recorded Work

Jayant explicitly resumed the same fake-data staff-web UI goal on2December2026. The goal remains active; database/API integration, realAuth and hosting remain deferred.

Treatment plans now have patient/global lists, create/edit/detail and an explicit version route. Browser saved Mira's P1 with intentA/B, then P2 replacing only futureB with an explicit old/new intent association and reason. UnchangedA retains its original item version; P1 remains intact. [Original plan](expansion-plan-original.jpg), [narrow](expansion-plan-narrow.jpg). Saved plans remain drafts; no consent, actual performance, charge or issue outcome is inferred. Actual internal field precision/security/approval remains future server work.

Recorded Clinical Work is a separate local store/projection. It captures complete/partial/not-performed/reported-unknown source accounts, actual scope, known/source-described/unknown performer, source dates or meaningful timing uncertainty, optional exact decimal quantity/unit, documents and purpose-specific exact plan-item/version associations. Multiple associations are possible; a retrospective association does not claim that the draft was the instruction used at event time. Correcting a work account appends an attributed version and preserves the same work ID. Plan revisions do not create or move actual work; no charge/ledger writes are performed. The fictional local account list is a source attribution convenience, not verification of clinical privileges.

Browser recorded WRK1 for Mira against P1/PIV3 despite P2 existing. First complete save without performer information was rejected; explicitly selected the actual doctor, saved the account, then appended a scope correction on WRK1. Original version1 remains unchanged and the exact association still points to P1. Self-review found that the labelled P1 link incorrectly opened latestP2; corrected it to the explicit `/clinical/plans/[plan]/versions/[version]/detail` route and verified P1 opened. Plan version selection now updates that exact URL. [Original work account](expansion-work-original.jpg), [narrow](expansion-work-narrow.jpg). Narrow work detail measured390px document width and oneH1. The completed source account is fictional UI evidence, not witnessed clinical care.

Current72unit tests/29files, typecheck and lint pass. Tests cover unchanged item-version reuse, explicit replaced future intent, plan/work history, command replay, stale edits, wrong subjects/sites/authors, exact plan associations, decimal quantity, unknown timing/performer and nonperformed work. The complete build/boundary/docs checkpoint follows after these changes. No migrations, API/database operations, hosted changes, live external actions or push.


#### Manual Prescription Follow-Through

Manual prescription projections now have list/new/edit/detail pages with one shared public field-metadata definition. Source medicine/product description, optional strength/form/dose/route/frequency/duration, exact prescribed quantity/unit and written directions are captured explicitly; nothing recommends a regimen, calculates a dose or substitutes a catalogue item. Source text remains a snapshot even if a catalogue reference changes. Only the authoring fictional doctor can draft/issue; operations display access is not prescribing power.

Issue requires review of the exact latest draft; a newer draft invalidates an old issue attempt. Revised directions create another draft while earlier issued content and issue actor/time remain intact. The queue separately shows latest-version state and last-issued version. This is a fictional local instruction lifecycle, not a legally/regulatorily certified prescription or real signature. It does not supply, administer, post stock, bill, send or print anything.

Browser saved Mira's RXP1 with a manually entered source instruction and quantity4sourceunits. Issue was disabled before the exact-draft review check. Recorded issue of version1, revised directions into draft2, observed list stateDraft with Last Issued Version1, then reviewed/issued2. Reopened issued1: original directions remain and the page identifies newer issued2. [Prescription history](expansion-prescription-history.jpg). Clinical History now uses shared tabs for consultations, recorded work and prescriptions, avoiding multiple unrelated tables stacked together; browser tabs show the same WRK1 and RXP1 source records as their global queues. [Narrow history](expansion-clinical-history-narrow.jpg), measured390px document width/oneH1.

Latest74unit tests/30files, typecheck and lint pass, including exact review/issue, stale draft, immutable earlier instruction, quantity/unit, scoped author and source corrections. Latest prior full build/boundaries passed at698modules for plans/work. Final checkpoint checks for prescription changes follow. Database/API/auth integration, migrations, hosting and external actions remain deferred; the continuous goal remains active.


#### Clinical Follow-Up And Personal Work

Follow-up now has regular queue/new/detail pages. It captures a specific remaining action/reason, responsible function, named intended receiver, optional actually stated date and exact patient/consultation/report/work/prescription source context. Work/prescription history now has explicit version routes as well as plan/report history, so source links cannot silently open a newer version. Proposed handoff is not accepted work; only the named fictional receiver can accept/progress, and resolution needs recorded evidence. Requester cancellation/reopening, deferred work and all previous events remain visible. This is a local presentation workflow over the researched candidate meanings, not final DB-backed taxonomy, delegated scope, clinical authority or universal policy.

Browser doctor created Mira FUP1 for reception from RXP1/version2 and separately FUP2 for the doctor. Reception's My Work showed only FUP1; accepted it as Rohan. Resolution without evidence was rejected, then recorded the supplied contact evidence and resolved it. No appointment was created or confirmed. FUP2 remained Proposed and visible in the doctor's My Work alongside the unfinished consultation. Reception saw the prescription source label without a chart link; task assignment did not unlock clinical source pages. [Resolution history](expansion-follow-up-resolution.jpg), [connected My Work](expansion-my-work-connected.jpg).

Self-review replaced the empty Requests table beneath unrelated work cards with Work/Requests tabs and scoped counts. Default tab follows actual pending work, and My Day/My Work reuse one source projection. Follow-up queue uses a shared shadcn filter sheet with staged state/receiver changes: Apply commits the local filter, Clear resets the draft, and cancelling leaves the applied filter intact. Browser filtered reception's resolved item out with Proposed and restored it by clearing/applying; the unrelated doctor's item stayed inaccessible. No filter grants access. [Narrow follow-up form](expansion-follow-up-form-narrow.jpg); form and queue measured390px document width/oneH1. Desktop/narrow screenshot review retained the warm shared design, sidebar and form controls.

Current76unit tests/31files, typecheck and lint pass. Tests distinguish proposal/acceptance/resolution, reject stale/wrong-source/receiver/site actions, preserve independent items/history and prove no patient/appointment mutation. The first work account, prescription directions and follow-up evidence are explicitly fictional test content; no medical review, patient contact or clinical result was actually performed. Database/API integration, real access enforcement, migrations, hosting, live actions and push remain deferred. Broader staff UI execution continues.


#### Laboratory Intake, Material And Source Reports

Continued the regular staff UI with canonical routes for laboratory requests/new/detail, collections, specimens/detail, analytical work/new, report preparation/edit/detail/exact-version detail and report review/release. Thin routes and sidebar entries share the central registry. Public field metadata and DTO validation live in care contracts; local request/material/work and report repositories each own their records. Collection and analytical queues compose the same item projection instead of copying a second queue. Existing generic hospital investigation A/B were not relabelled as laboratory items.

Intake allows an already scoped local patient or a source-described person/issuer without inventing a local registration or patient number. Each requested test has its own explicitly recorded source acceptance/decline. The source testing/reporting organisations remain distinct. Source collection facts retain collector uncertainty and meaningful timing instead of inventing an actor/date. Collection is not receipt or testing suitability. Receipt and rejection are independent attributed events; recollection creates another material record with an explicit earlier-specimen link/reason, never restores or overwrites rejected material. Retry preserves a single request/collection/work/report save.

Browser: Anjali recorded Lakeside's source-only Leela Desai request LAB1 with Test A and Test B. A accepted, B declined; only A appeared in collection choices. Blank collection showed specific blockers. SPC4 retained source-unknown collector, collection context, later receipt and source rejection. Recollection without a reason blocked; SPC5 then linked SPC4, retained a distinct label/collector, and initially had no receiving event. Receipt for SPC5 did not change SPC4. The collection queue shows the one accepted test and both material records with one rejected specimen. [Rejection history](expansion-lab-rejection.jpg), [collection queue](expansion-lab-collection.jpg), [narrow collection](expansion-lab-collection-narrow.jpg).

Analytical source work cannot use declined items, unrelated material, unreceived or rejected specimens for performed work, or an absent source suitability decision. Nonperformed work can retain its actual reason without inventing a collected specimen/performer/suitability approval. Correction appends a separate attributed work account and keeps the original. These are fictional manual source accounts; no analytical instrument, clinical criteria, QC algorithm or actual testing is run. Browser work LBW6 used only replacement SPC5; rejected SPC4 was absent from the available material. Save without suitability evidence blocked, then the explicit source account saved.

Report preparation binds exact current source-work IDs, with manual source content, author/reference/context. New versions require a reason and preserve old versions; superseded source work blocks new report verification/issue until another version is prepared. Verification and issue capture each require source person, source event timing and exact-version evidence; recording actor/time stays separate. This increment records supplied source facts, **not** a grant for an operations administrator to act as a clinical laboratory signatory. Actual own-lab clinical verification authority, structured analytical result/QC interfaces, signature, delivery/recipient receipt and later clinician review remain separate unfinished work. Nothing sends a report, bills, posts money or grants chart access.

Browser LBR1: saved manual draft1; empty verification evidence blocked. Recorded source verification then source issue for1. Prepared amendment2 with changed source text/reason;2 remained Draft and did not inherit1's verification/issue. Selecting version1 navigated to its exact `/versions/1/detail` URL and retained original content/source events, identifying a newer version. [Original issued history](expansion-lab-report-history.jpg), [narrow report](expansion-lab-report-narrow.jpg). Self-review inspected desktop and narrow screenshots; both collection/report measured390px document width and oneH1. A stale hot-reload render of the new work route was noticed and a fresh reload verified the correct Laboratory Work heading and source-work action; no production route mismatch is claimed.

Verification at this increment:82unit tests/33files, typecheck, lint, production build, boundaries (7workspaces/744source modules) and catalogue (30exact pins) passed. Tests cover independent acceptance, uncertain identity/collector/time, retry, declined/unreceived/rejected material, nonperformance, correction, source-version verification/issue, amendment history, stale source/scope and independent records. Documentation checks follow the saved proof. Database/API integration, real Auth, migrations, hosting, actual clinical/financial/external actions and pushing remain deferred. Continuous staff UI execution remains active.


#### Imaging Source Requests, Studies And Supplied Artifacts

Continued through imaging request list/new/detail, actual study capture/detail, reporting queue, supplied report capture/detail. Request arrangement/arrival/acceptance/cancellation are separate attributed source events; none creates a study. Actual examination/anatomy/side and performer/source timing/outcome are captured from their own source, retaining unknown information instead of copying a request into performed facts. A source study reference requires its issuer. Image/archive references remain text; no PACS/DICOM/device request, dose calculation, image access or clinical interpretation is performed. Actual study corrections append another attributed record and preserve the earlier account.

Before another consumer was added, shared diagnostic subject/reference schema/labels moved into care contracts, and metadata-driven text/date/textarea controls moved into `@rikuj/ui/configured-fields`. Laboratory source forms now reuse the same package control as imaging. Feature metadata retains business labels/conditionality; the shared renderer owns only control presentation. Typed registry tests caught two invented imaging capability names; corrected to the selected canonical `care.study.record` / `care.study.link_report` display capabilities. No new real authority or prescriber/signatory grant was created.

Browser IMR1 belongs to the already registered Mira/PAT37. A source arrangement event left studies empty. IMG2 captured the actual source examination without copying the request's Left side; actual side stayed unrecorded. Missing source-reference issuer blocked save, then Lakeside Imaging issuer and source uncertainty saved. Requested and recorded values remain separately visible. [Study](expansion-imaging-study.jpg), [narrow](expansion-imaging-study-narrow.jpg);390px document width/oneH1.

Imaging reporting currently captures a **supplied, source-issued artifact**, not an internally authored/verified report or clinical interpretation. It binds an exact study, issuer/reference, source version/issue context, manual content and optional already-scoped same-patient document. Source-only subjects need no invented local registration/document. A separately recorded amendment points to the exact earlier artifact and requires a reason; it does not overwrite the source study, original report, delivery record or clinical review. Internal reporting/signatory authority, actual delivery/receipt, structured image/result interfaces and report review remain unfinished. This is deliberately separate from laboratory draft/source-verification capture, while reusing shared subject/control contracts.

Browser IRP3 recorded supplied source version1 for IMG2. IRP4 amended it; missing amendment reason blocked, then source amendment context saved. Reopened IRP3: original content/issue context remained with a link to replacementIRP4. Reporting queue retained both artifacts against the same IMG2/Mira. [Original artifact history](expansion-imaging-report-history.jpg), [reporting queue](expansion-imaging-reporting.jpg). No report was generated, signed, sent or clinically reviewed. Desktop/narrow study screenshots were visually inspected; browser console error snapshot was empty at the end of this walkthrough.

Current86unit tests/34files, typecheck, lint, production build and catalogue checks pass. Tests cover independent arrangement/arrival/acquisition, actual-versus-requested context, unknown performer, nonperformance, source-reference issuer, duplicate saves, correction history, report amendment history, stale predecessor/site/actor and unrelated record links. Final boundary and local documentation checks also passed for this source-artifact increment. Database/API integration, real Auth, migrations, hosting, actual external/clinical/financial actions and push remain deferred. Continue with the remaining staff UI queue.


#### Source Stock Holdings, Movements And Exceptions

Continued the stock dependency before dispensing. Stock list, source opening, holding detail, stock exceptions and movement queue now use central metadata, shared tables/forms and local scope. A holding is the bounded UI projection of a source product/batch at a stated location/unit; it is not a claim that the eventual warehouse model has one batch per location or that equal supplier lot labels merge inventory. Catalogue association is optional; description/reference/unit/context remain source snapshots. No purchase, supplier invoice/payment, tax, patient bill or receipt is generated by recording an opening.

Opening quantities and movement direction/amount are separate. Shared pure exact-decimal addition/subtraction/comparison now supports same-unit quantity arithmetic without JavaScript floating-point loss, rounding or pack conversion. Unit mismatch blocks a movement; the input/output precision remains the existing decimal-text boundary. Quantity/balance table sorting uses exact comparison, including large values. Source outgoing quantities that exceed the recorded opening remain visible as a negative reconciliation exception rather than being silently discarded. This is a source ledger, not certified actual availability or permission to supply medicines.

Source corrections append an exact inverse movement linked to the original; duplicate retry does not add another row, and a competing second reversal is rejected. A reversal is a source-entry correction, not inferred physical return, supplier credit, refund or payment. Opening availability and later source availability are separately preserved, with source basis/party/timing and stale/retry checks. Latest recorded availability is not an inferred clinical quality decision or an actual privilege grant. The exception page currently covers source holds/unestablished availability and negative balances; configured expiry, recall, reservations, quality, serial/asset, paired sending/receiving transfers and warehouse count/approval policies remain unfinished. Expiry source date/text is preserved without asserting a universal disposal/sale rule.

Self-review changed holding detail from stacked forms to Overview/Movements/Availability/Corrections tabs with unsaved-change guards. Clarified the historical opening-availability label so it does not read as the later current source condition. Browser STK1 recorded10SourceUnits of the fictional Prescribed Item A/LOT-A-203 at North CounterA, initially on a source hold. Source movementSTM2 recordedout12, producing−2 and an exception. Source correctionSTM3 recordedin12 linked toSTM2: balance10, both rows retained. Separate source clarificationSTC4 recordedAvailable; exception queue then showed0. Original opening/basis, outgoing account, exact reversal and later source condition remain intact. [Exception](expansion-stock-exception.jpg), [reversal history](expansion-stock-reversal.jpg), [movement queue](expansion-stock-movements.jpg), [narrow holding](expansion-stock-holding-narrow.jpg). Narrow measured390px document width/oneH1 and was visually inspected. Historical screenshot predates the final shorter opening-availability label; no layout change is claimed from that copy-only clarification.

Current91unit tests/35files pass; typecheck and lint pass, and a production build passed before the final exact-sort/copy refinements. Tests cover decimal precision, same-unit input, replay, negative source balance/reversal, immutable originals, stale availability, independent locations/lot labels and wrong scope/duty. Later final stock/dispensing checks passed after correcting the exact-sort option to installed TanStack v9 `sortFn`; the earlier v8-style option was caught by TypeScript/build, then corrected. See the following dispensing checkpoint. No database/API integration, migrations, real Auth, hosting, real clinical/financial/external actions or push. Continue into dispensing and the remaining local staff UI.


#### Issued Instructions, Preparation And Source Handover

Continued the regular dispensing queue with Issued Instructions/Recorded Supplies tabs, preparation/new and detail pages. Exact issued prescription/line/version, patient/site, product source description, same-unit quantity, preparation party/timing/context and explicit instruction/product association basis remain distinct facts. No medication, dose, substitution, clinical equivalence or actual dispensing entitlement is recommended. New preparation cannot target an unissued draft or superseded issued version. Existing source handover history retains its original instruction when a newer version is issued; no total across unrelated versions or units is treated as a universal remaining entitlement.

Preparation does not record physical handover, reserve stock or post a bill. Source handover separately needs party/timing/recipient context/evidence. It can link one already recorded, unreversed, same-holding/unit/quantity outgoing movement, and cannot reuse that movement for a second handover. Linking never creates another stock deduction. A later source reversal remains visible but does not automatically erase the handover or infer physical return, refund or administration. Real pharmacist verification/privilege/quality/expiry/substitution, legal dispensing, external prescriptions, sale/pricing/billing, actual handover correction and returns remain unfinished. The operations fixture records source facts; it is not granted clinical dispensing authority.

During implementation, the new supply code initially collided with the existing `pharmacy/local-repository.ts` hospital medication owner. Typecheck and hospital regression tests caught the missing exports. Restored that original repository byte-for-byte from the preceding checkpoint and isolated outpatient supply in `pharmacy/supply-repository.ts`; original browser storage was never cleared or renamed. Re-ran all tests/types and verified STY1 Care Records in the browser: original medicine order, supply and administration remain recorded, alongside original/amended investigation history. [Hospital regression](expansion-pharmacy-hospital-regression.jpg). Historical hot-reload compile errors remain in captured console history; no new errors appeared after the restoration cutoff during the bounded recheck. Final production build/type checks passed.

Browser SUP1 for Mira used exact RXP1/version2 and prepared2SourceUnits against prescribed4SourceUnits. Initial handover without supporting information blocked. Preparation left STK1 balance10. A separate source movementSTM5 recordedout2, balance8. SUP1 handover then linked STM5 with source recipient/evidence; stock remained8, no duplicate deduction. Dispensing queue separately shows prescribed4 and recorded handover2 for that exact version/unit. No claim that the remaining2 is automatically eligible to dispense, no clinical administration and no bill/payment were generated. [Handover](expansion-pharmacy-handover.jpg), [narrow](expansion-pharmacy-handover-narrow.jpg), [stock stays8](expansion-pharmacy-stock-balance.jpg), [quantity context](expansion-pharmacy-quantity-context.jpg). Narrow390px document width/oneH1, visually inspected.

Current94unit tests/36files, typecheck, lint, production build, boundaries (7workspaces/782source modules) and catalogue (30pins) pass. Tests cover issued/latest-source selection, partial same-unit preparation, evidence-backed handover, replay/stale scope/duty, original prescription immutability, stock linking without duplicate movement, later source reversal and historical handover preservation. Documentation checks follow this saved proof. Stock/dispensing checks are local fictional UI evidence; database/API integration, real Auth, migrations, hosting, actual clinical/financial/external actions and push remain deferred. The goal remains active; continue the remaining UI pages.


#### Return Requests And Recorded Receipts

Continued pharmacy returns list/new/detail, including a nested new-return route from the original supply. The source supply remains fixed when entering from that route, and the original supply's Returns tab links the same return records back. Request and receipt use separate shared-field metadata, party/timing/context and quantities/units. Unknown or conflicting source units are preserved, not converted; requested quantity above recorded handover and mismatched requested/received units are flagged for review without discarding actual source accounts. Neither request nor receipt establishes legal return rights, approval, usable stock, refund, supplier credit or restored prescribing entitlement.

A request must link its scoped recorded original handover. A source receipt separately needs actual received quantity/unit, receiving party/timing, condition, custody context and evidence. The bounded flow retains one evidenced receipt; replay reuses it and conflicting corrections require separate future review rather than overwrite. It does not touch stock, finance, original handover or prescribed quantities. External/unmatched returns, disposition approvals, receipt corrections, split receipts, quality/expiry decisions, actual restocking and financial credit/refund remain unfinished.

Browser RET1 requested1SourceUnit against Mira's SUP1 handover2SourceUnits. New nested entry kept SUP1 fixed. The request did not contain a receipt. Blank receipt save showed field blockers; recorded receipt1 with separately held custody/source evidence. SUP1 retained handover2, STK1 still displayed8 and no available-stock receipt was created. Returns queue shows requested1/received1, and original SUP1 Returns tab links RET1. [Receipt](expansion-return-receipt.jpg), [narrow receipt](expansion-return-receipt-narrow.jpg), [queue](expansion-return-queue.jpg), [reverse source links](expansion-return-supply-links.jpg). Narrow receipt/supply tabs measured390px document width/oneH1; receipt screenshot visually inspected.

97unit tests/37files pass. Tests distinguish request/receipt, missing evidence, replay/competing changes, unsupported source quantities/units, scoped parent/duty, and prove stock, finance and original supply remain unchanged. Typecheck and production build pass after return links/tabs; final lint/boundary checks (7workspaces/790source modules), catalogue and local documentation checks also passed. No database/API integration, real Auth, migrations, hosting, actual medicine handling/clinical/financial/external actions or push. Continuous staff UI work remains active; proceed to purchasing dependencies.


## Purchasing Requests, Order Versions And Source Deliveries — 2 December 2026

Local staff UI continues in the normal workspace shell. No database/API integration, migration, hosting or supplier transmission. Administrator is a fixture presentation profile, not a production procurement approver or clinical role.

- Shared contract metadata drives labelled request/order/delivery fields; routes, page titles, sidebar entries and capability declarations remain in the central page registry. Request, order and delivery repositories own their distinct local records. Pure version append/exact-latest-fact helpers are shared with laboratory reports; source attribution is independent of the actual recording actor.
- Browser: Savera/North `SVR-PRQ-00000001` requests ten sealed gauze packs and five file covers. Preparing an order retains the exact request/item links with an explicit association basis. `SVR-POR-00000003` version 1 records supplier Aravali Supplies. A known price without currency/basis blocked saving; the resulting line preserves `20 / INR / per sealed pack as quoted`, without calculating an invoice or applying tax.
- Documentary source issue was recorded against order version 1. Changing gauze quantity to twelve required a revision reason. Version 2 remains a separate draft, without inheriting the source issue; exact version 1 still shows ten packs and its original issue evidence. This records supplied source facts; actual approval policy, delegated authority, own order issuance and contract/supplier acknowledgement are not implemented.
- `SVR-GRC-00000001` records eight packs received against version 1/`SVR-POL-00000001`, while version 2 remains a draft. Missing delivery evidence blocked saving. Separate source acceptance records six accepted and two held; no rejected quantity was supplied or invented. Receipt and order link in both directions to the exact historical version. Multiple partial deliveries are possible; no automatic remaining-obligation or pack conversion is inferred.
- Unit coverage proves request/order/delivery replay, changed-key-payload rejection, stale order revisions, explicit change reasons, immutable issued history, forged line/request-item rejection, workspace separation, zero-price attribution and rejection of negative prices. Delivery requires a source-issued exact version/line. Acceptance requires source quantities and evidence; inconsistent totals or unlike units remain review facts rather than silently converted or discarded. Stock and finance snapshots remain unchanged. Source acceptance corrections, supplier return and invoice/payment work remain open.
- Responsive self-review found long shared tab bars clipping on narrow screens. The shared Radix/shadcn tab styling now wraps within the content width. At 390px the order's four tabs are all within the viewport; the receipt has one H1 and no document overflow. Desktop layout keeps the established warm palette, typography, form cards and compact controls. Browser error log check from 08:30 UTC onward returned no errors for this walkthrough.

Browser evidence: [Order History](expansion-purchase-history.jpg), [Narrow Order And Delivery Links](expansion-purchase-order-narrow.jpg), [Source Acceptance](expansion-purchase-receipt.jpg), [Narrow Source Acceptance](expansion-purchase-receipt-narrow.jpg). These are fictional records in browser storage; no real procurement, medicine supply or financial action occurred.

Validation: 104 unit tests across 39 files passed, including the shared version-helper tests and prior laboratory/pharmacy/hospital cases. Final build, typecheck, lint, boundary/catalogue and documentation checks are recorded in the next recovery receipt after completing the shared tab refinement. Wider platform UI remains in progress.


## Stock Counts And Supplier Return Evidence — 2 December 2026

Continued local staff UI after purchasing. No database/API/hosting work or external stock/supplier/financial action.

- Stock counts are their own records, with actual count quantity/unit/scope/source/timing/evidence. Recording captures the current local opening and included movement references, comparison quantity/unit and capture instant. It does not claim the comparison is a historical balance at an imprecisely described earlier physical count. Later source movements do not rewrite that captured basis. Unlike units remain unconverted; unrepresentable arithmetic retains the count with an unavailable-comparison note.
- Browser: existing `SVR-STK-00000001` had recorded balance eight Source Units. Missing count evidence blocked saving. `SVR-CNT-00000001` records seven, showing a minus-one comparison. Clarified source transcription adds `SVR-CNT-00000002` with eight and a correction reason, linked both ways; the original seven and its minus-one remain unchanged. Returning to the holding still shows balance eight and Source Available. A count is not an adjustment, approved write-off or quality decision.
- Supplier returns are independent from outpatient patient returns. `SVR-SRT-00000001` links original `SVR-GRC-00000001` and requests return of the two held sealed packs to Aravali. Separate source handover and supplier receiving acknowledgement each retain their own actual quantity/unit/party/condition/timing/evidence plus actual recording actor/instant. Missing handover evidence blocked recording. Supplier receipt describes packaging review and explicitly supplies no credit decision. The original delivery and its accepted/held evidence are unchanged.
- Source supplier receipt can be recorded when the handover source is unavailable; that gap remains visible rather than requiring invented dispatch facts. Excess or unlike source quantities remain flagged review context. Each bounded event is replay-safe and cannot be overwritten. Multiple partial event receipts, source corrections, actual approvals, supplier credit/refund/invoice reconciliation and stock-ledger integration remain open; no automatic debt or return entitlement is selected.
- Count and supplier-return queues use the shared table/search/view controls and central sidebar/page registry. Detail links return to the original holding/delivery and show related source records. Hidden supplier-event tabs preserve their separate form state and unsaved-change guards. At 390px, count/return detail each has one H1 and no document overflow. Actual screenshots were inspected; no requirement for the user to approve each page.

Evidence: [Count Comparison](expansion-stock-count.jpg), [Narrow Corrected Count](expansion-stock-count-narrow.jpg), [Supplier Receipt](expansion-supplier-return.jpg), [Narrow Supplier Receipt](expansion-supplier-return-narrow.jpg).

Validation: 110 unit tests across 41 files pass, including stable captured comparisons, corrected-count history, replay, missing source evidence, source receipt before available handover evidence, unlike/excess quantities, site separation and unchanged stock/finance/original goods receipts. Final frontend/build/boundary/docs results are saved in the next recovery receipt. Full platform completion is not claimed.


## Treatment-Plan Estimates And Work-Based Charge Review — 2 December 2026

Continued UI with fake data, local browser repositories and shared components. Existing hospital source-finance owner is retained; no database/API/hosting, real bill issue or posting.

- Estimate queue/new/detail/revision/exact-version pages connect to the existing patient and exact treatment-plan version/item references. A quote can cover future work without creating actual work or a charge. Quantity/unit, unit price/actual price basis, line amount/amount basis and an independently stated total each keep their purpose. Blank prices remain unknown, including where a known unit price does not establish a total. No multiplication, tax, discount, FX, package entitlement or payer liability is inferred. A line sum is shown only when all amounts are established and exact supported decimal addition succeeds; a different stated total keeps its supplied explanation rather than being overwritten.
- Browser: `SVR-EST-00000003` version 1 for Mira/PAT37 references Work A and replacement future Work B from PLN1/version 2. A has a stated quote of 2000 INR; B is unpriced and the all-line total remains not established. Version 2 supplies B's stated 3000 INR and total 5000 with revision reason. Exact version 1 preserves its unknown B amount and old assumptions. Estimate drafts are not issued quotations, accepted agreements, clinical consent or invoices.
- Charge queue/new/detail/revision/exact-version pages prepare a bounded service-charge draft from exact current complete/partial recorded work. The amount can remain open. Newer work corrections produce a review warning; repeated charge drafts against the same work produce an overlap warning rather than assuming one-work-one-charge or silently posting duplicates. Nonperformed/unknown work does not establish this bounded service-charge source; cancellation fees and other independent charge types remain separate future work. Historical charge versions retain the original work/price association.
- Browser: `SVR-CHG-00000001` version 1 references WRK1/version 2, completed Work A only, with pricing not established. Version 2 supplies a stated 2000 INR and reason, without turning proposed Work B into a charge or reusing the entire estimate as an invoice. Both histories and exact clinical links are visible. Patient Account now shows estimate drafts and charges for review separately from posted records; Mira still has no posted financial records. The pre-existing hospital financial example remains its own source scenario.
- Shared configured fields, searchable selectors, table controls, version helpers, central page/capability metadata and workspace context are reused. Duplicate detail-title fields were removed, draft/unknown amounts use compact existing status badges, and actual recording attribution uses shared date formatting. Patient context navigation now wraps rather than clipping its last page. These are fixture capabilities and broad query-family placeholders; production field/row/financial authority and actual API/query contracts remain deferred.
- Unit proof: estimates preserve exact historical planned items when plans change, unknowns are not zero, zero prices need their price basis, stale writers/invalid references fail, independent total and line sum remain separate, partial work can support an explicitly scoped review draft, later work corrections flag and can be reviewed in a new charge version, overlapping drafts remain visible, other-patient/site/nonperformed sources fail. Original finance snapshots remain unchanged.

Evidence: [Estimate Version History](expansion-estimate-history.jpg), [Unpriced Charge](expansion-charge-unpriced.jpg), [Charge Version History](expansion-charge-history.jpg), [Narrow Charge Detail](expansion-charge-narrow.jpg), [Patient Account Draft Links](expansion-billing-patient-account.jpg). Browser error logs from 08:55 UTC onward returned no errors for this walkthrough.

Validation: 114 unit tests across 42 files passed. Final type/build/lint/boundary/catalogue/docs checks, including the patient navigation refinement, are retained in the next recovery receipt. Broader billing, payments, claims, funding, operational reports and remaining UI pages remain active work.


## Exact-Charge Bill Review Drafts — 2 December 2026

The normal Bills page now contains local bill review drafts, with new/edit/detail/exact-version pages and links from charge detail and Patient Account. These are fake-data review snapshots, not actual invoice issue or financial postings. No API/database/hosting/vendor/payment work.

- Draft input selects exact charge versions for one locally accessible patient and declared currency/scope. Each version captures the charge description, known amount/currency, amount basis and exact work/version association. No future plan/estimate item is automatically billed; no multiplication, tax, payer liability or financial authority is inferred.
- Drafts can retain missing prices or currency/source differences for review. Freezing requires the selected source charge versions to be current, price/source review clear and amounts representable in one declared currency. Another frozen bill review draft using the same charge blocks a second freeze; selecting two versions of one charge as separate draft lines is rejected. This is a bounded duplicate-review safeguard, not a complete split/replacement/void or invoice policy.
- Freeze is an immutable local **review snapshot** using a `BDR` reference, separate from the existing source hospital `BIL` reference. It is not a legal invoice number, approval, issuance, ledger event or patient debt. New versions preserve all prior snapshots and do not inherit freeze. Later source corrections produce current review context without rewriting a frozen amount or work association. Actual invoice/approval/tax/numbering, reversals/replacements, other charge types and financial integration remain open.
- Browser: Mira's `SVR-BDR-00000001` version 1 selects only CHG1/version 2 (Work A, 2000 INR), with an intentionally mismatched USD draft currency. **Freeze For Review** is disabled; **Review Holds** opens the currency/unknown-total explanation. Version 2 corrects the currency to INR with reason, preserves v1 and freezes at 2000 INR. Future Work B remains in the proposed estimate, outside the bill. Reload retains the freeze without another action. Exact charge/work/version links and patient-account relationships are retained.
- Unit proof covers replay, freeze-once, unchanged work/charge/original finance stores, missing prices, new charge versions requiring explicit draft revision, immutable prior snapshots, duplicate selected lines, other-patient/site sources, currency mismatch, later clinical corrections and already-used frozen draft sources. No posting or collection is created.
- Desktop and 390px detail screenshots were inspected: one H1, readable controls, shared warm styling and wrapped tabs; document width stays 390px. Product wording describes review work rather than implementation mechanisms. Actual production authorisation, concurrent server transactions and financial controls remain deferred.

Evidence: [Review Hold](expansion-bill-hold.jpg), [Frozen Review Draft](expansion-bill-frozen.jpg), [Bill Version History](expansion-bill-history.jpg), [Narrow Bill Review](expansion-bill-narrow.jpg).

Validation: 118 unit tests across 43 files passed. Final typecheck/build/lint/boundary/catalogue/docs proof is saved with the next local recovery receipt. Remaining platform UI continues after this checkpoint.


## Collections, Advances And Independent Receipt Evidence — 2 December 2026

The regular Collections queue/new/detail pages and patient-specific intake are local and use fictional records. No live payment, bank query, receipt issue, ledger posting, allocation or database/API/hosting work.

- A reported payment/advance is independent from evidence of receipt. Paying party, intended recipient/counter, patient association or unmatched context, original amount/currency/purpose/mode, optional issuer-scoped transaction/receipt references and source attribution are preserved. An unmatched report does not require a fabricated patient, and a paying relative is not inferred to be the patient or an authorised refund recipient.
- Receipt, not-received, reversal-reported and uncertain evidence append to the same collection's history, each with source timing, receiving context, what it establishes, open reconciliation differences and actual recording attribution. Receipt confirmation requires an evidenced amount/currency; unknown exception amounts remain unknown. The latest evidence describes the current source view; these are not additive cash movements, an accounting balance or a replacement for bank reconciliation. Earlier reports/evidence stay unchanged.
- Browser: Mira's `SVR-COL-00000001` reports 5000 INR from a supplied payment advice. A transaction reference without issuer blocked saving. Original status is Reported, with receipt not confirmed. First separate evidence `SVR-CEV-00000002` establishes 4500 INR and flags the difference; confirming receipt without an evidenced amount blocked. Later clarification `SVR-CEV-00000003` establishes 5000 INR for the same payment and explicitly states it is not an additional receipt. History retains both facts and their open-context text; the queue shows one collection and latest source receipt 5000 INR, not 9500. No part is applied to the frozen review-only bill.
- Original report, receipt-evidence form and history use shared metadata/controls, compact status chips, actual scoped patient links and central routes/capabilities. The hidden evidence form retains its unsaved state across tab changes and resets after a successful append; stale evidence writers must reload. At 390px, all tabs wrap, one H1 remains and document width is 390px.
- Unit proof covers report/evidence replay, receipt-versus-report separation, nonmatching amount/currency warnings, later reversal without an invented amount, retained original evidence, stale writes, unmatched patient, other-site/unknown local patient rejection, paired issuer references, duplicate source-reference review and unchanged original finance/bill stores. Own receipt documents, source matching/reassociation, partial receipt/payment movement modelling, allocation/refund/settlement and financial authority remain open.

Evidence: [Original Report With Difference Context](expansion-collection-difference.jpg), [Receipt Evidence History](expansion-collection-history.jpg), [Narrow Evidence History](expansion-collection-narrow.jpg), [One-Collection Queue](expansion-collection-queue.jpg). Difference behaviour was witnessed in the accessibility state; the report screenshot's viewport does not contain every lower field/review item.

Validation: 122 unit tests across 44 files passed. Final type/build/lint/boundary/catalogue/docs results are saved in the next local recovery receipt. The broader UI goal remains active.


## Personal Defaults, Connected Notifications And Help — 2 December 2026

The account menu now links to My Preferences and Help And Support; the existing bell opens actual conversation updates. These are fake-data browser workflows, without real authentication, database/API, external notifications or hosting.

- Personal table defaults belong to the selected local actor across sites. Existing page views retain their own settings. Browser proof: Anjali saved 25/compact, a new view inherited it; a page override of 10 remained when personal defaults changed to 50/comfortable; Reset View used 50/comfortable. A new hospital view inherited the same personal defaults. Account-menu width remained inside the sidebar.
- Notifications project counterpart messages only for an actual request creator or owner. They do not copy message bodies or create delivery facts. Hospital REQ1 produced one unread update for Anjali. Opening it from the bell opened the original request, cleared unread state and preserved the open request and all four source messages. Read/unread and Mark All Read passed without changing the conversation. Operations inspection alone does not create notifications for an observer.
- Help uses centralized, role-filtered topics, search and existing collapsible components. Searching estimate showed its relevant topic; Open Bills reached the real Bills queue. The 390px help and preferences layouts were inspected: one H1 and no document overflow. Help does not submit a support case or provide clinical recommendations.
- Meaningful unit checks cover actor isolation, stale/replayed preference writes, supported bounds, corrupt fallback, personal-versus-page defaults, site-scoped participant notifications, unchanged source history and new-message unread state. 126 tests across 45 files passed; typecheck passed. Final frontend checks are recorded in the next recovery receipt.

Evidence: [Account Menu](expansion-personal-account-menu.jpg), [Preferences](expansion-personal-preferences.jpg), [Narrow Preferences](expansion-personal-preferences-narrow.jpg), [Unread Updates](expansion-notifications-unread.jpg), [Notification Bell](expansion-notifications-bell.jpg), [Help Search](expansion-help-search.jpg), [Narrow Help](expansion-help-narrow.jpg).


## Appointment Requests And Confirmed Arrangements — 2 December 2026

Scheduling now includes a real Appointment Requests queue with new/detail/arrange pages. All records are fictional local browser state. No messaging, API/database, hosting or live appointment service.

- Requested service/doctor, partial timing preference, booker, appointment-contact purpose and receipt channel are preserved as source context, independently of a confirmed offering, session and exact booking time. This slice starts from an existing locally scoped patient; unidentified/external request intake and matching remain open. A booker or shared telephone is not treated as identity or sharing authority.
- Clarification and withdrawal append attributed history; a request receipt/clarification never creates a confirmed booking. Arrangement explicitly chooses the configured service/session through the existing appointment form and records how it relates to the original request. Patient mismatch, unavailable session and missing arrangement context block. Once arranged or withdrawn, this bounded request cannot create another disposition; cancellation/rescheduling operates on the linked appointment and does not rewrite the original request.
- Browser: Mira's `SVR-ARQ-00000001` retained “Next Week Morning; Exact Date Not Agreed” and her sister's limited booking-contact purpose. Empty clarification blocked. After recording clarification, confirming without arrangement context also blocked. An explicit agreement to 2 December at 10:00 created `SVR-APT-00000007` once. Request history retains both the original preference and later arrangement; request and confirmed appointment link to each other and the appointment retains its normal check-in/reschedule/cancel controls.
- The request queue uses shared table controls and personal defaults. Detail uses compact status and shared sections; desktop and 390px screenshots were inspected, with one H1 and 390px document width. No extra demo banner or right utility panel was introduced.
- Unit proof: request/replay without booking, partial preferences, attributed clarification, stale revision, actor/site/patient boundaries, required configured session, withdrawn request block, same arrangement replay creates only one appointment, changed replay rejects and original request facts remain. Browser-local sequential coordination/retry receipts are not a server-transaction or cross-tab concurrency guarantee.

Evidence: [Request History](expansion-appointment-request-history.jpg), [Linked Booking](expansion-appointment-request-booking.jpg), [Narrow Request](expansion-appointment-request-narrow.jpg).

Validation: 129 tests across 46 files passed; typecheck passed. Final lint/build/boundary/catalogue/docs checks follow in the next recovery receipt. Wider referral, communication, clinical and scheduling pages remain active work.


## Referral And Transfer Source Coordination — 2 December 2026

The sidebar now exposes Referrals And Transfers with queue, source intake and detail/history pages. This bounded slice records supplied source facts for a locally scoped patient; it does not issue a clinical referral, transmit records, accept care for another organisation, create an admission or grant cross-business access.

- Sender, intended destination/service, requested work, source reason/clinical decision limits, coordination work and issuer-scoped reference remain distinct. Optional selected documents capture their exact local reference/name/purpose/hash as source metadata. Selection is not disclosure approval, send, receipt, document completeness or clinical review. Source event timing is retained independently of the actual recording actor/time.
- Receiving response, departure, arrival and accepted responsibility are separately attributed events. Out-of-order evidence can be preserved with visible missing context rather than fabricated intervening events. Later source responses append without rewriting earlier acceptance. Source-response categories are bounded fixture presentation, not final production workflow options or grant policies.
- Browser: Mira's `SVR-RFL-00000001` records a supplied recommendation for Lakeside Specialist OPD. The existing prior-appointment document was selected as supporting context; its detail opens the same patient document and still states Clinical Review Not Recorded. It is not represented as a newly authored referral note. A source receiving reply accepted review, with no arrival/bed implied. Separate arrival evidence later produced Arrival Reported while preserving “Arrival Reported Without Source Departure Evidence”. Both facts remain in history. No receiving responsibility, local hospital admission or patient-site grant was created.
- Empty supporting evidence blocked saving. Self-review caught raw validation internals in the error state; the new shared validation-message utility now presents the first useful field message and is reused by appointment-request forms too. Browser recheck showed only “Record The Source Person Or Organisation” for empty input. Production API error envelopes remain deferred.
- Desktop and 390px layouts were inspected: one H1, wrapped tabs and no document overflow. Unit tests preserve source/history, duplicate retry, stale events, later response changes, same-patient document snapshots, scope boundaries, missing source attribution, issuer pairing and unchanged hospital/patient stores. Clinical decision/record disclosure permissions, own sender/receiver execution, external linkage and complete packet transport remain future work.

Evidence: [Independent Source Event History](expansion-referral-history.jpg), [Narrow Referral Detail](expansion-referral-narrow.jpg). The desktop history screenshot was captured at the history scroll position and does not show the whole header.

Validation: 134 tests across 48 files, typecheck, lint, production build, boundary, catalogue and docs checks passed. Final proof is recorded in the next local recovery checkpoint. All work remains local fake-data UI.


## Hospital Intake, Ward Views And Dedicated Stay Pages — 2 December 2026

Hospital pages now have separate thin routes and page-level feature owners: intake, ward/bed board, nursing queue, stay context and discharge panel. Central metadata owns sidebar order, access presentation and titles. The existing stay URL and underlying local stores are preserved. Database/API/auth/hosting and clinical authority remain deferred.

- Source admission intake records an already locally scoped hospital patient, supplied recommendation/intended service, source/event timing/evidence and actual recorder. It does not grant patient-site access or create actual admission, allocation, occupancy, nursing receipt or money. Retry reuses the same intake. Clinic workspaces and actors without the fixture hospital duty cannot record it.
- Browser: Tara Bose (`SVR-PAT-00000030`) became `SVR-STY-00000002`. Missing evidence blocked saving. The dedicated care page initially showed Admission Has Not Been Recorded. Actual admission then recorded separately; allocation of GW-02 left actual occupancy unrecorded. The ward board showed Allocated with Occupied=0. Only Record Bed Arrival created occupancy; the Nursing Work row then showed Tara/GW-02 with Current Bed Receipt Not Recorded. No nurse assignment or accepted nursing care was inferred.
- The board distinguishes occupied, allocated, ready/unallocated and turnover states. Bed 01 remained Cleaning Needed from prior vacancy; recording cleaning changed it to Readiness Check Needed, still not available capacity. A separate ready check made Ready And Unallocated=1 while Tara continued occupying Bed 02. Prior bed events remain, with current actor/time attribution.
- Stay Overview now links through shared context navigation to dedicated care, medicine and discharge pages. Duplicate care/discharge tabs were removed; the original finance owner remains in its existing overview tab. Bed readiness actions now have one page owner, linked from the overview. Shared discharge controls and original investigation/medicine panels are reused rather than copied. The bounded care page currently exposes investigations, not a complete inpatient case sheet.
- Browser regression: Sanjay's departed `SVR-STY-00000001` still shows old bed movements/nursing receipt, distinct Order/Supply/Administration recorded facts on its medicine page, and its original signed summary and departure on the discharge page. The summary's pending-result wording was not rewritten with later knowledge. Underlying original medicine, finance, diagnostic and clinical command owners were not changed for these routes.
- Self-review fixed a ward link that failed for escaped labels by using the shared registry path matcher, and removed empty action bars from ready/occupied cards. General Ward now resolves from the board; labels with spaces/literal percent text round-trip in unit checks. Ward labels are a bounded fixture route context, not a chosen production identifier. Narrow bed view has one H1, wrapped content and 390px document width. Tests also prevent an old nursing receipt from being treated as acceptance of a later occupancy in the same bed.

Evidence: [Unadmitted Intake Care State](expansion-hospital-intake-unadmitted.jpg), [Allocation Before Occupancy](expansion-ward-allocation.jpg), [Nursing Queue](expansion-hospital-nursing.jpg), [Original Medicine Page](expansion-stay-medicine-page.jpg), [Original Discharge Summary](expansion-stay-discharge-page.jpg), [Ward Detail](expansion-ward-detail.jpg), [Narrow Readiness](expansion-bed-readiness-narrow.jpg). The earlier desktop readiness screenshot predates the label/empty-action cleanup; the narrow proof and ward detail show the corrected controls.

Validation: 139 unit tests across 49 files and final typecheck passed. Lint/build/boundary/catalogue/docs checks are captured by the next local recovery receipt. Wider hospital/specialist work remains open.


## Funding Work, Source Decisions And Arrangement Versions — 2 December 2026

Finance now includes Funding Work queue/intake/detail/history routes, linked back to the patient's existing arrangements. These are local fictional administrative/source-review records. No external eligibility or authorisation call, submission, payer impersonation, credit commitment, posting, collection or patient-liability decision.

- Work records retain purpose, funding route as supplied, actual patient scope, source payer/employer/scheme context, care/service scope, requested source period or uncertainty and next administrative work. They may explicitly remain unlinked to a local arrangement, or link to one exact same-patient/site version. Selected document metadata is not a disclosure, send, receipt or clinical review.
- Supplied queries, responses, decisions and coordination notes append independently with source timing/issuer/evidence and actual recording attribution. Each retains its own scope/window/uncertainty. Known source amounts need exact amount/currency and meaning; unknown remains unknown, and explicit zero is permitted with source context. A decision ceiling is not realised cash, final adjudication or a balance. Historical source periods are not internal eligibility reuse windows.
- Browser: Asha's `SVR-FCS-00000001` began without a local policy arrangement. It retained a supplied query and a separate 8000 INR source ceiling with explicit service/period limits. Missing currency blocked the amount. The history retains query amount Not Supplied and the separate ceiling; no amount is added to collections or patient account. Funding Work links also appear on the same patient's arrangement page.
- Browser: Asha then received `SVR-FND-00000002` version 1/POL-A. Separate work `SVR-FCS-00000004` explicitly selected that version. Revising the patient arrangement to version 2/POL-B left FCS4 at version 1/POL-A and displayed a newer-arrangement review item. The earlier unlinked case did not silently acquire a policy association. The snapshot is a named subset plus exact original version reference, not a copied/replaced complete policy record.
- Shared source evidence field definitions, same-patient document selection/snapshot validation and source document link presentation now have single owners used by referral and funding pages. This preserves domain meaning while reusing existing shadcn controls, configured fields, shared tables, central routes and compact status presentation. Finance sidebar order now places bills before funding work and collections.
- Unit proof covers exact historical arrangements/newer-version review, repeat-save/stale activity, unrelated patient/site/fixture-duty boundaries, malformed issuer/window/amount context, unknown versus zero and unchanged original funding-intake/finance/collection stores. Existing referral selection tests also pass after the shared extraction. Full funding/claim packet, source-result corrections, clinical disclosure approval, payer-specific rules, financial authority and live integration remain open.
- Desktop and 390px source review were inspected: original policy reference stays visible, tabs wrap, one H1 and document width 390px. These pages currently use source narratives for service/unit limits; they do not implement a complete structured authorisation unit ledger or final production status model.

Evidence: [Query And Source Decision History](expansion-funding-source-history.jpg), [Original Arrangement After Revision](expansion-funding-arrangement-review.jpg), [Narrow Funding Review](expansion-funding-narrow.jpg).

Validation: 143 unit tests across 50 files and typecheck passed; final lint/build/boundary/catalogue/docs results follow in the next recovery receipt. Remaining staff UI continues.


## Supplied Claims And Independent Source Activity — 2 December 2026

Claims And Payer Queries now has normal queue/intake/detail/history routes. This increment records a supplied outside claim with a known source reference; it does not prepare or send external claim transactions, create an issued invoice from the bill review snapshot, submit an Indian claim, post money, determine patient liability or exercise financial authority. Unidentified claims, outgoing packet versions, payer-specific submission, amendments/appeals and deadlines remain open.

- Patient, claimant, payer/administrator and intended payment recipient are separate. Route is retained as supplied, rather than creating separate cashless/reimbursement modules. Each original reported claim retains source scope, period uncertainty, exact claimed amount/currency/meaning when known and issuer-scoped reference. Same-patient/site funding linkage captures purpose, service scope and source activity references present at capture. Linking does not verify semantic service relevance, approval or entitlement; precise item-level mapping and authority remain future work.
- Receiving acknowledgement, query, response, decision, reported payout and coordination append as independent source facts. Receipt does not imply acceptance; a decision is not realised cash; a reported reimbursement to the claimant does not create another hospital collection. Source payout requires recipient context or explicit uncertainty. Duplicate issuer/reference records are flagged for association review, without automatically merging patients/claims or choosing a universal source-key rule.
- Browser: Asha's `SVR-CLM-00000001` reports EXT-CLAIM-A, claimed 12000 INR, patient reimbursement, related FCS4 as context only. Separate receipt (`CSE2`), query (`CSE3`), source assessed 8000 INR (`CSE4`) and reported 8000 INR payout to the claimant (`CSE5`) remain in history. Empty payout recipient blocked. Original claimed amount stays 12000; assessed and reported-paid observations are not summed into hospital cash. Patient Account still shows No Posted Financial Records Available.
- The same claim appears in patient funding context and the linked funding work. Appending FCS4's later coordination note left the claim's captured funding source references at None Recorded. FCS4 still retains its older policy arrangement snapshot and review warning. No clinical, financial, policy or identity uncertainty was silently cleared.
- Funding and claims reuse a shared financial-source value group (not a payment ledger or universal workflow entity), field definitions, form state/unsaved/retry feedback, exact source document selection and source history rendering. Each domain retains its own event types, scope checks and mutation owner. Browser regression saved the funding coordination note using the shared form. Shared schemas retain the original currency/meaning/issuer/window checks; unknown is not zero.
- Unit proof covers immutable original claim, source activity ordering/replay/stale writes, exact captured funding references and later changes, other patient/site/fixture-duty rejection, duplicate-reference review, missing source/amount/recipient context and unchanged original finance, bill and collection stores. Source evidence does not create bank realisation, legal disclosure, actual payer acknowledgement or approval merely because it was entered.
- Desktop and 390px layouts were inspected: wrapped tabs, one H1 and document width 390px. The payout screenshot shows the lower history at its actual scroll position. Runtime access remains fictional presentation/duty checks, with production row/field/action authority and API integration deferred.

Evidence: [Original Claim Context](expansion-claim-source-context.jpg), [Source History](expansion-claim-source-history.jpg), [Separate Assessed And Reported-Paid Facts](expansion-claim-source-payout.jpg), [Narrow Claim Detail](expansion-claim-source-narrow.jpg).

Validation: 147 tests across 51 files, typecheck and lint passed. Final production build, boundary/catalogue/docs proof follows in the next local recovery receipt. Remaining UI work continues.


## Credits, Refund Requests And Source Monetary Uncertainty — 2 December 2026

Credits And Refunds now has local queue/intake/detail/history routes and links from the patient's account and original collection. These are fictional source-review records, not live approval, payout instructions, financial posting or a bank transfer.

- Requester, requested recipient, patient/collection association, reason and requested monetary facts stay separate. A local patient is optional when the source is unmatched; supporting local patient documents require an explicit same-patient association. A linked known-patient collection must match the selected patient. Requests capture the original report, payer/recipient and latest receipt-source evidence available at capture; later receipt evidence flags review without rewriting that snapshot.
- Supplied decision, internal credit, reported payout, recipient receipt and coordination are separately attributed events. No current user receives implicit approval authority by recording someone else's supplied decision. Known source amounts need currency and meaning; a currency can independently be known while the amount remains unknown, with explicit source context. Unknown does not become zero. The shared monetary value validation is reused by funding and claim source observations too.
- Browser: Mira's `SVR-RFD-00000001` requests 1000 INR, linked to original `SVR-COL-00000001` report 5000 INR and source receipt `CEV3`/5000 INR. Separate supplied decision (`RFS2`), internal-credit report (`RFS3`) and payout report (`RFS4`) remain in history. Source wording identifies the later payout as conversion of the same reported credit, not another refund. Missing payout recipient blocked saving. This does not implement a credit-to-payout ledger or prove bank realisation.
- Browser: the collection still holds its original 5000 report and both earlier 4500 and later clarified 5000 receipt observations, without new receipt events or automatic subtraction. Its related refund link opens the same request. Patient-account request links are separate from actual posted finance records.
- Browser: unmatched internal-credit request `SVR-RFD-00000005` preserves no patient, no original collection and no amount. INR and the explanation of missing amount are retained; the queue shows Amount Not Supplied · INR, with source association/decision gaps visible. No placeholder patient, inferred zero, financial entitlement or recovered identity was created.
- The shared source-activity form now takes the actual owning domain's field group: refund source evidence does not require unrelated service-period fields. Shared history supports optional source periods and displays known currency beside unknown amount. Each domain continues to own source validation, event types and mutations. Exact document selection, central page metadata, shadcn selectors and tables remain shared.
- Unit proof covers source request/decision/credit/payout separation, unmatched source facts, currency-known/amount-unknown, stale/replayed writes, source/recipient and same-patient/site/fixture-duty boundaries, original receipt snapshot/newer evidence review and unchanged collection, finance and stock stores. Sensitive internal financial approval, recipient verification, financial authority, source-result correction/reassociation, actual credit/payout ledger, bank settlement and production access remain open. Source Review counts cover these bounded source checks, not financial authorisation or readiness.
- Desktop and 390px detail were inspected: one H1, wrapped tabs and document width 390px. This remains local fake-data UI; no database/API/migration/hosting or external payment work.

Evidence: [Decision Credit And Payout History](expansion-refund-source-history.jpg), [Unchanged Collection Evidence](expansion-refund-collection-history.jpg), [Unmatched Source Request](expansion-refund-unmatched.jpg), [Narrow Refund Detail](expansion-refund-narrow.jpg), [Two-Request Queue](expansion-refund-queue.jpg).

Self-review while preparing the next balance views found the old fixed summary loader was reachable from new hospital stays. It is now restricted to the documented Sanjay/STY1 source and hidden for other stays. This prevents assigning that fixed financial scenario to Tara or another person; the known source figures and existing records remain unchanged. A regression test covers the boundary. Browser recheck on Tara/STY2 showed No Financial Summary Recorded and no source-loader action; [New Stay Financial Boundary](expansion-new-stay-no-financial-source.jpg).

Validation: 152 unit tests across 52 files and typecheck passed. Final lint/build/boundary/catalogue/docs results are saved with the next local recovery checkpoint. Allocation, receivables and remaining UI work continue.

## Allocation Review And Receivables — 2 December 2026

The central sidebar now exposes Allocation Work under Finance and Receivables under Accounts. These are read-only local projections, not a posting or allocation command. Existing source summaries remain the only balance authority in this bounded slice. Collection reports, supplied claim decisions, refund requests and frozen draft bills do not establish balances.

- Sanjay's supplied summary shows patient responsibility 4000 INR, applied 4000 and remaining 0; employer responsibility/remaining 8000 stays separate. Default receivables hides known zero rows; Include Zero Source Balances reveals both branches. Balance/aging dates remain Not Supplied, without buckets or fabricated deadlines. Open Account goes to the actual patient and the same unchanged financial summary.
- Hospital Supplied Applications shows collection 5000, applied 4000, refund 1000 and unapplied 0 INR from the existing aggregate summary. These are not newly generated transaction/allocation records.
- North Clinic Collections For Review shows Mira's original collection report 5000 INR and latest evidenced amount 5000, with bill application explicitly not established. Its source application totals and receivables remain Not Established; Asha's supplied reimbursement payout is not converted into hospital cash or receivables. Switching clinic excludes Sanjay's account and balances.
- Invalid control totals and repeated summaries for a stay retain source facts but suppress derived balances, flag review and prevent aggregate balances. Empty/partly unknown totals stay unknown, distinct from a known zero. Monetary sorting uses exact decimals; input stores are not mutated.
- Shared table controls, actor/site view preferences, central routes and account links are reused. Desktop and 390px were inspected; narrow document width is 390px and table scrolling stays within its container. Tests cover party separation, source filtering, invalid/duplicate summaries, unknown totals and unchanged inputs. Actual application transactions, responsibility policy, aging source dates, posting permissions and a complete receivables ledger remain open.

Evidence: [Separate Responsibilities](expansion-receivables-parties.jpg), [Supplied Application Totals](expansion-allocation-supplied.jpg), [Collection Without Inferred Application](expansion-allocation-collection.jpg), [Narrow Unknown Balances](expansion-receivables-narrow.jpg). No database/API, migration, hosting or live action.

Validation for allocation/receivables: 157 unit tests / 53 files; typecheck, lint, production build, boundaries (947 modules), catalogue and docs checks passed. Protected database files remain unchanged; local recovery checkpoint 21 preserves the branch/index and is not pushed.

## Supplier And Partner Obligations — 2 December 2026

Accounts now includes a scoped supplier/partner obligation queue, supplied-obligation intake and detail/history. Local finance-duty checks and central display capabilities apply; these are not production access enforcement or authority to approve/pay an invoice. Source money/evidence contracts, configured shadcn fields, activity forms/history, tables, page registry and unsaved guards are reused. Empty document selectors are omitted when there are no appropriate local documents; supplier evidence cannot reuse unrelated patient documents. A general non-patient evidence upload owner remains open.

- Browser: North Clinic `SVR-PAY-00000001` records Aravali invoice `INV-A-1200`, 1200 INR, original order `SVR-POR-00000003` V1 and goods receipt `SVR-GRC-00000001`. Captured order retains 10 gauze packs and 5 file covers; receipt separately retains 8 delivered, 6 accepted and 2 held packs. The invoice's stated purpose concerns gauze; linking the order does not automatically allocate the invoice across its lines. Its reported amount is not calculated from order prices. The existing newer order V2 produces a review notice and does not rewrite the captured V1. The order link opens the exact historical version.
- Browser: separate supplied acceptance `SVR-PSE-00000002` describes 900 INR accepted and 300 disputed, supplier credit `PSE3` reports the disputed 300, and payment report `PSE4` describes 900 to Aravali. Original invoice remains 1200; these amounts are not added into cash or automatically netted to a settled payable. Bank realisation and supplier receipt remain unverified. Missing invoice currency and missing payment recipient each blocked saving before the missing context was supplied. Due date remains unknown.
- Browser: switching to Jaipur Hospital makes this North Clinic obligation unavailable. Desktop and 390px were inspected; document width remains 390px, tabs and long references wrap.
- Unit tests cover preserved source facts, no stock/finance side effects, exact order snapshots/newer versions, later goods acceptance review, unknown amounts, source reference/currency/recipient validation, stale/replayed writes and site/fixture-duty restrictions. Actual invoice acceptance policies, line-level matching, tax/withholding, approval/payment instructions, payable-ledger allocation, source correction and bank realisation remain future work. No live financial action or database/API/migration/hosting work.

Evidence: [Original Supplied Obligation](expansion-payable-original.jpg), [Separate Source History](expansion-payable-history.jpg), [Narrow Detail](expansion-payable-narrow.jpg).

Validation for supplier obligations: 163 unit tests / 54 files; typecheck, lint, production build, boundaries (953 modules), catalogue and docs checks passed. Protected database files remain unchanged; local recovery checkpoint 22 preserves branch/index without a push.

## Collection Settlement And Reconciliation Review — 2 December 2026

Accounts now exposes Collection Settlement and Reconciliation, plus local source intake and detail/history. Both queues read the same scoped source records; their view preferences remain separate. The reconciliation page currently covers this settlement comparison slice, not all bank accounts, supplier/payroll obligations, period completeness or a general ledger. No automatic posting, payment initiation, bank connection or financial close is implemented.

- Browser: North Clinic `SVR-SET-00000001`, source `CARD-BATCH-A`, captures gross 5000 INR, stated fees 20 and stated net 4980. The explicit source association selects original `SVR-COL-00000001` with latest receipt evidence `CEV3`/5000 at capture. No collection or patient balance is created. Gross less fees is a comparison, not an inferred fee rule. Missing fees/net/bank evidence stays unknown; contradictory supplied amounts remain visible for review.
- Browser: separate supplied bank credit `SVR-SSE-00000002` reports 4980 INR. Missing bank beneficiary/account context blocked capture. The difference against stated net is 0, while the review is still Not Reviewed. Equal amounts do not verify references, entity, recipient, period, purpose, completeness or realised money. A separate query `SSE3` records outstanding account/reference work, without a second money event.
- Browser: a partly entered comparison review survived the later query with its text intact. Saving against its old evidence count was rejected. The explicit discard/reload confirmation loaded current evidence; fresh review `SVR-SRV-00000004` then recorded Unresolved with both source evidence IDs, comparison basis and open work. Neither review labels nor zero difference perform a financial close. Unresolved reviews retain a review flag. Later evidence or changed collection-source references requires further review while preserving prior snapshots/reviews. Reviews describe the captured collection evidence, never an undisplayed newer receipt.
- Numeric comparisons use exact decimals and currency checks. A reported reversal suppresses the earlier credit comparison; source amounts are not summed as multiple receipts. Duplicate batch references or overlapping collection associations flag review rather than merge/deduplicate by amount. Collections without confirmed same-currency receipt evidence do not produce a captured receipt total.
- Browser desktop and 390px queue were inspected, with document width 390px. Source-form/history controls, shadcn fields, table preferences, central routes and dirty/reload guards are reused. Browser-local retry receipt plumbing now has one shared owner used by supplier obligations and settlement; domains retain their schemas, snapshots, evidence types and commands. Pure optional decimal sorting is shared by receivables and settlement tables.
- Unit proof covers unchanged collection/finance/stock stores, source amount differences/unknowns, currency mismatch, bank reversal, exact review evidence, later collection history, duplicate association, stale/replayed commands and site/fixture-duty boundaries. Real financial authority, source correction/reassociation, split settlements, full custody register, bank import/completeness, actual reconciliation approvals and period close remain open. No database/API, migration, hosting or live action.

Evidence: [Stale Review Preserved](expansion-settlement-stale-review.jpg), [Bank And Review History](expansion-settlement-history.jpg), [Narrow Reconciliation Queue](expansion-reconciliation-narrow.jpg). The narrow screenshot predates the added explicit unresolved-review flag; its unresolved label already shows the actual saved conclusion.

Final browser recheck: the unresolved row retains its zero numeric difference and one review flag; [Final Queue Layout](expansion-reconciliation-flags.jpg). Validation: 171 unit tests / 55 files; lint, production build, boundaries (961 modules), catalogue and docs passed. Typecheck passed after the completed build; running both concurrently briefly raced generated Next build types, so future build/type generation checks run sequentially. Local recovery checkpoint 23 keeps branch/index and protected database files unchanged, without a push.

## Report Hub And Patient-Flow Snapshots — 2 December 2026

Reports now opens a hub; Patient Flow Reports runs a local inclusive date-range snapshot from existing scoped appointments, attendance, consultations and patient records. Other report families remain Coming Soon. Metric names, counting bases and cohort options have one contract owner; central page metadata, shadcn cards/popovers/inputs/selectors and the shared table are reused. This is a finite local activity report, not a complete hospital KPI catalogue or historical as-of warehouse.

- Confirmed appointments count current confirmed versions by current scheduled local date; cancelled appointments have their own optional cohort. Recorded arrivals count attendance-entry instants in the selected site's timezone, not reported physical arrival or unique people. Consultations count start instants in that timezone. Unsigned Latest Notes counts currently unsigned latest existing notes on that start-date cohort; no-note is distinct. The cards are independent record cohorts, not a conversion rate or no-show classification.
- Run Report captures rows, names, date range, timezone and generation time together. Changing date controls does not relabel the old results; an invalid range preserves the last valid snapshot. Scoped source changes flag refresh without rewriting that snapshot. External-site changes do not flag this site's report. Detailed records open current authorised local views rather than pretending they are historical snapshots. Unavailable patient associations and unusable metric dates are counted separately and excluded from activity rows; no outside patient name is inferred.
- Browser North Clinic, 2 December: five confirmed appointments, two attendance records and two consultations; same-patient repeated activity is not reduced to unique patients. One latest note is signed and one consultation has no note, yielding zero unsigned latest notes. View Records on Consultations Started shows exactly those two rows. Metric Definition exposes the record/date basis. Keyboard date input produced an end-before-start error without losing the nine included activity rows; restoring the date reran the snapshot. Browser automation's direct native-date fill did not commit a React change, so actual keyboard entry was used for this proof.
- Drill-down identified an existing detail gap: no signed note returned only an empty message. The detail now retains its central heading, actual patient/consultation ID, assigned doctor, started time, attendance and meaningful note state. General detail still lists signed notes; draft content is not newly broadened. Only the assigned doctor sees Draft Note/Continue Draft/Add Addendum as appropriate. Missing specific versions show unavailable. Browser confirmed Mira/CON4 has No Note Recorded and Draft Note for Dr Nandini; administrator sees context without that action. Doctor profile cannot open Reports and returns to My Day. This remains fake profile gating, not production IAM.
- Desktop and 390px report were inspected; document width remains 390px. Pure tests cover India/US timezone date rollover, independent cohorts, scheduled versus recorded versus reported-arrival dates, latest draft versus signed versus no-note, source scope, immutable result rows and stale fingerprints, range/timezone validation and unusable date exclusions. No new clinical note, patient, appointment, payment or other source record was created by reporting.
- Wait-time/capacity/occupancy/clinical-outcome metrics, monetary/resource/work reporting, full denominator/freshness contracts, saved runs/export permissions and real server access/aggregation remain open. No chart dependency is added for a count-and-drill-down slice. No database/API, migration or hosting work.

Evidence: [Patient-Flow Snapshot](expansion-patient-flow-report.jpg), [Invalid Range](expansion-patient-flow-invalid-range.jpg), [Narrow Report](expansion-patient-flow-narrow.jpg), [No-Note Consultation Context](expansion-no-note-consultation-detail.jpg), [Assigned-Doctor Draft Action](expansion-no-note-doctor-action.jpg).

Patient-flow validation: 178 tests / 56 files; typecheck after build, lint, production build, boundary checks (965 modules), catalogue and docs passed. Recovery checkpoint 24 is local only, preserves branch/index and protected database files, and is not pushed. Remaining report/resource/support work continues.

## Resource And Work Report Slices — 2 December 2026

Report hub now links Resource Reports and Work And Exception Reports as normal central sidebar pages. Each runs a scoped local snapshot with its generation time, definitions, cohort selection, actual source links and independent view preferences. The same metric-definition popover is shared with Patient Flow. Report cards use an optional shared two-line label area to align values despite wrapping; other metric-card consumers keep their existing spacing. No new chart/library/dependency is introduced.

- Resource slice currently covers recorded stock holdings, latest source availability and exact opening-plus-movement balances. It counts holding records, not total quantities across different products/units or complete physical inventory. Negative, held/unknown and unestablished-balance cohorts are distinct. Unsupported precision or mixed movement units leaves balance unknown and flags the calculation. Source availability is not clinical suitability, expiry clearance or proof of current physical stock. Equipment, staff, bed capacity and resource utilisation remain outside this slice.
- Browser North Clinic: one original holding `SVR-STK-00000001`, recorded balance 8 Source Unit, Source Available and three movement records. Held/unknown cohort is empty and the holding is not changed. These are the same stock facts already used by dispensing; no purchasing acceptance or supplier credit is converted to stock.
- Work slice reads only records allowed by each existing follow-up/conversation read owner, then bounds site/patient links again. Counts distinguish open follow-ups, explicit proposals awaiting acceptance, explicit deferrals and open request conversations. The all-record table includes resolved/closed history. Messages are not additional assignments. No overdue rule, response-SLA assumption, collector ranking, individual productivity score, QA/work-round model or new assignment mechanism is selected.
- Browser North Clinic: two follow-ups, one resolved and one proposed. Open follow-ups and awaiting acceptance each count one. Clicking the acceptance card filters to Mira's `SVR-FUP-00000002` and opens the original Proposed record, intended receiver Dr Nandini, revision 1, no stated date. Rohan's resolved follow-up remains in the all-record snapshot. No request conversation exists in this clinic's current source. Work report width is 390px at the narrow viewport; tabs/controls stay within the page.
- Snapshots retain their captured rows/states while scoped source changes signal refresh. Unsupported or unavailable associations do not manufacture patient details. Unit tests cover exact stock/unchanged input, negative and incompatible-unit balances, other-site exclusion/fingerprints, independent work states, unavailable patient links and preserved work snapshots. Scope fingerprints are bounded local fake-data mechanisms; production aggregation/caching/access remains later. No database/API, migration, hosting, external action or source-record mutation by the reports.

Evidence: [Stock Resource Snapshot](expansion-resource-report.jpg), [Work Snapshot](expansion-work-report.jpg), [Narrow Work Report](expansion-work-report-narrow.jpg). These screenshots precede the shared two-line label alignment; newer final layout proof follows.

Final resource layout: [Aligned Cards](expansion-resource-report-aligned.jpg), [Narrow Resource Snapshot](expansion-resource-report-narrow.jpg). Resource and work report document widths both measure 390px at the narrow viewport. Validation: 184 tests / 57 files; typecheck after build, lint, production build, boundary checks (972 modules), catalogue and docs passed. Recovery checkpoint 25 remains local and preserves branch/index/protected database files; no push.

## Financial-Source Report Snapshot — 2 December 2026

Financial Reports now runs a scoped local snapshot with supported patient/employer balances and a separate source-record index. The report requires both reporting and financial display capabilities; the report hub filters its links through the central visibility registry. Real field-level/server permissions and financial authority are not enabled by this UI.

- Supported balance metrics use only existing supplied financial summaries and their control checks. No summary, a conflicting summary or an unknown derived balance stays unestablished, displayed as an accessible dash in the compact metric card. Source-report counts are record counts, not transactions, collections or revenue. Repeated related reports can describe the same event. Amounts across source categories are intentionally not totalled.
- Browser North Clinic: six source records—the original collection, supplied claim, two credit/refund requests, supplier obligation and settlement batch. No financial summary establishes a local ledger balance. Claim shows its original 12000 INR claimed amount with latest reported-payout context, not a replacement amount or new hospital collection. Collection remains 5000, supplier invoice remains 1200, refund request remains 1000, unmatched credit request retains unknown amount/INR, and settlement net remains 4980 in their own meanings. Original source links open their existing owners.
- Browser switching to Jaipur Hospital clears the prior snapshot before a new run. The hospital report shows one supplied summary, patient remaining 0 INR and employer remaining 8000, with two responsibility rows for Sanjay and no North source reports. Balance/as-of date remains Not Supplied. The common bill reference opens that actual patient's account, not a newly invented draft bill. North data does not linger under the hospital heading.
- The snapshot retains original source amount meanings, source timing/recipient context and latest activity as captured. Scoped source changes flag refresh without rewriting the result. Missing patient associations exclude unavailable known-patient links; explicitly unmatched reports remain unmatched. No inference from an approved claim, payout report, collection, refund request or supplier credit into another party's balance occurs.
- Browser desktop and 390px were inspected; document width is 390px. The initial North screenshot shows the earlier long unknown label; final compact layout replaces it with the accessible dash, retaining the same unestablished meaning. Unit tests cover no inferred cash/balances, patient/employer separation, unknown-currency requests, source scope, immutable rows and source-refresh fingerprints. Financial forecasting/revenue/aging/period definitions, complete ledgers/authority, approved exports and full management KPIs remain open. No database/API, migration, hosting or financial action.

Evidence: [North Source Records](expansion-financial-report-north.jpg), [Hospital Summary Balances](expansion-financial-report-hospital.jpg), [Narrow Hospital Report](expansion-financial-report-narrow.jpg).

Final compact unknown metrics: [Unestablished Balances](expansion-financial-report-compact-unknown.jpg). Validation: 189 tests / 58 files; typecheck after build, lint, production build, boundary checks (975 modules), catalogue and docs passed. Local recovery checkpoint 26 preserves branch/index/protected database files and is not pushed.

## Personal Saved Report Views — 2 December 2026

Every current report now exposes Save View through one shared shadcn sheet. The sheet previews the actual date/cohort/source selection and captures a name. Saved Report Views is a normal sidebar page with user-and-clinic-owned configurations, readable IDs, rename, recoverable archive/restore and retained versions. This saves filters and a name, not report rows or a financial/clinical snapshot. Per-page table columns/sorting/density remain in their existing actor/site page preferences and are not copied into these saved filters. Exports, scheduled runs, sharing and production access remain open.

- The selection contract is a strict family-specific union: patient flow has dates and cohort; stock resources and work use their own cohorts; financial sources use their own source kind. Results/extra fields and cross-family choices are rejected. Blank names/invalid ranges block saving. An invalid pending selection remains reviewable in the sheet rather than crashing its preview. Stored names are free text; no claim is made that a user-entered name can never contain sensitive information.
- Reopening uses a validated URL on the existing report page. Query choices are bounded to that report's allowed choices. A changed query reinitialises report selection and clears old result state; the report then requires a fresh run. Saved filter URLs neither carry patient results nor grant access. The existing workspace and page-capability boundaries still apply.
- Browser: saved `SVR-RPV-00000001` initially named Clinic Consultations with 2 December dates and Consultations Started cohort. Empty-name save was blocked. Rename to Clinic Consultation Activity retained V1; archive retained V2 and hid the row from active views; Include Archived Views revealed it; Restore made V4 active. History shows all four versions and unchanged selection. Its link opens the normal patient-flow URL with dates/cohort, no result rows until Run Report, then the same two consultations.
- Browser: changing to Jaipur Hospital yields no saved view; switching back retains the North Clinic view. Desktop and 390px list were inspected, with 390px document width. The final action row is compact (57px in comfortable density), while horizontal scrolling stays inside the table. Source clinical/financial records were not changed by save/rename/archive/restore.
- Self-review also found parent Reports and child report both highlighted. The shared page registry now selects one closest visible navigation owner, including for non-navigation detail pages, rather than highlighting every ancestor. Browser confirms only Saved Report Views is highlighted. Group expansion and user choices are preserved. Tests cover closest visible selection and detail/permission fallback.
- Unit tests cover named configuration-only persistence, no source-store changes, strict fields and invalid filters, readable URLs/labels, actor/site ownership, stale/replayed writes, original-version preservation and archive restoration. Browser-local preference/retry guards are not a production API or IAM implementation. No database/API, migration, hosting or external export/sharing action.

Evidence: [Saved View List](expansion-saved-report-list.jpg), [Four Versions](expansion-saved-report-history.jpg), [Fresh Normal Report](expansion-saved-report-reopened.jpg), [Narrow Saved Views](expansion-saved-report-narrow.jpg).

Saved-view validation: 197 tests / 59 files; typecheck after build, lint, production build, boundary checks (982 modules), catalogue and docs passed. Recovery checkpoint 27 preserves branch/index and protected database files without a push. Staff/workforce UI continues next; no QA/work-round design is activated.

## Staff Directory Projection — 2 December 2026

People now exposes Staff and a person detail route under `/people/staff`. These administrative views reuse the existing scoped professional-directory records, references and field definitions. They do not create another person master, employment record, account mapping or clinical authorisation. Separate fake administrative display capabilities guard these pages; the existing broader doctor/staff directory remains its own surface. No production access is granted.

- North Clinic lists Anjali, Dr Nandini and Rohan from the current directory. Dr Nandini opens the same `SVR-PER-00000002` person, existing visiting-professional context and supplied registration reference/source. Directory Active is explicitly a directory state, not proof of active employment, credential verification, scope of practice or login access. Contact fields remain missing where not supplied.
- Staff detail links back to the exact canonical directory record for corrections. Related clinic labels use the same live directory-backed workspace labels as the sidebar, and only accessible clinic associations are displayed. Existing directory association does not prove actual assignment, duty presence or accepted responsibility.
- Read-only label/value layout now has one shared UI package owner, consumed by both the original directory detail and the staff profile; domain field labels/value formatting remain with the directory owner. No duplicate directory data or field form is introduced. Central routes, sidebar metadata, shadcn table/view controls and contextual not-found handling are reused.
- Browser verified Staff queue and person navigation after first dev-route compilation. The initial detail attempt stayed on the list while the new route compiled; direct loading and subsequent normal queue-to-person navigation resolved correctly. Historical console errors from earlier corrected work were not treated as new errors. Formal engagement versions, agency/employer/host roles, site/service responsibilities, cover, credentials, attendance/pay and evidence uploads remain open, and are not inferred from these directory fields.
- No new local source records, fake account grants, database/API, migrations, hosting or personnel decisions. This is a partial staff presentation increment; workforce record capture continues next.

Evidence: [Staff List](expansion-staff-list.jpg), [Person Detail](expansion-staff-person.jpg), [Narrow Person Detail](expansion-staff-person-narrow.jpg). Final person screenshots replace the initial list-only captures.

Staff projection validation: 197 unit tests in 59 files, lint, production build, subsequent typecheck, catalogue, documentation links and boundary checks passed (986 source modules). Database baseline remains unchanged; no API integration, hosting or push.

## Staff Engagement Capture And History

People now has an engagement queue, person-linked capture, detail and revision pages. Shared contracts define meaningful fields and source/date validation; the browser-local owner preserves immutable versions, source-person name/revision and multi-clinic associations. A person, engagement, professional credential, assignment, system account, attendance and pay remain distinct. No real employment, access or clinical-privilege decision is made. Source text is supported; general workforce document storage is not implemented and patient files are not reused.

Browser proof: Anjali captured Dr Nandini Rao's ENG-1 at Jaipur Hospital with North Clinic Jaipur also selected, one person reference at directory revision 2, an appointment reference plus issuer and an explicitly unknown start date. Empty capture was blocked. A designation revision without reason was blocked; an explained revision created V2 and retained V1. The same ENG-1 appeared at North Clinic after the sidebar switch. Narrow layout measured 390px document width at 390px viewport. Unit checks exercise retry, prior-site/version preservation, stale versions, directory revision drift, source pairing, date validation, cross-organisation/site mistakes and non-operations actors.

- [Engagement queue](expansion-engagement-list.jpg)
- [Original engagement](expansion-engagement-detail.jpg)
- [Revision history](expansion-engagement-history.jpg)
- [Narrow engagement](expansion-engagement-narrow.jpg)

Site assignments are the next separate increment; this capture alone does not allocate a room, roster anyone, verify credentials, grant login rights or establish attendance/pay.

Engagement validation: 203 unit tests / 60 files; lint, production build, subsequent typecheck, catalogue, documentation links and boundaries (993 modules) passed. Dirty edits retain their original expected engagement version so later source changes cannot silently replace their basis.

## Site Responsibilities And Cover

People has a clinic-scoped responsibility queue, searchable exact-engagement-version selection, capture, detail and explained revision pages. An assignment retains its source engagement version, person name and designation; changing its basis requires a separate record. A newer engagement version does not rewrite an assignment. No actual clinical privilege, roster, attendance, login or pay result follows from source-state text.

Browser walkthrough: Anjali recorded North consultation responsibility ASN-1 and independent Jaipur Hospital cover ASN-2 for the same doctor and ENG-1 V2. North's ASN-1 was unavailable after switching to the hospital. The hospital record was revised to Hospital Cover Ended, preserving its V1. Switching back to North showed ASN-1 still Reported As Continuing at V1. The engagement basis opened its exact V2 anchor and the staff profile linked to current-site responsibility and multi-site engagement. Narrow detail measured 390px at a 390px viewport, and a fresh narrow capture showed the full title/actions without document overflow.

- [North responsibility](expansion-assignment-north.jpg)
- [Hospital-only change history](expansion-assignment-hospital-history.jpg)
- [North queue after hospital change](expansion-assignment-north-queue.jpg)
- [Narrow responsibility](expansion-assignment-narrow.jpg)

Validation: 209 tests / 61 files passed, along with lint, production build, subsequent typecheck, boundaries (1,000 source modules) and catalogue checks. Tests include independent sites, preserved engagement versions, retry, stale revisions, unavailable sources and operation-duty limits. Documentation navigation checked separately after evidence was saved. No database/API integration, hosted change, posting or push.

## Workforce Attendance Sources

People now has attendance-source queue, capture, detail and explained correction pages, with person and optional exact site-responsibility version links. These distinguish reported presence, absence, return-after-leave declaration, planned duty and service confirmation. No record implies another event or calculates hours, leave entitlement, clinical service, payroll or access. Shared source-attribution fields preserve reported timing independently from recorder/time; unknown calendar dates stay unfilled. The person profile links to its current-site source records. General workforce file storage remains open; patient attachments are not reused.

Browser: WAT-1 retained Dr Nandini's return declaration with unknown exact return date, linked to ASN-1 V1. WAT-2 separately recorded register-reported presence. An explained V2 correction explicitly entered the register's December 2 date; original V1 timing text remains. The queue shows two distinct meanings and source attribution. Narrow detail was inspected at 390px with no document overflow; refreshing the browser after viewport changes resolved a stale screenshot composition, without a layout-code change. Date-only values use the existing civil-date formatter, shared across the workforce details, without timezone conversion.

- [Return declaration](expansion-workforce-return-declaration.jpg)
- [Separate presence and correction history](expansion-workforce-presence-history.jpg)
- [Attendance source queue](expansion-workforce-attendance-list.jpg)
- [Narrow attendance](expansion-workforce-attendance-narrow.jpg)

Unit checks: 215 tests / 62 files passed, including return-versus-presence distinction, no source mutation, retry, immutable corrections, stale revision/person guards, exact same-person/site assignment links and source/date validation. Frontend build/type/lint/boundary/catalogue and documentation checks are recorded below after final formatting. Roster planning, hours certification, actual payroll, leave rules, recruitment decisions and verified credentials remain separate.

Attendance final checks passed: build, subsequent typecheck, lint, boundaries (1,008 modules), catalogue and documentation links. Existing clinical/financial data is unchanged by workforce source captures.

## Shared Local Record Commands

The three workforce owners now reuse one browser-local record/receipt transaction helper. Owner validation failures leave rows, counters and receipts unchanged; retries return the recorded result without rerunning preparation; duty and scope are checked before returning an old receipt or replacing a row. Domain owners continue to validate and append their own histories. Storage keys/signatures remain compatible with earlier browser data.

Browser check after the refactor: existing ENG-1 V2 opened unchanged, an explained V3 clarification saved, and North ASN-1 remained V1 with its original ENG-1 V2 link and a newer-basis notice. Attendance WAT-1/WAT-2 and other existing records were not recreated. [Unchanged assignment basis](expansion-assignment-newer-engagement.jpg).

Validation: 219 tests / 63 files passed, including four direct atomicity/retry/duty/scope checks and the existing workforce domain regressions. Production build, subsequent typecheck, lint, boundaries (1,009 modules) and catalogue passed; docs checked after evidence update. No database/API integration or hosting.

## Facilities Work Requests

Facilities And Services now includes a scoped work-request queue, capture and detail. Overview, Work History and Record Activity tabs separate the original fault, source clarifications and subsequent activity. The activity tab stays mounted so reviewing history does not lose a draft. Shared source-activity form moved from the finance feature into the app-local shared layer and remains consumed by the five financial source owners; its financial history renderer remains finance-specific. The shared record transaction helper is reused with domain-owned work validation.

Browser walkthrough: Anjali captured North Clinic FWK-1, a ceiling-light fault with unknown onset and unverified cause. The fictional reporter surname was entered incorrectly; A1 explicitly clarified Rohan Mehta while retaining the original request. Acceptance without a named team was blocked; A2 named Aravali Electrical Team. A3 reported technician work, A4 a later reception check, A5 reported closure, and A6 a recurring problem. All six remain attributable in history; current activity is Continuing Problem Reported. No utility diagnosis, safety certification, calculated outage/SLA, bed readiness, equipment readiness or financial posting follows. Latest source clarification is visible on Overview without silently changing the original.

Draft-tab check passed; incomplete source activity was blocked and only its disposable unfinished text was discarded through the existing explicit reload confirmation. Hospital queue excluded North's request; returning to North retained one request and its six activities. Narrow tabs/detail measured 390px document width at 390px viewport. Current sidebar ownership was verified from the visible DOM as Facilities Work; browser screenshot composition required a refresh after workspace/viewport changes.

- [Facilities overview](expansion-facilities-overview.jpg)
- [Facilities work history](expansion-facilities-history.jpg)
- [Recurring-fault queue](expansion-facilities-queue.jpg)
- [Narrow facilities detail](expansion-facilities-narrow.jpg)

General facilities document storage is not implemented; patient document references are rejected. Work activity labels describe source reports, not adopted clinical, electrical-safety or HR policy. A repair report does not prove restoration and a reported closure may be followed by another fault report.

Facilities validation passed: 226 unit tests / 64 files, lint, build, subsequent typecheck, boundary checks (1,015 modules), catalogue and documentation links. Protected database baseline remains unchanged.

## Physical Equipment And Service Evidence

Equipment now has a physical-unit queue, source capture and tabbed unit/service detail. Optional product catalogue links retain the exact source revision/name; a catalogue product or stock quantity does not identify a physical unit. Manufacturer serial/model may remain unrecorded with explicit unit-identity context. Source asset references keep their issuer. Service work, verification evidence, custody, standby context and availability statements remain different source facts. Shared source-activity form supports owner-configured searchable selections without moving financial history into generic UI.

Browser walkthrough: North EQU-1 recorded a portable examination light identified by source label ROOM2-LAMP-A, without inventing a manufacturer serial/model or product link. Technician work A1 and later verification evidence A2 both left Availability Not Established. An availability statement without a selected source condition was blocked. A3 explicitly reported available with its source decision basis. A4 reported a later fault; the queue/detail changed to Later Activity Needs Review while preserving the earlier statement. Any later source activity requires review of an earlier statement; a check, standby note or clarification does not silently recertify it.

- [Unit identity at capture](expansion-equipment-overview.jpg)
- [Service and availability history](expansion-equipment-service-history.jpg)
- [Equipment queue after later fault](expansion-equipment-queue.jpg)
- [Narrow equipment detail](expansion-equipment-narrow.jpg)

Narrow detail was inspected at 390px with no document overflow. Tests separately check site/duty scope, stale source product/event references, retry, unknown unit detail, no stock or hospital mutation, rejection of patient-document reuse and separation of report/verification/availability. No device-use permission, technical/safety certificate, clinical protocol, maintenance deadline or payment is inferred. General equipment file storage and verified decision-authority workflows remain open. Source details are immutable at capture; later source clarification uses attributable activity rather than overwriting identity history.

Equipment final checks passed: 233 tests / 65 files; lint, production build, subsequent typecheck, boundaries (1,021 modules), catalogue and documentation links. The review flag also covers later verification, standby and clarification evidence rather than assuming a later note confirms an earlier availability statement.

## Linen Dispatch, Receipt And Corrections

Support Service Work now opens linen/laundry movements and existing facilities work. Linen has a scoped queue, dispatch capture and tabbed detail/activity/history. Sending versus receiving assertions, source quantity/unit/basis, receiving person/place and correction lineage are retained. Unknown quantity or unit is preserved without inventing pieces/kilograms or zero. Different source units and unsafe precision leave comparison unestablished with a reason. Exact decimal arithmetic is reused; no stock, bed-readiness, laundering-quality or financial result is posted.

Browser: North LNM-1 recorded eight individual sheets dispatched by Aravali Laundry. A1 reported receipt of six in PORTION-A, showing a two-piece difference. A2 explicitly corrected the same portion's A1 observation to eight; the current comparable receipt total became eight and difference zero, not fourteen or another delivery. Earlier six-count evidence remains Earlier Source Basis; the correction is Current Source Basis. A3 separately reported a quality concern. Overview shows that concern beside the matching-count comparison; history omits irrelevant blank quantity fields on non-quantity notes. Matching counts do not establish quality acceptance.

- [Original dispatch before receipt](expansion-linen-dispatch.jpg)
- [Six received against eight dispatched](expansion-linen-receipt-difference.jpg)
- [Corrected comparable total](expansion-linen-corrected-count.jpg)
- [Quality concern beside quantity agreement](expansion-linen-quality-and-counts.jpg)
- [Correction and quality history](expansion-linen-history.jpg)
- [Linen queue](expansion-linen-queue.jpg)
- [Narrow linen detail](expansion-linen-narrow.jpg)

Support Service Work hub links and nearest-sidebar ownership were browser-verified. Narrow detail measured 390px with no document overflow. Tests additionally prove independent receipt portions, rejection of duplicate portions without correction, exact latest-observation references, dispatch quantity-correction lineage, unknown/mixed units, overflow, retry/stale/site/duty guards and no stock/hospital mutation. General linen file storage, actual supplier quality/acceptance decisions, laundering operations and vendor billing remain open. Dietary, waste, CSSD and transport remain separate unfinished service slices; the service hub does not imply those workflows are implemented.

Validation: 242 tests / 66 files, lint, build, subsequent typecheck, boundaries (1,028 modules) and catalogue passed; documentation links checked after proof update. No database/API integration or hosting.

## Waste Handover, Destination Receipt And Operator Evidence

Support Service Work now opens waste handovers. The scoped queue/capture/tabbed detail separates generating-period context, reported collection timing, collecting organisation, destination, container count and mass. Counts and mass retain their own source units. Linen and waste reuse the shared `source-quantity-view` contract/comparison; domain owners select the corresponding current observations and meanings. No unit conversion or physical/quality/compliance certification is selected.

Browser WST-1: source handover reported three containers and ten kilograms for NORTH-COLLECTION-1. A1 collector acknowledgement at the clinic left destination comparisons and treatment evidence unestablished. A2 destination receipt, explicitly scoped to the whole consignment, reported three containers and eight kilograms: count difference zero, mass difference two kilograms. A3 updated the exact A2 source observation to ten kilograms; the comparable receipt became ten, not eighteen, while eight remained in history. Treatment and onward evidence remained separate.

A4 added an operator batch account reporting 25 kilograms, with this collection's association uncertain. Saving without an explicit consignment association was blocked. Choosing uncertain retained that batch fact without changing the ten-kilogram consignment comparison. Overview and queue show Consignment Association Uncertain; onward disposal evidence remains Not Recorded. No disposal-complete state, inferred loss/accident, statutory category, handling method, regulatory deadline or contractor authority was generated. A source-reported consignment link is still not independently verified performance or authority.

- [Handover without destination receipt](expansion-waste-no-receipt.jpg)
- [Count agreement and mass difference](expansion-waste-count-mass-difference.jpg)
- [Updated receipt quantity](expansion-waste-updated-receipt.jpg)
- [Uncertain operator evidence](expansion-waste-uncertain-treatment.jpg)
- [Custody and update history](expansion-waste-history.jpg)
- [Waste review queue](expansion-waste-queue.jpg)
- [Narrow waste detail](expansion-waste-narrow.jpg)

Narrow detail measured 390px document width at 390px viewport. Unit checks also cover partial/unknown receipt scope, missing and mixed units, precise update ancestry, stale/retry/site/duty boundaries, evidence reference pairing and unchanged hospital/stock state. General waste file storage, actual contractor/authority verification, treatment/disposal operations and reporting submissions remain unfinished. Current comparison uses the latest whole-consignment source observation; multiple partial-receipt allocation/reconciliation is not implemented or inferred.

Waste final validation passed: 252 tests / 67 files, lint, production build, subsequent typecheck, boundaries (1,035 modules), catalogue and documentation links. Both operator evidence associations are available in queue columns/grouping; matching source quantities do not conceal uncertain treatment context. Protected database files remain unchanged.

## Domain Page Metadata Extraction

Extracted 220 mounted page definitions into 17 domain files, keeping a 64-line `config/navigation.ts` facade. Duplicate-key composition is guarded by the shared registry library; literal page/path typing remains checked. A temporary one-time parity test compared the pre-extraction snapshot with the composed registry, then was removed after passing so later page additions do not depend on a stale migration fixture. The durable receipt records hashes, scope and counts. Three permanent composition regressions and additional negative type checks remain.

- [Exact metadata/sidebar/route parity receipt](domain-page-registry-parity.json)
- [Existing treatment plan opened through page search](expansion-domain-registry-plan-route.jpg)

Browser check: page search found Treatment Plans; its queue retained Mira Sethi's existing PLN-1 V2. Opening the parameterised detail retained its planned intents, earlier source plan/actual-work links and estimate action. The active sidebar owner remained Treatment Plans. No fake records were changed by this metadata-only check. Raw declaration/cross-group enumeration is grouped by domain; actual sidebar ordering within every group was compared and retained.

Validation: 255 tests / 68 files, negative route type-contract checks, build, subsequent typecheck, lint, boundaries (1,052 source modules) and catalogue passed. Documentation navigation checked after evidence update. Database/API integration, hosting and pushing remain deferred.

## Sterile-Supply Set Definitions And Physical Packs

Sterile Supply is linked from the service hub. It has versioned set definitions/content items and separately identified physical packs linked to exact set versions. A definition is not assembled stock or processing evidence; a pack's captured contents basis is not proof of conformity, sterilisation, release or actual clinical use. Source references keep their issuers; unlabelled packs or content quantities can retain explicit uncertainty. The shared source-quantity contract, record transaction helper, version-history values, configured fields, record lists and tables are reused.

Browser: STS-1 V1 described two examination forceps and one tray. SPK-1 captured that exact V1 basis as PACK-A-01, with source identity/custody and contents-check uncertainty, Processing Evidence Not Recorded. A second review tab saved STS-1 V2 with three forceps. The first tab retained its own unfinished four-forceps draft; attempting to save was blocked as stale. The shared Load Current Record action explicitly discarded only that draft and reloaded V2's three-forceps source. The temporary second review tab was closed.

SPK-1 stayed linked to V1 with its original two-forceps snapshot and a newer-contents notice. Its V1 link landed on the actual Contents Version 1 heading below the sticky header. `FormSection` now accepts an optional identity for such source-version anchors. Existing engagement, assignment and workforce-attendance error states also reuse the explicit reload/discard action rather than leaving stale editors without a recovery control.

- [Set definition V1](expansion-sterile-set-v1.jpg)
- [Physical pack captured against V1](expansion-sterile-pack-v1.jpg)
- [Explained set definition V2](expansion-sterile-set-v2.jpg)
- [Stale edit blocked](expansion-sterile-stale-edit.jpg)
- [Exact older contents anchor](expansion-sterile-contents-v1-anchor.jpg)
- [Physical pack queue](expansion-sterile-pack-queue.jpg)
- [Narrow physical pack](expansion-sterile-pack-narrow.jpg)

Narrow pack detail measured 390px document width at 390px viewport. Tests cover immutable pack snapshots across revised definitions, later packs using the newer basis, source-reference/quantity uncertainty, replay, stale versions and site/duty boundaries without stock mutation. Processing cycles, source disposition/release statements, issue/receipt/use/return and verified authority remain separate next work. No technical process, clinical/safety decision or universal instrument tracking rule is selected. General source-file attachment support remains open.

Sterile-set/pack validation passed: 261 unit tests / 69 files; lint, build, subsequent typecheck, negative route type contracts, boundaries (1,063 modules), catalogue and documentation links. Database baseline unchanged. Processing cycles and source disposition/release are the next separate increment.

## Processing Cycles And Source Pack Dispositions

Six additional routes capture scoped processing-cycle evidence, its explained immutable corrections, and separately attributed source pack-disposition statements. Each cycle version retains its exact physical-pack membership and contents snapshots. Source result, processing location/reference and uncertain event timing do not stand in for conformity, validated process parameters, authority or actual use. Unknown machine details are preserved without fabricated units.

Browser: SCY-1 V1 recorded interrupted processing of PACK-A-01, preserving SPK-1's contents V1/two forceps despite the newer set definition. SPD-1 retained a source-reported release against that interrupted version and visibly flagged the conflict. Correcting the source account created SCY-1 V2, reported completed, with an explanation that this corrected the original account rather than recording a second physical cycle. V1 remained intact. The pack showed the earlier conflict plus newer-version/evidence notices; the original disposition did not silently acquire the new basis. SPD-2 separately captured a later statement against exact V2; SPD-1 remained available. Absence of these source-consistency flags is not permission to use the pack.

- [Interrupted cycle and exact contents basis](expansion-cycle-v1.jpg)
- [Conflicting source release flagged](expansion-disposition-conflict.jpg)
- [Explained source correction V2](expansion-cycle-v2.jpg)
- [Later statement linked to exact V2](expansion-disposition-v2-basis.jpg)
- [Narrow disposition detail](expansion-disposition-narrow.jpg)

Narrow detail measured 390px document width at 390px viewport. Tests cover source contradictions, optional unlinked historical statements, immutable pack/version snapshots, unavailable site/pack/version, replay, stale editors/counts and newer evidence detected even when recorded timestamps are identical. Statement history is not a replacement or authoritative clinical release workflow. General source files, actual processing controls, pack custody/use and verified authority remain unfinished. Database/API integration and hosting remain deferred.

Processing/disposition validation passed: 268 unit tests / 70 files, negative route type contracts, lint, build, subsequent typecheck, boundaries (1,072 modules), catalogue and documentation links. Removed the obsolete static pack-processing badge import after lint identified it. No database operation or hosted action.

## Physical Pack Handoffs And Reported Use

Pack detail now links separate immutable dispatch, receipt, use, return, discrepancy and earlier-account clarification records. Sender/receiver responsibility, reported condition, meaningful uncertain timing and association basis are attributed to the supplied source independently from the recording account. Optional prior-account links must belong to the same scoped pack; clarifications require their original account. There is no automatically advanced pack lifecycle or receipt inferred from dispatch.

An optional source disposition basis must belong to the same pack. Use reports can link an exact clinical-work version; the patient/name/work-scope snapshot remains attributed and unchanged by later work revisions. Unknown patient names fall back to their actual local reference. No visit, processing result or release is fabricated to record an incomplete historical account. Source disagreements and later processing/disposition evidence are review notices, not clinical decisions. Patient documents are not repurposed as general support files.

Browser PHF-1 recorded dispatch of PACK-A-01 with receiving acknowledgement outstanding. PHF-2 separately acknowledged receipt against PHF-1. PHF-3 recorded a use association against exact Mira Sethi WRK-1 V2 and SPD-2. Its clinical-work link opened the actual preserved V2 and original P1 source association. PHF-4 separately reported return against PHF-3, with CSSD receipt and item reconciliation still outstanding. Pack detail showed all four records; no extra receipt/reprocessing record or stock movement was created by those reports.

- [Independent dispatch](expansion-pack-dispatch.jpg)
- [Separate receipt and earlier-account link](expansion-pack-receipt.jpg)
- [Use report with exact work/source basis](expansion-pack-use.jpg)
- [Return with receiving still outstanding](expansion-pack-return.jpg)
- [Connected pack history](expansion-pack-handoff-history.jpg)

Tests cover independent facts, missing historical links, retained work-version snapshots, conflicting not-performed work, later evidence notices, same-pack associations, replay, stale counts, workspace/duty boundaries and explanations without fabricated dates. This source capture does not establish validated processing, actual permission, certified inventory reconciliation or an operative record. Item-level accepted-return reconciliation and general source files remain open. Database/API integration and hosting remain deferred.

Handoff validation passed: 274 unit tests / 71 files; build, subsequent typecheck, negative route contracts, lint, boundaries (1,077 modules), catalogue and documentation links. Database files remain unchanged.

## Dietary Requests And Separate Meal-Service Accounts

Dietary Service is linked from the support hub with its own scoped queue, source request capture and tabbed detail/history/activity. A patient and matching hospital stay can be linked when known; group or uncertain source accounts need no invented patient or bed identity. The supplied diet instruction, meal coverage, destination, requested team and quantities remain source facts. No nutrition recommendation or clinical instruction is generated. Shared exact source-quantity validation and activity/form/table/history primitives are reused.

Kitchen dispatch, source instruction change, explicit kitchen acknowledgement, ward receipt, patient intake, nonservice, return, cancellation communication and clarification remain separate accounts. Each names an exact original/changed instruction basis. Later instruction accounts do not cancel prior dispatch or rewrite receipt. Acknowledgement requires the actual change/cancellation it acknowledges; source receipt can retain a different instruction basis from its linked dispatch but flags that discrepancy. No ingredient, meal, tray or patient counts are summed into clinical intake, stock or payment.

Browser DTR-1 links actual Tara Bose PAT-30 and existing STY-2 at Jaipur Hospital. A1 reports one lunch tray dispatched against original instruction A. A2 supplies instruction B for later coverage, preserving A1 and adding a later-instruction notice. Attempted acknowledgement without its actual change was blocked. A3 separately acknowledges exact A2/instruction B. A4 acknowledges ward receipt against original A1/instruction A, preserving the later change and its separate coverage; no patient intake was fabricated. Original request, A1 and hospital/stock facts remain intact.

Self-review corrected the overview: an older source narrative saying acknowledgement was pending is now labelled Source Account At Capture and accompanied by the actual recorded A3 acknowledgement. The original narrative is preserved rather than rewritten. Repeated request-title detail was removed.

- [Patient/stay-linked request](expansion-dietary-request.jpg)
- [Original dispatch and later instruction history](expansion-dietary-instruction-history.jpg)
- [Exact change acknowledgement](expansion-dietary-acknowledgement.jpg)
- [Ward receipt against original instruction](expansion-dietary-ward-receipt.jpg)
- [Current acknowledgement beside original source account](expansion-dietary-current-acknowledgement.jpg)
- [Scoped dietary queue](expansion-dietary-queue.jpg)
- [Responsive dietary detail](expansion-dietary-narrow.jpg)

Narrow layout measured 390px document width at 390px viewport. Switching the queue to North Clinic showed zero hospital requests. Tests cover independent dispatch/receipt/intake, original and changed instruction bases, acknowledgement target, contradictory source associations, group/unknown accounts, cancellation versus acknowledgement, replay, stale activities, patient/stay/site/duty/file boundaries and unchanged hospital/stock records. Current clinical diet validity, effective-time reconciliation, procurement/ingredient issues, contractor payable certification and general files remain open. Database/API integration and hosting remain deferred.

Dietary validation passed: 280 unit tests / 72 files, build, subsequent typecheck, negative route type contracts, lint, boundaries (1,083 modules), catalogue and documentation links. Database baseline unchanged.

## Patient Transport And Independent Journey Evidence

Patient Transport has its own queue, generic request, referral-context request and tabbed detail/history/activity. Coordination owns the routes and repository; the support-service hub links to that same owner. Referrals can open Request Transport with the actual scoped patient/referral association. The captured referral destination/service and known event references remain a historical basis, not a copied external medical record or receiving permission. Referring-person text is not mapped to the pickup-place field: self-review removed that prefill and browser-verified an empty pickup control while retaining patient/referral/destination context.

Requested journey/timing, source operator/reference/issuer and supplied assistance context are captured without prescribing vehicle suitability or clinical transfer criteria. Optional unlinked source identity does not require a fabricated patient. Operator acceptance, vehicle/crew assignment, vehicle dispatch, patient departure, destination arrival, receiving acknowledgement, operator completion, cancellation, exceptions and clarification are different attributed accounts. Named responsibility does not establish an actual grant. No ambulance instructions, statutory criteria or charges are generated. General transport files remain unavailable.

Browser TRP-1 linked actual Mira Sethi PAT-37 and existing RFL-1 as a retrospective source journey ARV-JOURNEY-A. A1 vehicle dispatch did not create patient departure. A2 arrival raised separate missing-departure and receiving-acknowledgement notices. A3 supplied a receiving-team account and cleared only that missing-account notice. A4 supplied the late departure account, preserving the original three records and uncertain actual timing. The journey's selected evidence gaps cleared; this is not an admission, suitability certificate, clinical completion, financial close or record-sharing grant.

The linked referral still displayed its own original arrival/departure gap: transport capture did not silently mutate its separate evidence history. Unit tests additionally cover unavailable patient/referral/site/duty associations, changed source snapshots, operator completion without arrival, cancellation alongside movement, source-only uncertainty, stale counts, replay and cross-journey/file boundaries. Hospital records remain unchanged.

- [Patient/referral-linked journey request](expansion-transport-request.jpg)
- [Vehicle dispatch without pickup inference](expansion-transport-dispatch.jpg)
- [Arrival with missing evidence](expansion-transport-arrival-gaps.jpg)
- [Retained journey accounts](expansion-transport-history.jpg)
- [Separate referral history unchanged](expansion-transport-referral-unchanged.jpg)
- [Transport queue](expansion-transport-queue.jpg)
- [Narrow journey detail](expansion-transport-narrow.jpg)

Narrow detail measured 390px document width at 390px viewport. Clinical transfer decisions, accepted receiving authority, real operator connections, vehicle compliance/readiness, files, commercial settlement and automatic cross-module reconciliation remain open. Database/API integration and hosting remain deferred.

Transport validation passed: 286 unit tests / 73 files; build, subsequent typecheck, negative route contracts, lint, boundaries (1,090 modules), catalogue and documentation links. Database baseline unchanged.


## Readable Record Presentation And Home-Service Intake

Public references remain stable URL/search values and optional lookup columns. Generated reference columns are hidden by default; readable names/descriptions own the mandatory detail links, including older saved column layouts. Explicit Reference visibility choices persist. Record detail headers offer Record Reference → Copy Reference, with confirmation inside the opened menu. Source-issued invoice, accession, registration, batch, pack and operator references are retained. No data identifiers or stored history were rewritten. See the [presentation contract](../../../platform/data/public-identifiers.md#current-ui-presentation--2-december-2026).

Browser proof: searching the hidden patient reference returned Mira Sethi; enabling Reference showed the same value and survived reload, then hiding it restored the readable table. Copy Reference displayed Reference Copied. Mira's treatment-plan revision retained the earlier work and shows the replaced planned work by name; bill draft Work A Billing Review retained its frozen INR 2,000 source and now distinguishes Charge · Version 2 from Clinical Work · Version 2. Selection controls use readable record names. Narrow plan and home-request checks found no generated references in rendered body text. This is representative browser coverage plus a source-wide explicit-public-reference-column check, not a claim that every historical free-text note lacks reference aliases.

- [Readable patient table](identifier-patient-table.jpg)
- [Patient detail](identifier-patient-detail.jpg)
- [Requested reference and copy control](identifier-reference-menu.jpg)
- [Treatment-plan table](identifier-plan-table.jpg)
- [Treatment-plan detail](identifier-plan-detail.jpg)
- [Narrow treatment plan](identifier-plan-narrow.jpg)
- [Readable bill table](identifier-bill-table.jpg)
- [Distinct charge and clinical-work links](identifier-bill-detail.jpg)
- [Dietary history with readable instruction/account labels](identifier-dietary-history.jpg)

Home-Service Requests now has a scoped queue, capture page and tabbed detail/history/activity in the regular sidebar and page registry. It supports optional local-patient association, source-only patient/requester context, requested service/location/timing, instruction gaps, receiving team and payer context. Independent information queries, replies, assessment/acceptance/decline/withdrawal accounts and coordination notes retain their own source attribution. Acceptance does not generate appointments, assignments, clinical work, financial obligations or sharing grants.

Browser HCR-1 linked Mira's existing North Clinic record. A1 requested missing information; A2 linked the reply to that query without implying clinical review; A3 recorded a receiving-team acceptance limited to assessment coordination, leaving date, individual staff, continuing treatment and price unestablished. All three accounts remained in history. Self-review found and removed a generated latest-decision ID, replacing it with the activity meaning and recorded timestamp. The final narrow detail measured 390px document width at a 390px viewport, with no generated reference in rendered body text.

- [Original home-service enquiry](expansion-home-request.jpg)
- [Query, reply and acceptance history](expansion-home-request-history.jpg)
- [Corrected acceptance overview](expansion-home-request-acceptance.jpg)
- [Narrow request detail](expansion-home-request-narrow.jpg)

Unit tests cover scoped patient/site/duty boundaries, source-only requests, independent decisions, cross-request history links, replay and stale activity counts. Files remain unavailable; actual service arrangements, scheduling, field work, handovers and equipment are next UI increments. Real auth, database/API integration and hosting remain deferred.

Validation for this increment passed: 297 unit tests / 75 files, negative route type checks, lint, production build and subsequent typecheck, boundaries (1,098 modules), 30-pin catalogue and documentation links. The protected database baseline is checked again by the local recovery checkpoint.


## Home-Service Arrangements And Source Versions

The regular Home Services sidebar now adds Service Arrangements. List, generic/request-context capture, detail and revise routes reuse the central page registry, shadcn forms/tables and local version store. New arrangements require an available request with a recorded latest acceptance account; this is a source association guard, not a clinical-suitability decision or legal contract execution. Revision can preserve a later withdrawal/end account rather than requiring a fake active acceptance. The request association is immutable. Each version captures exact request event count and decision context, with independent source attribution and optional source reference/issuer pair. Source dates remain optional and formatted as civil dates; uncertain period text does not fabricate dates.

Browser HSA-1 used Mira's HCR-1 acceptance A3. Version 1 preserved the proposed initial assessment, excluded continuing care/procedures, and kept individual staff, exact timing, clinical review, equipment and price unresolved. An attempted revision without a reason was blocked. Version 2 recorded a later source agreement account with a reason while retaining version 1 and the original acceptance basis. A later HCR-1 coordination account A4 triggered New Request Accounts Recorded Since This Version; neither the agreement nor earlier request history was silently rewritten. The original source reference HOME-ASSESS-A and its issuer remain visible; generated references remain in URLs and the optional lookup control. Requests also link back to their arrangements by name/version.

- [Proposed arrangement](expansion-home-arrangement.jpg)
- [Exact request-decision basis](expansion-home-arrangement-basis.jpg)
- [Retained versions](expansion-home-arrangement-versions.jpg)
- [New information notice without rewriting](expansion-home-arrangement-new-information.jpg)
- [Narrow arrangement detail](expansion-home-arrangement-narrow.jpg)

Narrow layout measured 390px document width at a 390px viewport, with no generated references in rendered body text. Unit tests prove blocked unaccepted requests, exact acceptance snapshots, replay/mismatched retry keys, immutable request association, stale request/version guards, explained revisions after withdrawal, source-reference/date/file constraints and site/duty boundaries. Hospital and performed-work stores are unchanged. Source-only acceptance does not generate actual attendance, clinical work, financial postings or sharing authority. Actual service scheduling, staff competence/acceptance, occurrences and equipment custody remain separate next slices; real auth, database/API integration and hosting remain deferred.

- [Request links back to the same versioned arrangement](expansion-home-request-arrangement-link.jpg)

Arrangement validation passed: 304 unit tests / 76 files, production build and subsequent typecheck, negative route type checks, lint, boundaries (1,106 modules), catalogue and documentation links.


## Home-Service Schedule And Assigned Field Work

Service Schedule, allocation capture/revise, My Field Work and service detail now share one scoped local service owner. A source-agreed arrangement and current request acceptance are required to allocate work. The chosen arrangement version, source subject/parties context, local date range, times, clinic timezone, individual assignee and instruction/cover context are preserved. Unknown dates/times remain unknown; time requires its own civil date, and overnight coverage uses distinct dates. This does not check real competence, staffing capacity, treatment suitability, transport or commercial entitlement.

Coordinator accounts can revise allocations, record cancellation and coordination. The currently assigned person independently accepts/declines and records arrival, actual service, interruption and departure accounts. Contributions require acceptance for the current allocation version. A cancellation cannot be bypassed by a later decline/accept within that same version. Source contributions and their original version are retained when future allocation changes; the activity form retains the version it opened against rather than silently attaching unsaved text to a later allocation. File handling remains unavailable. An actual-service account is not a generated clinical procedure, prescription, bill or payment.

Browser HSV-1 linked Mira's HSA-1 version 2 and allocated December 4, 10:00–11:00 Asia/Kolkata to Dr Nandini Rao. The coordinator saw Acceptance Not Recorded. Switching through the normal fake login to Dr Rao showed only My Field Work in the Home Services group, not coordinator intake/arrangement/schedule destinations. Her own queue showed the same allocation. She recorded her own acceptance against version 1; service history contained that acceptance alone, with no arrival or completed work invented for the future planned date. The professional view has no allocation-edit action or commercial-arrangement drill-down. All capability and scope checks here are local fixtures, not server IAM.

The native date-control automation initially populated a displayed value without its change event; validation correctly rejected times without committed dates. Keyboard date changes committed the intended December 4 dates before saving. No input-state bypass or direct browser-store write was used.

- [Coordinator allocation before acceptance](expansion-home-allocation.jpg)
- [Assignee-only My Field Work](expansion-home-field-queue.jpg)
- [Own acceptance without actual service](expansion-home-assignee-acceptance.jpg)
- [Narrow assignee detail](expansion-home-field-narrow.jpg)

Narrow layout measured 390px document width at 390px viewport, with no generated reference in rendered body text. Unit tests additionally cover unagreed/withdrawn request blocks, unavailable assignee/site/duty, retry/stale guards, overnight/uncertain dates, own acceptance and distinct interruption/departure, cancellation bypass and preservation of earlier actual-work accounts after revision. Performed clinical work remains unchanged. Accepted next handovers/cover, equipment custody, real staff/access/capacity controls, comprehensive clinical notes and financial integration remain open. Database/API integration and hosting remain deferred.

Schedule/field-work validation passed: 312 unit tests / 77 files, production build and subsequent typecheck, negative route contracts, lint, boundaries (1,115 modules), documentation links and the unchanged dependency catalogue. Final assigned-work page reload showed the actual linked patient name, no coordinator edit action, retained acceptance and no captured browser-console errors.


## Pending Home-Service Handovers And Receiver Acceptance — 3 December 2026

The regular Home Services group now includes Pending Handovers And Cover. Its scoped queue, service-context capture and detail use the same shared page/table/form/source-activity architecture. A handover retains the exact service allocation version, known activity count, subject context, requested work/limits and original instruction snapshot. Source version/count changes block stale capture. The queue defaults to Pending Work and offers All Handovers for retained completed accounts. Columns, search, sorting, grouping, selection, row preferences and optional Reference follow the shared table contract.

The sender and named receiver record their own responses. Sender controls offer clarification/withdrawal, never receiver acceptance. Only the receiver can accept/decline/progress/complete; progress and completion require acceptance. Sender withdrawal is visibly separate and does not silently remove already accepted responsibility. New work after completion requires a new handover rather than reopening the old account. These are local fixture controls, not real IAM or clinical-delegation certification. A cover request does not allocate a substitute or establish competence/clinical responsibility.

Browser HHV-1 used Mira's existing HSV-1 allocation version 1. Dr Nandini requested Confirm Mira Home Access from Anjali. The sender saw Awaiting Receiver and only sender response choices. After normal fake-account switching, Anjali saw the same record in the handover queue. A premature completion attempt was blocked; her separate acceptance produced Accepted — Work Pending. A later supplied completion account closed only this coordination request, preserving both acceptance and completion. The pending queue then showed zero records; All Handovers recovered the same completed record. The linked service remained allocation version 1 with the original Assignment Accepted event alone: no arrival, care completion, substitute, clinical work or money was created. No external call or message was sent.

Self-review also fixed service-activity draft loss on tab switching by preserving the activity panel while inactive. A browser-entered draft survived Service History → Record Activity, and navigation raised the existing unsaved-change guard. Only that verification draft was discarded before handover capture. Narrow handover layout measured 390px document width at 390px viewport; generated references were absent from rendered body text. No browser-console errors were captured at the checked handover page.

- [Original unaccepted handover](expansion-home-handover-request.jpg)
- [Receiver queue](expansion-home-handover-queue.jpg)
- [Separate receiver acceptance](expansion-home-handover-acceptance.jpg)
- [Retained acceptance and completion](expansion-home-handover-completion-history.jpg)
- [Completed account in All Handovers](expansion-home-handover-all-records.jpg)
- [Original service history unchanged](expansion-home-handover-service-unchanged.jpg)
- [Narrow handover detail](expansion-home-handover-narrow.jpg)

Unit tests cover pending capture, exact source snapshots, participant/site boundaries, self/unavailable receiver, stale source/activity counts, replay/mismatched keys, receiver-only acceptance/completion, sender withdrawal versus accepted work, decline/clarification, closed-account preservation and unavailable files. The service store stays unchanged by handover actions. Actual staff cover/reallocation, clinical delegation, general attachments and equipment custody remain open. Database/API integration, real authentication, hosting, live messaging/payments and QA/work rounds remain deferred.

Handover validation passed: 319 unit tests / 78 files, production build and subsequent typecheck, negative route contracts, lint, boundaries (1,121 source modules), 30-pin catalogue and documentation links.


## Home Equipment Supply And Custody — 3 December 2026

The Home Services group now includes Equipment Supply And Custody, generic capture, service-context capture and detail. Known physical units reuse the existing Equipment owner; unknown/unlinked source identity does not require a fabricated asset, service or local patient. Optional associations carry exact service version/activity count and equipment activity count, with stale-source guards. Source parties, recipient/location, requested supply/instruction scope and commercial context are separate. A selected known unit shows its current source availability account before capture; captured identity/reference/issuer/availability remain historical. The service links back to its supply records, and coordinators can open the existing asset history.

Dispatch, delivery, recipient receipt, installation/training, reported use, pickup, return receipt, condition, fault/discrepancy and clarification are independent attributed accounts. Receipt may preserve an unlinked partial source, but only an explicitly linked recipient receipt clears its specific delivery gap; only a linked return receipt clears its pickup gap. Links must belong to the same custody record and appropriate source kind. These documentary checks do not determine real custody, safety, competence, treatment suitability, technical release, stock balance, rental amount or refund entitlement. Files remain unavailable.

Browser HES-1 linked Mira's existing HSV-1 allocation version 1 and existing ROOM2-LAMP-A Equipment record. A1 reported delivery to a coordination holding desk and raised the missing recipient-receipt account. A2 explicitly linked receipt and cleared that gap alone. A3 reported return pickup and left a missing-return-receipt notice. All three remained in custody history. Equipment History still showed Later Activity Needs Review with its own original source asset reference: custody capture did not clear its prior fault or change its master history. The service's own assignment and completed coordination handover stayed separate. No clinical use, invoice, payment, refund or external contact was performed.

- [Source supply request](expansion-home-equipment-request.jpg)
- [Delivery without inferred receipt](expansion-home-equipment-delivery-gap.jpg)
- [Linked recipient receipt and pending return history](expansion-home-equipment-custody-history.jpg)
- [Equipment master still awaiting review](expansion-home-equipment-master-unchanged.jpg)
- [Scoped custody queue](expansion-home-equipment-queue.jpg)
- [Narrow supply detail](expansion-home-equipment-narrow.jpg)

Narrow detail measured 390px document width at 390px viewport, with no generated reference in rendered body text and no captured console errors at the checked page. Unit tests cover unknown identity/independent supply, delivery-versus-receipt, pickup-versus-accepted-return, known unit snapshots without master mutation, source/clinic/participant boundaries, stale service/unit/activity bases, retry/mismatched keys, unavailable files and unchanged historical service basis. Wider consumable quantities, multi-unit substitutions, actual service/technical authority, device use reconciliation, rental finance, real access and files remain unfinished. Database/API integration and hosting remain deferred.

Home-equipment validation passed: 327 unit tests / 79 files, production build and subsequent typecheck, negative route contracts, lint, boundaries (1,128 source modules), catalogue and documentation links.


## Record Correction Requests And Source-Owned Results — 3 December 2026

Records And Coordination now contains Record Correction Requests with pending/all-history queue, generic/patient/document-context capture and detail/history. Patient and document detail expose Request Correction. Selection uses exact source references plus revision or source stamp; a dirty editor keeps its selected snapshot and asks before changing source. The initial typed source families are local patient particulars, supplied document metadata and signed clinical-note versions. This is not an edit-any-record facility or a new global identity/correction authority.

Requests retain source/patient/owner metadata, requester/claimed-authority context, requested scope/reason and independent source attribution. Patient particulars route to scoped registration functions, document indexing to the local operations owner, and signed notes to their actual author. Participant-scoped response actions keep requester information/withdrawal separate from owner acceptance/decline/information request/decision/result accounts. Decisions and acceptance do not mutate sources. Result linking requires acceptance and an available later compatible record for the same patient/source purpose: a higher revision of the same patient, a separately supplied replacement document, or a higher signed note version on the same consultation. Linking records the owner's account, not an automatic assertion that every requested content change is correct or legally authorised.

Existing domain workflows still own the actual changes. Result metadata is retained independently; links to patient/consultation pages are labelled as current record views, while the captured original/result revision remains explicit. Document content is not opened, signed or released by a request. Current file metadata/hashes are source-selection evidence, not proof that original contents were read or clinically reviewed. General request attachments remain unavailable.

Browser RCR-1 was created by Anjali for Mira's patient-particulars revision 3 and assigned to Rohan. The original preference was Tamil. Through the normal fake login, Rohan found the same request in his scoped queue and accepted it; opening the patient showed Tamil unchanged. Rohan used the existing patient edit route to save English and Hindi as revision 4. The correction request still retained revision 3 and showed that its source basis differed from the current record. Rohan then explicitly selected revision 4 as the result and recorded a separate result-link account. Acceptance and result remained in history; Pending Requests became empty and All Requests retained RCR-1. No clinical notes, document contents, patient name, identifiers, charges or other histories were rewritten.

Shared task-command display capabilities are used for record coordination. A regression check keeps New Clinical Follow-Up restricted to its actual clinical-write capability as well, so enabling generic record tasks does not expose that doctor-only form to registration, nursing or operations actors. All permissions remain local fixture checks; real source/field/approval/IAM policy and server enforcement are not certified here.

- [Original correction request](expansion-correction-request.jpg)
- [Named source-owner queue](expansion-correction-owner-queue.jpg)
- [Patient source unchanged after acceptance](expansion-correction-accepted-source-unchanged.jpg)
- [Separate acceptance and exact result metadata](expansion-correction-result-history.jpg)
- [Completed request retained in All Requests](expansion-correction-retained-queue.jpg)
- [Narrow correction detail](expansion-correction-narrow.jpg)

Narrow detail measured 390px document width at 390px viewport with no generated reference in rendered body text. No captured browser-console errors were observed at the checked page. Unit tests additionally prove source immutability on request/decision, exact later patient revision, signed addendum via the existing clinical owner without original-note overwrite, separate replacement-document linkage, cross-patient/source/site/owner boundaries, stale source/activity counts, replay/mismatched keys, closed-result preservation, unavailable files and clinical-follow-up route isolation. The document unit fixture checks metadata only, not physical file replacement/download. Wider claim/lab/finance/source correction families, actual verification/delegation, cross-operator propagation and recipient notices remain separate future work. Database/API/auth integration, hosting, live external actions and QA/work rounds remain deferred.

Correction validation passed: 335 unit tests / 80 files, production build and subsequent typecheck, negative route contracts, lint, boundaries (1,137 source modules), catalogue and documentation links.


## Record-Sharing Requests And Exact Selection Review — 3 December 2026

Records And Coordination now has a scoped Record-Sharing Requests queue, request capture, selection/revision and tabbed detail. Requests preserve patient, requester context, purpose and proposed recipient, with a separately named local reviewer. Selection versions retain exact document reference, name, stored hash and purpose, recipient, scope/exclusions, source restrictions and attribution. Freezing records immutable selection metadata; it does not verify physical file contents, seal an archive, read or transmit a file, or grant continuing access.

Recipient identity, authority and restriction checks are independent source accounts for the exact selection. Approval requires all three current checks to be recorded satisfied. Its exact verification references are retained; a changed check requires a fresh approval basis before a release account can be recorded. Release accounts link to the exact approval; receipt accounts link to the exact release, including older versions. A differently reported recipient is preserved and flagged rather than silently treated as authorised. Participants and the named review function are separate local fixture boundaries, not real IAM or a legal authority policy.

Browser walkthrough: Rohan created Mira Personal Copy Request for Mira Sethi and named Anjali as reviewer. Rohan had no selection/review controls. Anjali proposed version 1 containing only the existing supplied `rikuj-patient-evidence.txt` metadata for Mira self-collection. Approval before the three checks was blocked. Anjali then recorded the checks, approval, release account and explicitly linked receipt account. No file was sent, downloaded, printed or opened by these actions. A version 2 proposal changed the collector to Ravi with authority expressly unestablished. It remained a draft with all three checks Not Recorded; version 1 retained its original checks/approval/release/receipt. Being a husband or appointment contact supplied no authority. Final browser review verified readable check/approval/release basis labels and selection recorded/frozen attribution.

- [Original request](expansion-sharing-request.jpg)
- [Exact selection draft](expansion-sharing-selection-draft.jpg)
- [Approval blocked before checks](expansion-sharing-approval-blocked.jpg)
- [Separate checks](expansion-sharing-checks.jpg)
- [Release account](expansion-sharing-release-account.jpg)
- [Approval, release and receipt history](expansion-sharing-review-history.jpg)
- [New collector starts separate review](expansion-sharing-new-recipient-review.jpg)
- [Both selection versions retained](expansion-sharing-selection-history.jpg)
- [Narrow detail](expansion-sharing-narrow.jpg)

Narrow detail measured 390px document width at a 390px viewport with no generated reference in rendered body text. Final checked page captured no browser-console errors. Unit tests cover scope, absent/unfrozen/stale checks, exact source metadata, stale verification basis, revised recipient, late prior-version receipts, mismatch preservation, retries and unchanged patient sources. Document tests exercise metadata only. General attachments, actual identity/authority verification, source holds and legal rules, external sharing/receipt verification, physical-file controls and server enforcement remain unfinished.

Validation passed: 344 unit tests / 81 files, production build followed by typecheck, negative route contracts, lint, boundaries (1,144 source modules), 30-pin catalogue and documentation links. Database/API integration, hosting, live external actions and QA/work rounds remain deferred.


## Referral Laboratory Work — 3 December 2026

Diagnostics now contains Referral Laboratory Work with queue/capture/detail and context capture from an accepted laboratory test item. Each outside-work record concerns one exact accepted item, separately from other accepted/declined items. Optional known local material is checked against that request/item and snapshotted with source custody counts. Unknown or outside-only material stays explicit without a fabricated specimen, collection or consultation. A changed request/material snapshot blocks stale capture; subsequent changes remain visible rather than rewriting the original referral.

Independent source accounts cover outside acceptance, material dispatch, material receipt, report receipt, queries/replies, cancellation and exceptions. Only a receipt explicitly linked to its dispatch clears that dispatch evidence gap; unlinked receipt and cancellation/movement conflicts remain reviewable. Report metadata keeps outside title/author/reference/issuer and version/association context. An amendment links its preceding report within this referral, preserving both; receipt of either report is not local test performance, verification/release, patient delivery or clinician review. General files remain unavailable.

Browser walkthrough: Leela's existing source-only laboratory request retained Accepted Test A and Declined Test B. From Test A, Anjali captured outside work for Lakeside Reference Laboratory with no local specimen link and explicit uncertainty. A supplied dispatch account raised a missing-linked-receipt notice. A receiving account linked to that dispatch cleared that notice alone. The original outside report and an explicitly linked amendment retained their respective source authorship/reference/version context. A dirty report draft survived switching to history and back. The queue showed the same work and no outstanding documentary gap. Its original local request still showed both specimen labels, original completed local work and original local report; no source records were overwritten or new clinical review asserted.

- [Request and source context](expansion-lab-referral-request.jpg)
- [Dispatch awaiting receiving evidence](expansion-lab-referral-dispatch-gap.jpg)
- [Outside amendment and original history](expansion-lab-referral-amendment-history.jpg)
- [Original local laboratory work retained](expansion-lab-referral-source-unchanged.jpg)
- [Referral work queue](expansion-lab-referral-queue.jpg)
- [Narrow referral detail](expansion-lab-referral-narrow.jpg)

The first browser fixture was saved by an already-loaded client using the earlier provisional report-like prefix. Its route/reference remains unchanged to preserve local history. Fresh captures use the distinct LRF prefix, guarded by a unit assertion; the existing laboratory-report namespace is untouched. This is a fictional browser fixture, not an identifier migration or API/database integration.

Shared source activity forms now support domain-owned activity-specific field groups: outside report fields appear only for report capture and clear when changing away from that action; common fields and existing unsaved-change protection remain. No new component library or dependency was added. Narrow detail measured 390px document width at a 390px viewport; generated references were absent from rendered body text and the checked page captured no console errors. Unit checks cover exact source snapshots, cross-item/site/duty boundaries, source-only capture, late reports, amendment lineage, linked receipt/query resolution, malformed metadata, unavailable files, stale/replayed commands and unchanged source stores. Multi-specimen portion reconciliation, actual custody/suitability, reports/files, partner exchange, clinical review linking, real authority and finance remain unfinished.

Validation: 352 unit tests / 82 files; final production build, subsequent typecheck, negative route contracts, lint, boundaries, catalogue and documentation checks are recorded with this increment's recovery receipt. Database/API/auth integration, hosting, live external actions and QA/work rounds remain deferred.


## Pharmacy Collection And Delivery Work — 3 December 2026

Pharmacy And Stock now includes Fulfilment Work, capture, supply-context capture and tabbed detail. The initial slice links one prepared local supply to its exact issued prescription version/item and source snapshot. Recipient/collection basis, place, requested timing, optional limited-purpose contact and requested scope remain separate from acceptance or actual movement. Stale source capture is blocked; a later changed supply is flagged while the earlier snapshot remains. Source supply handover, actual stock movements, patient medicine administration and money are independent owners. This slice does not create a new pharmacy sale, entitlement or authorised delivery.

Acceptance/readiness, delivery dispatch, counter handover, recipient receipt, failed collection/delivery, return movement, returned-item receipt, cancellation and discrepancies are independent source accounts. Movement observations use shared exact-decimal quantity/unit/uncertainty contracts. Only exact same-unit linked receipt correspondence clears that movement's documentary gap. Partial, unknown, unlike-unit and multiple active receipts are not summed into presumed fulfilment; different recipient text stays visible for review. A source correction must retain the same action and linked movement, name the prior account and explain the change; original history stays visible and revised receipt evidence can reopen a gap. No quantity calculation certifies physical custody, identity, authority, quality, safe supply or actual recipient understanding.

Browser walkthrough: Mira Collection Receipt Follow-Up retained the existing two-unit prepared supply, original prescription version 2 and already separate source handover. It concerned documentary follow-up of the original collection, not a second dispensing. A counter-handover source account created a receipt gap. An initial linked one-unit receipt left the gap and quantity review open. A later explicitly linked correction clarified that two units were originally received, distinguishing the already-recorded later one-unit return. The exact receipt gap cleared, with the first one-unit account visibly marked Earlier Account — Correction Retained. The original prepared supply/handover and its existing return-receipt link were still present. No second outgoing movement, physical delivery, restock, administration, invoice or refund was performed.

- [Supply-linked request](expansion-fulfilment-request.jpg)
- [Handoff awaiting receipt](expansion-fulfilment-receipt-gap.jpg)
- [Partial receipt remains unresolved](expansion-fulfilment-partial-receipt.jpg)
- [Correction and original receipt history](expansion-fulfilment-corrected-receipt-history.jpg)
- [Original supply/return retained](expansion-fulfilment-original-return-unchanged.jpg)
- [Fulfilment queue](expansion-fulfilment-queue.jpg)
- [Narrow history](expansion-fulfilment-narrow.jpg)

Self-review also removed a generated reference from the existing dispensing table's accessible row-selection label; patient/item descriptions now label that control. Stable routes, hidden reference search/columns and source-issued supply references remain. Narrow detail measured 390px document width at a 390px viewport with no generated references in rendered body text. The checked page captured no console errors. Unit tests cover exact prepared source, missing handover independence, scope/duty, stale source/history, retries, corrected and partial quantity correspondence, unlike/unknown units, recipient differences, multiple portions, separate returned-item receipt, malformed links, unavailable files and unchanged stock/supply/administration stores. The controls use shared shadcn/table/form/source-activity infrastructure; no new dependency.

Validation: 360 unit tests / 83 files. Production build, subsequent typecheck, negative route contracts, lint, boundaries, catalogue and documentation checks are recorded in the recovery receipt. Wider dispensing authority, safety/quality decisions, external orders, whole-order/multi-line and partial-portion reconciliation, contact verification, actual logistics, files and financial allocation remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work rounds remain deferred.


## Scoped Financial Period Review — 3 December 2026

Accounts now has Period Reviews, capture, explained snapshot revision and tabbed detail/history. Each review identifies entity/account/source period/cutoff, optional independently known civil dates, currency, signed opening/net/closing positions, position/sign/source meaning, unresolved work and source attribution. Missing source values remain unknown. Exact decimal comparison displays opening plus net movement and reported-close difference only within this stated source basis; it does not aggregate patient charges/payments, classify unknown funds, infer accounting recognition or create a balancing receipt. Numeric agreement does not establish correct purpose, completeness or authority.

Optional selected settlements retain exact source snapshots and history counts, with stale-capture guards and an explicit source-basis refresh. Different currencies cannot be silently combined. Preparation, review, discrepancy/residual follow-up, source close, source reopen and clarification accounts bind to an exact review snapshot and retain source reviewer/function, decision/authority limits and remaining work. These record supplied documentary accounts; there is no ledger posting, period lock, application approval, statement signing or complete facility close. Nonzero balances and unresolved scope are preserved. A later snapshot inherits no earlier review; an activity editor stays bound to the version on which it opened and rejects stale history/version changes.

Browser example: North Account B — December Position Review deliberately used an isolated source scope, separate from existing patient collection/settlement fixtures. Snapshot 1 reported opening INR 1000, net movement INR 200 and closing INR 1300; exact difference INR 100 remained visible. A separate source review recorded that the difference was unexplained. A source clarification corrected the transcribed closing to INR 1200 in snapshot 2, preserving snapshot 1 and its original review. No balancing receipt or new monetary movement was created. Queue showed difference zero and Not Recorded For This Snapshot, proving the prior review was not inherited. A supplied source close statement was then separately recorded against snapshot 2 with its nonzero carried INR 1200 position and explicit account exclusions. Snapshot history and both source accounts remained distinct. No claim was marked paid and no real hospital/accounting period closed.

- [Original unexplained source difference](expansion-period-unexplained-difference.jpg)
- [Corrected nonzero position](expansion-period-corrected-nonzero-position.jpg)
- [New snapshot has no inherited review](expansion-period-new-snapshot-unreviewed.jpg)
- [Close statement and earlier review keep their versions](expansion-period-source-close-history.jpg)
- [Both source snapshots retained](expansion-period-snapshot-history.jpg)
- [Narrow source accounts](expansion-period-narrow.jpg)

Narrow detail measured 390px document width at a 390px viewport with no generated reference in rendered body text; checked page captured no console errors. Unit tests cover exact signed/negative/incomplete positions, supported-precision limits, nonzero closing positions, unapplied source difference without invented money, unchanged financial stores, exact source snapshots/currency, stale source/history/revision, explained revisions, review inheritance, source close/reopen history, invalid ranges, site/duty boundaries, files and replay. Validation passed: 368 unit tests / 84 files, production build, subsequent typecheck, negative route contracts, lint, boundaries (1,165 source modules), 30-pin catalogue and documentation links. Actual accounting-policy/posting/approval/close enforcement, complete source reconciliation, attachments, real access and integrations remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work rounds remain deferred.


## Restricted Incidents And Grievances — 3 December 2026

Facilities And Services now has separate Incidents and Grievances queues, report capture and tabbed detail. Reports retain source category/uncertainty, occurrence/place, affected-person context, original narrative, actions already reported, response contact/language/purpose, disclosure limits and source attribution. Optional local patient associations are checked without inventing a patient for an unestablished identity. The user recording a report remains separate from the reported complainant or affected person. No severity, cause, blame, clinical harm, legal duty or response deadline is inferred.

Fake fixture visibility is limited to the actual recording reporter and named receiving function in that clinic. The named receiving function must have the separate local case-review duty; sharing a clinic, viewing the same patient or having a clinical title does not add case participation. Accounts have explicit Owner Only versus Reporter And Owner audiences. Reporter actions are limited to their reply, clarification, response receipt and own withdrawal. Shared related-account choices exclude internal evidence. Internal notes do not affect the reporter's latest-visible-account or follow-up summaries. These are client-local fixture checks with fictional data, **not real confidentiality or server IAM enforcement**; browser storage is not a security boundary.

Independent accounts preserve acceptance, questions/replies, investigation, implementation, effectiveness, response preparation, response communication, response receipt, source resolution/reopening, withdrawal and clarification. Query replies link their exact query; communicated response links its prepared account; receipt links that communication. Effectiveness accounts link an exact implementation; one review does not silently cover another action. Source resolution or withdrawal does not certify effectiveness, patient safety, legal disposition or actual response receipt. No actual messages or files are sent. Claim QA/work rounds are not introduced.

The UI exposed a canonical documentation gap: C41 had incident read queries and a grievance write contract, but no independent grievance read projections. Existing execution docs now include `c41.grievances.search` and `c41.grievances.detail` with separate capability/projection names, permitted grievance fields and explicit restricted scope. The generated catalogue and static execution validation were refreshed. No runtime API, query execution, database schema, migration or real grant was added.

Browser grievance: Rohan recorded Reception Waiting-Time Concern and named Anjali as receiver, without inventing a local patient association or a verified waiting duration. Anjali recorded an owner-only preliminary investigation containing a unique internal-evidence marker, then a separate limited question explicitly shared with the reporter. Rohan saw only the shared question, could select only that accessible related account and supplied an exact linked reply. Internal narrative/evidence and investigation actions were absent from his rendered history/related choices. An unrelated doctor opening the same saved direct link saw Restricted Case Not Available In This Workspace.

Browser incident: Dr Nandini recorded Handoff Acknowledgement Concern as a separate source report with unestablished patient/timing/cause. Anjali then recorded an owner-only implementation statement; the page still displayed Implementation Reported; Effectiveness Review Not Recorded. No safety closure, harm conclusion or actual investigation finding was fabricated.

- [Original reporter grievance](expansion-grievance-reporter-original.jpg)
- [Receiver-only investigation](expansion-grievance-internal-account.jpg)
- [Reporter sees shared question only](expansion-grievance-reporter-shared-only.jpg)
- [Exact shared reporter reply](expansion-grievance-shared-reply.jpg)
- [Unrelated account direct-link denial](expansion-grievance-unrelated-account-denied.jpg)
- [Narrow reporter history](expansion-grievance-narrow.jpg)
- [Separate original incident](expansion-incident-original.jpg)
- [Implementation with effectiveness still pending](expansion-incident-effectiveness-still-open.jpg)

Narrow reporter detail measured 390px document width at a 390px viewport; generated references and the internal evidence marker were absent from rendered body text. Checked grievance/incident pages captured no console errors. Unit tests cover reporter/receiver/other-staff/site boundaries, private versus shared evidence, hidden follow-up/related choices, exact query/response/receipt/effectiveness links, multi-action review, withdrawal/resolution/reopening history, unavailable patient/receiver/files, retries and stale saves. Validation passed: 377 unit tests / 85 files, production build, subsequent typecheck, negative route contracts, lint, boundaries (1,174 source modules), 30-pin catalogue, documentation links and execution-contract self-tests.

Actual field/server access, source delegates, independent accepted action ownership, investigation/effectiveness criteria, urgent escalation, statutory reporting, cross-case links, representative verification, channel/receipt verification, attachments and formal closure remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work-round design remain deferred.


## Template And Option Configuration — 3 December 2026

Administration now contains Templates And Options with a scoped queue, separate message/option capture, explained revisions, detail, previews, source approval accounts and version history. Stable configuration kind/code cannot be changed within a definition; same-kind duplicate codes are blocked within a clinic. Old versions retain their original text/labels/tones and source provenance. New versions inherit no approval. Approval capture stays bound to the version on which it opened; stale/duplicate facts are rejected and dirty source text is preserved for reload recovery. Source approval is a documentary account, not actual publishing authority or activation.

Initial message definitions contain plain text with an allowlist of patient-name, clinic-name and stated appointment date/time placeholders, intended channel/audience/purpose and source context. Unknown/malformed placeholders are blocked. Preview uses explicitly editable example values, not an automatic patient/chart lookup, and substitution is nonrecursive plain text rendered through React text content. There is no template expression evaluation, HTML execution, field discovery from database schema, recipient selection or sending. Real message/consent/channel contracts remain separate. Initial option sets contain unique stable codes, labels and the shared neutral/positive/attention/critical semantic palette; selectable preview and status chips reuse the existing shared controls. This does not activate a workflow transition, create a status vocabulary or rewrite historical record labels.

Browser options: Document Receipt Options version 1 used Needed/Received with attention/positive tones. Search in the shared selector narrowed to Received. An explicit source approval account attached to version 1. A version 2 changed Needed's label to Awaiting while retaining the stable needed code and supplied meaning. Version history kept version 1 and its approval; version 2 and the queue showed no approval account. Existing operational document and workflow stores were untouched. Browser message: an undeclared unknown-field placeholder blocked save without losing entered fields. The corrected allowlisted Appointment Desk Message was saved; preview text changed from Mira Sethi to Leela Desai when editing its example name, keeping stated date/time and zone literal. No patient fact was loaded, updated or sent.

- [Configured option chips and selector](expansion-config-option-preview.jpg)
- [Old approval and revised definition history](expansion-config-option-version-history.jpg)
- [Unknown placeholder blocked](expansion-config-unknown-placeholder-blocked.jpg)
- [Editable plain-text preview](expansion-config-message-preview.jpg)
- [Version/approval queue](expansion-config-queue.jpg)
- [Narrow message preview](expansion-config-narrow.jpg)

Narrow preview measured 390px document width at a 390px viewport with no generated references in rendered body text; checked page captured no console errors. Unit tests cover placeholder allowlist/grammar/nonrecursive text, missing preview values, unique option codes and palette, scoped duplicate/identity protection, explained/stale revisions, version-specific approval, retry/duplicate facts, actor/site boundaries and unchanged clinical/scheduling stores. Validation passed: 384 unit tests / 86 files, production build, subsequent typecheck, negative route contracts, lint, boundaries (1,182 source modules), 30-pin catalogue and documentation links. Broader forms/documents, effective/applicability policy, locale/channel/length rules, source authority, actual runtime bindings, server enforcement and message delivery remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work rounds remain deferred.


## Connection Metadata And Delivery Exception Review — 3 December 2026

Administration now has Connections with metadata capture/revision/history and a separate Delivery Exceptions queue/capture/detail/source history. Metadata contains provider/service purpose, owning account alias, optional bare HTTPS origin, stated transaction scope, source configuration/verification limits and attribution. Origin validation rejects user credentials, paths, query strings and fragments; no credential fields, request/response bodies, health probe, service-role client or actual provider connection is added. Unknown origin/readiness may remain unknown. Definitions are versioned with explained revisions; old exchange records retain their exact captured metadata version.

An exception preserves intended exchange, original source operation reference plus issuer, failure/uncertainty context, next responsible function and source evidence. Separate documentary accounts describe outcome confirmation, retry review, source attempt, acknowledgement/receipt, duplicate/replay review and clarification. Only specifically recorded confirmation/attempt statements change Latest Recorded Source Outcome; a retry-review request or an acknowledgement does not itself establish remote execution. Receipt must link its exact confirmation/attempt within the same exchange. No local action sends, retries, schedules an outbox worker, calls a provider or creates a replacement logical operation. A source-reported completed effect would still not prove clinical review, money realisation or human comprehension.

Browser example: Lakeside Report Exchange metadata version 1 used a reserved example origin and an account alias only. Report Handoff Outcome Unconfirmed retained source request LS-EX-03 and a reported timeout without inferring failed-before-effect. A retry-review account left Not Established and the prior-outcome/duplicate-risk notice intact. A later supplied source confirmation reported no effect for the same request/account; the latest recorded source outcome changed to Source Reports No Effect while the timeout and review history stayed intact. No actual retry was executed. A later metadata revision clarified the account label in version 2; reopening the exception still showed Captured Metadata Version 1 and a newer-metadata notice. Original source request and accounts remained unchanged.

- [Source connection metadata](expansion-connection-metadata.jpg)
- [Uncertain original exchange](expansion-delivery-uncertain.jpg)
- [Retry review leaves uncertainty intact](expansion-delivery-retry-review-still-uncertain.jpg)
- [Exception retains original connection basis](expansion-delivery-original-connection-basis.jpg)
- [Confirmation and prior review history](expansion-delivery-confirmation-history.jpg)
- [Delivery-exception queue](expansion-delivery-exception-queue.jpg)
- [Narrow source history](expansion-delivery-narrow.jpg)

Narrow detail measured 390px document width at a 390px viewport with no generated reference in rendered body text; checked page captured no console errors. Unit tests cover origin/credential-shaped-input restrictions, unavailable source files/payloads, immutable version association, stale new capture, exact source reference/issuer, site/duty boundaries, uncertainty versus review/receipt, cross-exchange/wrong-kind links, replay/stale history and a network spy observing no fetch during retry-review capture. This is bounded local proof, not external-provider or server-security certification.

Validation passed: 391 unit tests / 87 files, production build, subsequent typecheck, negative route contracts, lint (after removing one unused import), boundaries (1,192 source modules), 30-pin catalogue and documentation links. Actual provider account/secret setup, authorisation, transport/partner idempotency, callbacks, inbox/outbox/leases, payload evidence, source identity matching, live replay and reconciliation policy remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work-round design remain deferred.


## Restricted Payroll Interface Work — 3 December 2026

People now includes Payroll Interface Work with queue, capture, exact engagement-context capture, explained input revisions and tabbed detail/history. It preserves an actual sourced engagement version/person/employer/site scope rather than equating a login, directory entry, hospital badge or attendance record with employment or pay entitlement. A separate local payroll duty is required, along with all related engagement sites for the stored snapshot. Historical engagement versions may be used for their actual source period without rewriting the source engagement. Real salary/self-service/delegation/field-access policy remains unimplemented.

Proposed period/input/terms/attendance/leave/adjustment context stays narrative source evidence. No payable-day, leave-treatment, gross/net/statutory/tax computation or live approval is selected. Separate attributed accounts record source input review/approval, external payroll result, payment instruction, employer debit, worker credit, returned payment, correction query and clarification. Exact source amounts/currencies/meaning remain separate observations, with paired source transaction reference/issuer when supplied. Unlinked/incomplete/unlike-currency/amount evidence, multiple credits and credit-versus-return conflicts remain reviewable; observations are not summed or netted into presumed pay. Source employer debit does not establish worker credit. No application payment file, transfer or ledger posting occurs.

Every source account binds an exact input version. A revision inherits no earlier approval/result/instruction. Late employer-debit, worker-credit, return and clarification evidence may explicitly target an older input version; a new approval/result/instruction must use the latest input. Links cannot jump to another input's result/instruction. Dirty input-version switching uses the existing unsaved-change guard, and stale source history is rejected.

Browser: Nandini December Remuneration Review retained the existing visiting-professional engagement version 3 across North/Jaipur source scope, without declaring salaried employment. Input 1 received a separate source approval, an INR 1000 external result and linked payment instruction, then a linked employer-debit account. Source Accounts still displayed Employer Debit Does Not Establish Worker Credit. A clarified input version 2 preserved that earlier history and inherited no account. Later worker-credit evidence was explicitly captured on input 1 and its original instruction, clearing only that documentary debit/credit gap. Input 2's queue still showed No Account For This Input Version. Both input snapshots stayed available. No remuneration was calculated or paid, and the original attendance/engagement/financial stores stayed independent.

A clinical profile without payroll duty followed the saved payroll direct link and was returned by the local route guard to My Day without rendering payroll fields or navigation; this does not provision or certify real server-side payroll access. The authorised Anjali fixture was restored afterward. Self-review additionally removed generated person references from ordinary engagement history labels and generated follow-up/request references from My Day/My Work task subtitles. Stable source links, explicit reference lookup and source-issued references remain. Browser My Day then rendered human task/patient labels with no generated reference in its body.

- [Exact engagement-linked inputs](expansion-payroll-inputs.jpg)
- [Employer debit still needs worker credit](expansion-payroll-debit-not-credit.jpg)
- [Late credit retains original input and instruction](expansion-payroll-late-credit-original-input.jpg)
- [Revised input queue has no inherited account](expansion-payroll-revised-input-queue.jpg)
- [Both input versions](expansion-payroll-input-version-history.jpg)
- [Clinical profile receives no payroll view](expansion-payroll-clinical-profile-denied.jpg)
- [Narrow payroll history](expansion-payroll-narrow.jpg)
- [Human task labels](expansion-personal-task-human-labels.jpg)

Narrow detail measured 390px document width at a 390px viewport with no generated reference in rendered body text; checked pages captured no console errors. Unit tests cover exact/current/historical engagement scope, separate payroll duty, unchanged attendance/employment/financial records, unknown amounts, debit versus credit, wrong or missing source references, currency/amount discrepancies, credit/return/multiple-source concerns, old-input late evidence, new-input noninheritance, files, stale source/history, explained revisions and replay. Validation passed: 399 unit tests / 88 files, production build, subsequent typecheck, negative route contracts, lint, boundaries (1,200 source modules), 30-pin catalogue and documentation links. Actual HR/payroll policy and authority, approved pay terms/days, employee versus contractor/agency arrangements, independent checker/sanctioner, effective corrections, compensation components, statutory calculations, bank/payee verification, financial allocation, files and payroll/bank integration remain unfinished. Database/API/auth integration, hosting, live external actions and QA/work-round design remain deferred.

## Data Stewardship — Expansion 57, 3 December 2026

The existing Administration shell now links review queue/capture/detail. Shared source-document snapshot validation/exact comparison also remains compatible with record-sharing packets; all sharing regression tests pass. Stewardship preserves the original selected metadata and flags a changed/unavailable current source without overwriting it. A separate fixture custodian duty restricts reads/writes beyond clinic/patient visibility; production authorization remains deferred.

Browser walkthrough: Anjali created a source-only recovery review with uncertain source timing and environment. Recording a recovery account left `Recovery Account Awaiting Linked Verification`; an unlinked verification save was blocked. Selecting that exact earlier account allowed the separately attributed verification statement. The prior recovery account remains. These are source statements, not a witnessed restore or backup certification. A second request selected Mira's existing supplied `rikuj-patient-evidence.txt` metadata/fingerprint. Preservation and its exact linked release remained in history; no legal hold, sharing permission or file state changed. Source activity text is retained as entered, including unestablished source responsibility/environment descriptions; it does not become a verified authority or actual recovery.

- [Pending source verification](expansion-stewardship-recovery-pending.jpg)
- [Linked recovery history](expansion-stewardship-recovery-history.jpg)
- [Exact supplied document selection](expansion-stewardship-document-selection.jpg)
- [Preservation history](expansion-stewardship-preservation-history.jpg)
- [Narrow layout](expansion-stewardship-narrow.jpg)

Desktop review removed the empty follow-up card once no documentary gap remains. At 390 CSS pixels the document width remained 390; viewport reset. Browser error log was empty. Unit proof covers exact metadata/stale/foreign selections, separate duty/site scope, original history, exact recovery/query/export/preservation associations, stale editors and retry deduplication. No file reads, exports, destruction, restores, database calls or live external actions were performed. Real retention/disposition policy, custody/access enforcement, actual backup testing and integrations remain unfinished.

## Emergency And Casualty — Expansion 58, 3 December 2026

Hospital's conditional emergency destination now has queue/capture/detail/source history and a known-patient navigation panel. It implements the saved administrative/record-accountability distinction, not a clinical emergency subsystem. Existing patient registration and domain records retain ownership. Source-only identity is retained without a fabricated patient, attendance, admission, bed or assessment. Optional known patient selection is validated in the current hospital; same-patient stays/own consultations are not automatically associated with the source emergency context.

Anjali's hospital walkthrough created an unassociated source ambulance-arrival context. Source entrance receipt left clinical acceptance missing. A separate packet handoff left receipt missing, and an unlinked packet-receipt save was blocked. Linking its exact handoff cleared only the packet gap; a separately attributed source team-acceptance account cleared the corresponding evidence warning. Source identity remained unresolved. A second Tara enquiry showed her already-admitted stay as contextual only, with an explicit unestablished emergency association. No stay changed. Switching to North removed the hospital sidebar destination and redirected to My Day. Stewardship's existing recovery history also rendered correctly through the newly shared source-account-history presentation component.

- [Entrance receipt with responsibility still missing](expansion-emergency-entrance-gap.jpg)
- [Independent source-account history](expansion-emergency-source-history.jpg)
- [Existing patient records remain contextual](expansion-emergency-patient-context.jpg)
- [Narrow source-context page](expansion-emergency-narrow.jpg)

390 CSS-pixel page/document widths matched; viewport reset, error log empty. Unit tests additionally prove site/duty and foreign-link boundaries, no source-domain side effects, disposition distinct from physical departure, retry and stale-edit guards. 414 unit tests in 90 files pass. Production build, app/package types, route type contracts, lint, boundaries and dependency catalogue pass. Removed generated references from hospital queue cards and organisation service-offer subtitles while retaining stable links. Detailed triage, clinical/medico-legal decisions, emergency authority, original external packet files and live actions remain unfinished.

## Operation Theatre — Expansion 59, 3 December 2026

The conditional theatre entry is now a connected local procedure-coordination queue/capture/detail, not an operative/anaesthesia system. It reuses exact historical planned-item and clinical-work versions; source-only proposals can remain unlinked to a plan. Snapshot ownership remains in the clinical modules. Slots, cancellation/rescheduling, readiness source review, existing-work references, recovery handoff/acceptance and query/reply are distinct accounts. No account issues consent or readiness clearance, performs work, moves a bed, releases a pack or posts money.

Browser proof: Dr Nandini authored Tara's source procedure proposal version 1, then used its existing Record Work action to record Not Performed with unknown source timing and no claimed performer. Theatre capture selected the exact plan item. Referencing the exact work version displayed the source nonperformance warning instead of marking the case performed. Switching a populated performance selector to rescheduling removed and cleared that inapplicable selection; the source postponement saved independently. After revising the plan to version 2, theatre preserved its version-1 item and raised the changed-plan notice. Existing original context and all accounts remain.

- [Original proposal context](expansion-theatre-original-plan.jpg)
- [Nonperformance and reschedule history](expansion-theatre-nonperformance-history.jpg)
- [Captured plan retained after revision](expansion-theatre-retained-plan-version.jpg)
- [Narrow detail](expansion-theatre-narrow.jpg)

Shared root source-capture state now has two immediate consumers (Emergency and Theatre), while source account history remains shared with Stewardship. Owner schemas/repositories retain business meaning and relationship validation. Optional activity-specific selectors clear when no longer applicable; unchanged consumers retain their existing selectors. Browser regression verified Emergency's unsaved capture cancellation: dismissing kept the draft, accepting discard returned to its unchanged two-row queue. 390 CSS-pixel document/page widths matched; viewport reset, browser errors empty.

421 unit tests across 91 files pass, including exact plan/work history, not-performed meaning, foreign patient/site/receipt rejection, stale/retry and no source-domain side effects. Production build, types, route contracts, lint, boundaries and catalogue pass. Full surgical/anaesthesia/perioperative documentation, clinical safety/consent decisions, actual recovery records, delegated access and live actions remain deferred.

## Critical Care — Expansion 60, 3 December 2026

The conditional hospital entry now has source-context queue/capture/detail and links to existing stay overview, care, medicines, discharge and documents. The source requested unit is not current occupancy. Capture snapshots the existing patient's actual stay recommendation, recorded admission/departure and current occupied bed where present. Allocation alone does not supply occupancy. Stale selection is rejected; later source changes retain the original snapshot with a notice. Emergency, Theatre and Critical Care now reuse one fixture hospital-site/duty boundary helper; this is not real clinical privilege or service enablement.

Dr Nandini's browser example selected Tara's actual stay and recorded a source critical-unit enquiry. Its captured location remained General Ward Bed 02. A source transfer request left destination acceptance missing. A separate linked destination coordination response cleared that documentary gap while clinical-team responsibility remained unestablished. Opening Stay Overview showed the original GW-02 occupancy and no nursing receipt; the source enquiry had not moved or acknowledged the patient. A pending packet-clarification handoff then required its own exact acceptance. Kavita's unlinked acceptance save was blocked; selecting that handoff saved the separate source account under Kavita, preserving Dr Nandini's recording attribution and the original source narrative. No physical departure/arrival, clinical note review or actual ICU admission was asserted.

- [Transfer-request evidence gap](expansion-critical-transfer-request.jpg)
- [Independent source response history](expansion-critical-source-history.jpg)
- [Owning stay remains unchanged](expansion-critical-stay-unchanged.jpg)
- [Separately attributed nursing follow-up account](expansion-critical-nursing-acceptance.jpg)
- [Narrow history](expansion-critical-narrow.jpg)

390 CSS-pixel document/page widths matched; viewport reset, console errors empty. 428 unit tests in 92 files pass; targeted proof includes stale basis, allocation-versus-occupancy, source-only acceptance, no stay/patient side effects, exact/foreign links, separate transfer/task evidence, site/duty scope and retry/stale editors. Production build, package/app types, route type contracts, lint, architecture boundaries and catalogue pass. No clinical thresholds, monitoring or treatment protocols, physical movement, capacity/eligibility decisions, real grants or live actions were implemented.

## Maternal And Newborn Context — Expansion 61, 3 December 2026

Clinical now has a source maternal/child coordination queue/capture/detail with independent patient references. Maternal pregnancy/care context is supplied evidence, not a diagnosis or universal gender/age rule. Multiple child associations remain separate source accounts; unknown local identity does not create a patient. A known child cannot equal the maternal patient and must independently be available in the workspace. The entire combined context is withheld if a linked child loses local availability. Real record-specific authorization remains deferred.

Kavita's browser example captured Tara's source records enquiry and an unnamed source child A. The page showed the missing local association. Anjali then used the existing registration page to register a separate provisional `Source Unnamed Child A`, leaving DOB, gender, sex, age, contacts and related people unrecorded. Nothing linked automatically. A later source association explicitly selected that child and its exact earlier unnamed source association. The missing-association warning cleared only for this explicit chain; both earlier/later statements remained, with old evidence labelled earlier. No birth, pregnancy, verified biological association, civil registration/certificate or blanket maternal-to-child sharing authority was established.

- [Source-only child](expansion-maternity-source-child.jpg)
- [Separate provisional registration](expansion-maternity-separate-child-registration.jpg)
- [Original association and later clarification](expansion-maternity-retained-associations.jpg)
- [Narrow association history](expansion-maternity-narrow.jpg)

Source birth accounts do not create stays/children/certificates. Exact child-review references, source handoff/acceptance and query/reply remain independent. Units cover multiple unnamed source children, explicit later association, different-patient/site/duty checks, denial when child availability is removed, exact review and receipt bases, no patient/hospital mutation, retry and stale editors. Desktop visual review and 390 CSS-pixel document/page-width check passed; viewport reset and console errors empty. Full pregnancy/labour/delivery/newborn clinical forms, statutory reporting, civil records, service/clinical authority and live actions remain unfinished.

## Dialysis Session Coordination — Expansion 62, 3 December 2026

Clinical's session queue/capture/detail supports a standalone outpatient source context and optional exact planned item; no hospital stay is required. Source slots, attendance, start/interruption/resumption/end, existing clinical work and follow-up acceptance remain independently attributed. Theatre and Dialysis share exact local clinical source-selection projections and retrieval, with their own consuming fixture duties and relationships. No new API/grant or global matching rule is implied. Historical Theatre type exports remain compatible.

Anjali's North example created Asha's source session review with unknown clinical timing and machine identity. A source start left session end missing. A source interruption separately recorded 30 Minutes As Reported with its own uncertainty. A later source end, specifically linked to that interruption, separately recorded 35 Minutes As Reported as a source total statement rather than another duration. Original statements remain; no 65-minute sum, full-session completion or bill/collection was created. `Existing Clinical Work Not Referenced` remained visible. No clinical resumption, treatment, suitability, machine readiness, prescription or payer authority was asserted. Browser regression reopened Theatre's original Tara context: captured plan version 1, changed-plan notice and Not Performed work snapshot remain intact.

- [Interruption and missing end](expansion-dialysis-interruption.jpg)
- [Independent source-duration statements](expansion-dialysis-source-duration-history.jpg)
- [Narrow history](expansion-dialysis-narrow.jpg)

442 unit tests in 94 files pass, including outpatient/no-side-effect proof, exact interruption/acceptance links, zero/unknown/negative duration handling, no duration on unrelated accounts, source plan/work versions and nonperformance meaning, foreign links, site/duty and retry/stale editors. Production build, app/package types, route contracts, lint, boundaries and catalogue pass. 390 CSS-pixel document/page widths matched, viewport reset and console errors empty. Full course/session treatment records, clinical monitoring, prescriptions, service/machine authority, equipment/consumable associations, package accounting and live actions remain unfinished.

## Contextual Record Shell — Expansion 63, 3 December 2026

Patient and Hospital Stay are the first two actual consumers of shared record-family navigation, shell-owned record heading and header-action slot. The existing page registry declares directory, ordered section keys, parameter and owner; it validates section ancestry/parameters and filters each visible section. Domain-local adapters supply a currently available scoped patient name; unknown/inaccessible records resolve no prior context. Only the active family's browser stores are subscribed. The shared shell/sidebar is not remounted between list/detail/record families, preserving sidebar geometry. This is display/fixture scope, not authenticated clinical authorization.

Final user-approved pattern: Main Navigation first, compact Back second; Back always targets the directory and exposes the full destination on focus/hover. Top-bar breadcrumb is Patient Directory > Qasim Khan > Overview, with directory and patient links. One screen-reader H1 represents that hierarchy; content has no duplicate breadcrumb/record heading or old horizontal record-section row. The existing local Overview/History tabs remain. Canonical patient overview is `/patients/{reference}`; the old `/detail` route was opened in the browser and completed navigation to the canonical overview with the same record. No reference renumbering or database change occurred.

Desktop Edit Details and labelled Actions live in the top header through a shared DOM action slot. Portals unmount with their owning page rather than publishing stale action state. Actions contains Request Correction and Copy Reference; narrow mode also includes Edit Details. Search becomes an icon control in record mode. Opening a correction form removed the previous record's actions. The body no longer has a mostly empty action row or an unexplained three-dot reference button. Copy Reference remains an explicit way to inspect the generated reference.

Patient Information repeats the source display name beside a compact registration indicator. Registered uses the configured success/check presentation; Needs Review and Provisional use warning/information instead. There is no standalone Registered badge or separate status field. Keyboard Enter and pointer click both exposed Registered; Escape/outside navigation dismissed it. Source status, icon, tone and accessible label remain presentation configuration; this check is not identity verification, clinical validation or a real grant. Actual hover is supplied by the existing Radix Tooltip; keyboard/click interactions were witnessed, not a physical touch-device audit.

Browser proof also covered Documents active state, browser back/forward, Main Navigation revealing the app menu without leaving an edit, cancelling navigation preserving an unsaved preferred-language draft, and confirmed discard returning to the original Hindi value when editing was reopened. The discovered persisted-draft inconsistency was fixed: mounted owners can register discard cleanup; confirmation runs it, cancellation does not. Only that owner's draft is removed, not other stored drafts or actual patient records. Patient source data was not saved/changed in these checks. Sidebar width 256 persisted between directory and record views. Unknown/cross-scope/provisional contexts and stale privileged descriptors have separate unit proof; role/clinic changes were not performed against the user's other open browser tab during the final scoped review.

Final verification used a separate background tab, preserving the user's existing Home Service tab. At 390 CSS pixels document width remained 390; the breadcrumb wrapped within the header, Actions retained Edit/Correction/Copy, and the mobile sidebar showed Main Navigation before Back. Back reached Patient Directory and returned focus to Toggle Sidebar. Viewport reset; console errors empty.

- [Final patient hierarchy and inline registration indicator](expansion-record-shell-final-patient.jpg)
- [Registered label from the keyboard](expansion-record-shell-registration-tooltip.jpg)
- [Final narrow detail](expansion-record-shell-final-narrow.jpg)
- [Mobile contextual sidebar](expansion-record-shell-mobile-sidebar.jpg)
- [Earlier edit/unsaved-change check](expansion-record-shell-edit-guard.jpg)

459 unit tests across 97 files pass, including record navigation/ancestry, exact current route/section, section display filtering, unknown/cross-scope/provisional name resolution, observer cleanup and explicit draft-discard outcomes. Production build/type/lint/boundary/catalogue/document verification is recorded in the local checkpoint receipt after final completion. Browser-tab titles remain framework-owned generic page metadata; real patient names in browser history/tab titles require a separate privacy decision. Wider record-family conversion, actual IAM/API/DB integration and hosting remain unfinished; unrelated long-running work remains paused.


## Continued Staff UI — Expansion 64, 3 December 2026

The user resumed the wider fake-data UI goal. Blood Centre and Death And Mortuary now consume one app-local patient/source composition with typed owner contracts and shared package primitives. New records have scoped patient selection, source attribution, capture-time pending context, a separate latest-account projection, guarded activity capture, append-only local history and transaction-key/stale-history protection. Supplier component labels and exact prior accounts are validated by the blood owner; mortuary direction/custody/civil associations are validated independently. This does not create a transfusion stock/compatibility engine, death declaration, real release approval or civil certificate. Fake administrative duty checks are not clinical competence or production access enforcement. No donor records are exposed.

Browser proof on the existing `127.0.0.1:3191` fixture origin: capture Component Reservation Review for Reena Roy; save Ward Receipt against the exact Issue Account for Qasim Khan; show original component provenance and issue history unmodified; preserve the ward receipt after dev-cache recovery. Request forwarding for the preservation example remains distinct from decision/custody/release. Narrow review moved the primary activity action into Actions to preserve breadcrumb space. The latest-account projection avoids presenting capture-time pending text as the current action. Current patient names come from the scoped patient repository; original patient-name snapshots remain historical data.

- [New component request](expansion-blood-request.jpg) (earlier layout snapshot before the single-field patient card was consolidated).
- [Current receipt overview](expansion-blood-receipt-overview.jpg).
- [Preserved receipt and issue history](expansion-blood-receipt-history.jpg).
- [Mortuary forwarding history](expansion-mortuary-history.jpg).
- [Narrow mortuary history](expansion-mortuary-narrow.jpg).

Treatment Plans, Prescriptions and Clinical Work now reuse the contextual record shell and shared `RecordVersionList`. Canonical overview routes retain legacy redirects. Plans have a separate Versions table and Related Work section, keeping original plan versions attached to actual-work references. Prescriptions retain their existing exact-draft review/issue commands and fresh review requirement for a revised draft. Work retains completion/performer/source boundaries. State badges now live within their information context rather than a floating toolbar. The history component wraps content without losing its version-link target: browser review reproduced a wrapped inline link whose centre landed on a table cell; the shared link styling now provides a nonwrapping, 32-pixel-high target. Pointer and keyboard navigation then opened the exact note version successfully.

Consultations now have Overview, Notes And Addenda and Documents. The read-only exact-note route cannot display the Sign This Version action; signing remains on the explicit saved-version review route and uses the existing command checks. The editor's contextual heading distinguishes Addendum after a signed original. Consultation lookups also require current patient availability, avoiding raw patient-reference fallback outside scope. Attestation display reuses the shared instant formatter.

Browser testing for doctor-only commands used the isolated `localhost:3191` origin so changes to fake login/context did not switch the user's `127.0.0.1` session. Manual prescription draft → exact review/issue of Version 1 → revised unsigned Version 2 retained both histories and disabled issue until fresh review. Registration account → walk-in for Qasim → actual check-in → routing → doctor start → saved manual note → exact-version sign → separate unsigned addendum retained the original. Notes And Addenda and Documents opened in the same contextual sidebar. The unsigned addendum's read-only page exposed no signing button. At 390 pixels, document width remained 390; Back closed the mobile drawer and returned to Consultations. No final browser console errors were observed. No real messages, files, prescribing or clinical actions were sent outside local fictional state.

- [Treatment plan versions](expansion-plan-context-versions.jpg) (before the shared revision-table refinement).
- [Clinical work versions](expansion-work-context-versions.jpg).
- [Prescription issued and revised draft versions](expansion-prescription-context-versions.jpg).
- [Consultation original and addendum history](expansion-consultation-notes.jpg).
- [Narrow consultation history](expansion-consultation-narrow.jpg).

Unit and build evidence is recorded in the final continuation receipt. Scope remains partial staff-web UI: real authority, API/database integration, hosted changes, operational AI and application hosting are not activated. No QA/work-round redesign was resumed.


## Dev-Server Memory Recovery — 3 December 2026

The UI continuation was interrupted to fix the active care-web server's memory pressure. `vmmap` reproduced **10.4G physical footprint / 11.1G peak** for PID 5298 after about 4h50m; tiny RSS did not represent retained compressed/swapped memory. The generated Turbopack cache occupied 10,848,544 KiB (about 10.3 GiB). Reopening that oversized cache with full eviction initially reached a 17.5G process peak, then evicted down to 2.5G; that startup cost remained unacceptable. Only the exact Rikuj server pairs were stopped. Its generated Turbopack cache was moved aside, fresh cache built, then the isolated old cache removed after successful warm-restart verification. No source edits, browser records, production build directory or unrelated process was removed.

The installed Next.js 16.4.6 schema, bundled docs and configuration normalisation were checked: eviction defaults to auto, GC is disabled unless selected, full eviction requires the filesystem cache, and `rootTtlMs` concerns unanchored compiler roots. Development-only configuration now uses full eviction, explicit filesystem caching and GC with 60-second root retention. Production continues to use `.next-build`; dev is normalised to `.next/dev`. The current online docs may describe newer defaults, so the pinned installed package is authoritative. The read-only `pnpm dev:memory` command checks the current checkout's listening process and reports physical footprint/peak with `vmmap`.

| Verified trial | Workload and result |
| --- | --- |
| Fresh-cache pass | 80 sequential requests over 20 known routes; three temporary layout-comment edits, exact original-byte restoration. Every request 200. Last sample about 1.1G; subsequent persistent-cache/snapshot work raised the process peak to 2.0G before eviction. |
| Idle/rebuild soak | 60 further requests in three rebuild waves, with 30/60/90-second idle observations per wave; about 280 seconds. Every request 200. Final 776.4M, peak 2.0G; no monotonic footprint climb across the idle periods. Last lifetime disk-write counter 1,246,412,800 bytes for this new server, including fresh-cache construction; this is not a matched old/new disk-write-rate comparison. |
| Warm-cache restart | 80 more sequential requests and three forced layout edits. Every request 200. Last sample 927.2M / 927.3M peak; later snapshot/idle observation 360.3M / 1.0G peak. No oversized startup spike returned in this bounded test. |

[Full measured samples and limits](dev-memory-2026-12-03.json) retain all 220 workload requests, physical-byte and disk-I/O counters, phase settings and exact layout before/after hashes. Three additional restoration requests and separate browser proof are outside that 220 count. Source comments used for rebuild verification were temporary and restored byte-for-byte; no validation marker remains in the app layout. One initial harness naming error was corrected before these verified trials. No production build ran concurrently with a workload measurement. Webpack was not needed after this mitigation passed; no comparative Webpack benchmark is claimed.

Browser checks after recovery opened Qasim's patient page and the original blood component request/history. The previously saved ward receipt, original issue and exact supplier unit reference survived; no console errors were observed. [Patient after recovery](memory-fix-patient.jpg), [current component receipt](expansion-blood-receipt-overview.jpg), [preserved component history](expansion-blood-receipt-history.jpg). The user's existing tab/context was preserved. A final production check is performed with dev stopped, followed by restarting the same local port.

This is a verified mitigation for the reproduced oversized-cache/startup-retention problem, not proof of a specific memory leak's root cause or permanent multi-hour stability. Recheck physical footprint at longer UI checkpoints using `pnpm dev:memory`; do not infer stability from RSS alone. No hosting, database/API work or other automation was activated.


Final continuation verification: **484 unit tests / 102 files**, production build, all package type checks, route/type-contract checks, lint, **7-workspace / 1,282-module** boundary checks, **30-pin** catalogue and documentation validation passed. The production check ran with the dev server stopped; it then restarted on port 3191 with the selected memory configuration. A fresh browser verification opened the patient page, followed its Documents sidebar link and observed no console errors. The brief build stop left the earlier verification tab on an error document; that tab was not used as final evidence. The final process measurement is retained in the memory JSON. The local recovery checkpoint preserves the continued UI and memory fix without changing the actual branch/index or pushing. Database paths remain checked against the original UI-goal recovery baseline.


## Appointment And Request Navigation — Expansion 65, 4 December 2026

Appointments and appointment requests now use the same contextual record shell as patients and clinical records. Appointment Overview, Booking History and Arrival are distinct routes; request Overview, Request History, Update Request and Arrange remain associated with their original request. Former `/detail` routes redirect to canonical overview URLs. Header actions respect the current simulated capabilities and recorded attendance. Patient names are resolved from the current scoped patient record. Generic browser-tab titles come from the central page registry without including patient names.

The isolated localhost walkthrough preserved Asha's original confirmation and previous time after rescheduling, then recorded check-in without inventing a reported arrival time, routing or consultation. Check-in removed reschedule/cancel controls. Reena's arranged request retained its original preference and clarification beside the exact new appointment; reopening Arrange did not expose a second confirmation. Qasim's clarification and withdrawal retained separate history and produced no appointment. A read-only doctor did not receive appointment mutation actions.

- [Booking history](expansion-appointment-booking-history.jpg).
- [Distinct arrival context](expansion-appointment-arrival.jpg).
- [Request and exact linked booking](expansion-request-overview-booking.jpg).
- [Withdrawn request history](expansion-request-withdrawal-history.jpg).

The 4 December follow-through confirmed the saved fictional request state survived restart. At 390 px, request-history document width remained 390 px; Back closed the mobile sidebar and returned to Appointment Requests. The temporary viewport was reset. No browser console errors were observed. Screenshots above are from the 3 December interaction, not newly relabelled captures.

Validation: 488 unit tests across 103 files; production build, package type checks, type-contract checks and lint passed. Boundary validation passed for 7 workspaces / 1,288 modules; catalogue validation passed for 30 pins. Build ran with dev stopped. Today's read-only memory observation measured 459.5M physical footprint / 1.4G peak, not RSS; this is a bounded observation, not a multi-hour stability claim. Database/API integration, hosting, real permissions, external actions and QA/work-round design remain deferred.


## Records And Coordination Navigation — Expansion 66, 4 December 2026

Referrals/transfers, received documents and correction requests now reuse the central record-navigation metadata and shared shell. Canonical overview routes omit `/detail`; legacy routes redirect. Referral Overview and Source History, document Overview and Related Records, and correction Overview and Response History have distinct URLs and sidebar sections. Separate evidence/response routes preserve existing unsaved-change, stale-history and retry checks. Actions move into the same desktop-header/mobile-menu pattern. State chips stay inside their information card. Source versions, original metadata and underlying commands are retained. No new permission grant, clinical decision, source overwrite or automatic receiving workflow is introduced.

Browser proof on the isolated localhost fictional origin:

- Capture Asha's source referral to Lakeside; independently record reported receiving acceptance. Source History retains its author/timing/evidence, while Overview changes only to Response Recorded. No arrival, admission or handoff is manufactured. Legacy link redirects; history fits 390 px and compact Actions retains evidence capture.
- Upload a small fictional text attachment through Asha's existing patient document flow. Open its canonical record, download the original and compare downloaded text byte-for-byte. Related Records shows the patient-document destination and no unavailable consultation link; it does not infer clinical review from receipt.
- Open document-context correction capture, select its exact source and record a purpose-label clarification. Record a separate owner-acceptance account with no source edit. Response History preserves it; the document's Related Records page links the same request. The file information remains Received with its original purpose. A dev refresh was needed once to replace an already-loaded older component after hot updates; final proof uses the rebuilt page.
- At 390 px, Related Records document width remains 390; Download Original, Request Correction and Patient Documents are available in Actions. Temporary viewport reset. Document legacy redirect and final console-error check passed.

[Referral response history](expansion-referral-context-history.jpg), [document information](expansion-document-context-overview.jpg), [correction acceptance history](expansion-correction-context-history.jpg). The simulated correction-reader check is narrower than broad clinic visibility: unrelated doctors do not resolve the request's contextual name. Real record authority/server enforcement remains deferred.

Selected local checks are recorded in the checkpoint receipt after final build. The bounded pre-build memory observation was 570.8M physical / 1.5G peak for the exact dev process. This is not proof of indefinite stability. Clinical/legal authority, full file services, database/API integration, actual authentication, external transmissions and hosting remain deferred. The wider UI catalogue is unfinished; QA/work-round redesign is still deferred.

Final expansion-66 validation: 493 unit tests / 104 files, production build, all package type checks, type-contract checks and lint passed. Boundaries passed for 7 workspaces / 1,296 modules; catalogue passed for 30 pins; documentation reported zero errors. Dev was stopped for the production build and restarted on port 3191. Protected database-path and actual Git branch/index checks accompany the local recovery receipt.


## Record-Sharing Navigation — Expansion 67, 4 December 2026

The existing fictional record-sharing workflow now uses the central contextual record shell. Overview preserves the original request and its status in an information card; Current Selection, Review History and Selection History have independent routes. Selection edit remains under Current Selection; Record Account has its own guarded form route. Header Actions carries reviewer-only proposal/revision/freeze alongside patient documents. Narrow screens move Record Account into Actions. Former `/detail` links redirect to canonical overview. Readability remains limited to requester/named reviewer, while proposing/revising requires the review capability. New navigation does not expand access.

The isolated localhost walkthrough requested Asha's existing Referral Letter.txt for Lakeside, proposed one exact document selection and froze Version 1 metadata. Current Selection retained Recipient Verification, Authority Verification and Restriction Review as Not Recorded. A separate Approval Account attempt failed with the existing prerequisite error and added no review-history event. Load Current Record discarded the blocked draft through the normal confirmation; Review History remained empty. No transmission, real approval or release occurred. Source document hashes remain in the exact selection/integrity comparisons but are no longer printed as implementation detail on the standard page.

A missing import was caught by type checking and corrected. A temporary dev overlay/log reflected that earlier hot-update failure; final clean-restart browser proof is separate. The new requester navigation test initially assumed selection-edit access; it was corrected to assert that the requester cannot resolve that reviewer-only context. Existing verification, changed-recipient, original-version and replay/stale tests remain the business-behaviour proof.

Final check counts and clean-restart browser evidence are recorded below after completion. Full external disclosure, real file services and server access controls, database/API integration, hosted actions and application hosting remain deferred. This is an intermediate UI increment, not completion of the wider goal.

Final expansion-67 proof: **494 unit tests / 104 files**, production build, all package types, type-contract checks and lint passed. Boundaries passed for 7 workspaces / 1,301 modules; catalogue passed for 30 pins; documentation reported zero errors. Dev was stopped for build, then cleanly restarted on port 3191. Fresh browser proof retained the frozen selection with three unrecorded checks, observed no console errors/old overlay, and verified legacy redirect. At 390 px, document width stayed 390 px; the viewport was reset. Desktop field rectangles also remained within their grid cells. [Current selection after clean restart](expansion-sharing-context-selection.jpg). Pre-build physical memory was 498.7M / 1.3G peak for that dev process; bounded evidence only. Local recovery receipt preserves database baseline and actual branch/index.


## Transport And Request Navigation — Expansion 68, 4 December 2026

Transport journeys now have contextual Overview, Journey History and source-account capture. Canonical URLs retain legacy `/detail` redirects. Current linked patients/referrals are resolved exactly; no raw patient identifier fallback is used. Explicitly unlinked local-patient transport retains its supplied identity context and its own title without creating a fake patient. Other existing patient-required record families keep their earlier guard.

Coordination requests now have Overview, Conversation and a separate participant-only response page. Header actions preserve the original reply/creator-close/creator-reopen command checks. Patient/related-record navigation uses the exact available source; unavailable attachments show a non-navigable message instead of raw generated references. Original messages, replies, closures and reopenings remain append-only. Save feedback is explicit.

The localhost walkthrough captured Lakeside Pickup Coordination without a linked local patient; a separately recorded transport-team acceptance did not invent dispatch, pickup or arrival. It then captured Asha's request to Rohan with the existing Referral Letter attachment, recorded a reply, closed and reopened the same request. Conversation retained all four entries and its exact document link. At 390 px, document width remained 390; viewport reset. Final fresh browser console had no errors. A newly added transport activity route initially hit a stale development navigation registry during hot replacement; restarting the exact local server resolved the cold-load route. No routing fallback or permission weakening was added.

[Transport acceptance history](expansion-transport-context-history.jpg), [preserved conversation](expansion-request-context-conversation.jpg). Unit checks cover unlinked transport, wrong clinic/actor, unknown records and participant-specific conversation names. Existing replay/stale/source-boundary tests remain. 496 unit tests / 104 files, lint, type-contract checks, 7-workspace / 1,307-module boundaries and 30-pin catalogue passed before production validation. Bounded memory observation: 480.8M physical / 1.1G peak, not RSS. Production build, package types, docs and recovery checks follow below. Database/API integration, hosting, actual transport/messaging and QA/work rounds remain deferred. Home-service navigation continues after this checkpoint.

Expansion-68 final validation: production build and all package types passed with dev stopped; docs reported zero errors. The local checkpoint checks protected database bytes/path set against the original goal baseline and preserves the actual branch/index. New route/registry families will be cold-loaded after route additions before browser proof, avoiding reliance on a mixed hot-update registry. Work continues into the next family rather than pausing at this checkpoint.


## Home-Service Intake And Arrangement Navigation — Expansion 69, 4 December 2026

Home-service requests now have contextual Overview, Request History and source-account capture. Service Arrangements have Overview, Request Basis, Version History and the existing revision form. New canonical URLs retain legacy `/detail` redirects. Header Actions centralises new arrangement, allocation and exact patient/request links. Status/account labels belong to their information card. Current patient names are scoped lookups; original historical patient/context snapshots stay in their source versions. Explicitly unlinked intake remains supported. An arrangement's contextual name also requires its original request to remain readable.

The isolated localhost walkthrough captured Asha Home Assessment Enquiry. Attempting an arrangement before acceptance displayed the existing prerequisite warning. A separately attributed scoped-acceptance account then supplied the basis for Version 1 of Asha Initial Home Assessment. Request Basis retained the precise source scope and unresolved clinical-instruction limits. Revision 2 changed the label/access description with an explicit reason; Version History retained Version 1's original title and access uncertainty. The header/sidebar followed the latest title without changing the original request or inventing a schedule, attendance, clinical decision, invoice or payment. At 390 px, width stayed 390 and both version headings remained. No browser console errors. A missing optional payer value was incorrectly labelled Decision Not Recorded in the older detail view; its generic field fallback is now Not Recorded while the actual decision label remains separate.

[Request basis](expansion-home-arrangement-context-basis.jpg), [both arrangement versions](expansion-home-arrangement-context-versions.jpg). Unit checks add unlinked-intake, cross-clinic/actor, missing-record and unavailable-request guards without changing source history. 498 tests / 104 files passed with four workers; lint, type contracts, 7-workspace / 1,313-module boundaries, 30-pin catalogue, production build and package types passed before the final label correction. Final targeted validation is recorded below. Database/API integration, hosting, external home-service operations, real clinical/access/financial authority and QA/work rounds remain deferred. Continue into service allocations and their independent handovers/equipment.

Expansion-69 final label correction passed lint, production build and package types; docs again reported zero errors. Fresh dev/browser verification showed Acceptance Recorded for the actual decision and Not Recorded for the absent payer context, alongside the exact Version 2 arrangement link. No console errors. The original request's unconfirmed access text remained unchanged beside the revised arrangement. Local recovery preserves actual branch/index and database baseline. Continue with service allocation navigation next.


## Home-Service Allocation Navigation — Expansion 70, 4 December 2026

Home Service now uses contextual Overview, Service History, Allocation History and its existing attributed activity editor. Canonical overview retains legacy redirect. Coordinator-only revise/allocation/arrangement/equipment actions and assignee contribution actions remain distinct. Header actions replace the scattered toolbar; current patient names resolve within scope. Original allocation versions, instruction gaps, timestamps, exact arrangement version and activity sources remain unchanged.

The shared page registry now accepts a nonempty ordered list of alternative record directories as well as the existing single directory. It validates unknown/duplicate/dynamic alternatives and selects only the first visible destination. Home Service uses Service Schedule for coordinators and My Field Work for assignees; it never displays hidden queue alternatives. This is navigation metadata, not a grant. Tests include both/one/neither-visible alternatives and wrong-clinic/unrelated-assignee name checks.

Local browser walkthrough allocated Asha's existing arrangement Version 2 to Dr Nandini Rao. The coordinator saw Service Schedule as Back and only coordination/cancellation activities; a coordination note did not establish assignee acceptance. The isolated localhost fake account then signed in as the assigned doctor, found the same allocation through My Field Work, and saw My Field Work as Back. The doctor's separate acceptance retained the coordinator's original note, exact allocation version and distinct attribution. No home attendance, treatment, payment or actual clinical authority was asserted. At 390 px, width stayed 390; viewport reset; no console errors. [Assignee service history](expansion-home-service-context-assignee-history.jpg).

Self-review caught the coordinator editor defaulting/resetting to cancellation because of source-option ordering. Its initial/default reset now selects Coordination Note when that role's options include it; cancellation remains an explicit choice. Final validation and clean-browser confirmation follow below. Wider actual delegation/competence, clinical work, real access/API/database and hosting remain deferred. Continue into independent handovers and equipment custody after the local checkpoint.

Expansion-70 final verification: 501 tests / 104 files passed with four workers; lint, production build and package types passed after the coordinator-default correction. Type contracts, boundaries (7 workspaces / 1,317 modules) and 30-pin catalogue passed. Documentation reported zero errors. Fresh browser after rebuild retained the original coordinator note and doctor acceptance, returned the isolated fake session to Anjali, confirmed Coordination Note as the default and verified the legacy URL redirects. No final console errors. No new activity was saved during the default check. Local snapshot preserves database baseline and actual branch/index; work continues into handovers/equipment.


## Home-Service Handover And Equipment Navigation — Expansion 71, 4 December 2026

Pending Handovers And Cover now uses contextual Overview, Response History and participant-only response capture. Equipment Supply And Custody uses Overview, Custody History and source-account capture. Legacy `/detail` URLs redirect; header Actions holds exact available source-service/equipment links. Handover status belongs to Handover Information rather than a floating row. Historical patient/service/unit descriptions remain snapshot evidence; no fake patient association is added solely to satisfy the record shell. Named-receiver readability can survive loss of current source-service visibility. Equipment context also observes service allocation changes because its reader depends on current allocated service access.

The isolated localhost walkthrough captured Clarify Assessment Instructions on Asha's exact allocation Version 1. Anjali's request was Awaiting Receiver; Dr Nandini separately accepted only the clarification task. Response History retained attribution and unfinished instruction/scheduling work; no completion or clinical delegation was inferred. The session returned to Anjali before equipment capture.

A Mobility Chair Supply Coordination request reused the exact service context while explicitly leaving physical unit identity unestablished. Three source accounts were saved independently: dispatch, delivery and recipient receipt. Delivery displayed its missing linked-recipient-receipt gap; the later receipt referenced that exact delivery and cleared only that documentary gap. Custody History retained all three accounts. Installation, training, use, technical verification, financial ownership and payment were not manufactured. At 390 px, history width remained 390; viewport reset; no console errors.

[Handover overview](expansion-home-handover-context-overview.jpg), [receiver response history](expansion-home-handover-context-history.jpg), [three custody accounts](expansion-home-equipment-context-history.jpg). All records are fictional local walkthrough state. No actual external equipment movement, disclosure, care decision, database/API integration or hosting.

Validation: **503 tests / 104 files**, four workers, lint, type-contract checks, production build and all package types passed. Boundaries passed for 7 workspaces / 1,323 modules; catalogue passed for 30 pins. Documentation and recovery/database-baseline checks follow with the local receipt. Continue to hospital stay navigation and the next remaining record families; QA/work rounds remain deferred.


## Hospital Stay Context And History — Expansion 72, 4 December 2026

Hospital stays now use canonical Overview, Stay Care Record, Stay Medicine Record, Stay Discharge, Stay History and permission-filtered Account sections. Legacy `/detail` links redirect. Header Actions centralises patient navigation; state belongs to Stay Information. Bed allocation, movement and nursing records display scoped ward/bed names instead of technical keys. Stay History is a read projection of the original facts: recommendation, admission, allocation, occupancy, nursing receipt, summary versions, discharge decision and departure stay independent. Missing occupancy-end actors and separately uncaptured summary signatories remain unknown rather than borrowed from an earlier entry.

The isolated localhost walkthrough opened Sanjay Garg at Jaipur Hospital, recorded actual admission, allocated General Ward · Bed 01 and confirmed allocation alone left occupancy unrecorded. Separately recording arrival created its own attributed history entry. The four-entry history retained the older recommendation without inventing its recorder. Account showed No Financial Summary Recorded without posting any money. Unit checks cover allocation-versus-arrival, summary versions, missing attribution, scoped bed labels and nurse-versus-administrator Account visibility. At 390 px the document remained 390 px; viewport reset. Legacy redirect and final browser console passed. [Stay history](expansion-hospital-stay-context-history.jpg).

Validation: 507 unit tests / 105 files with four workers, lint, type contracts, production build and all package types passed. Boundaries passed for 7 workspaces / 1,328 modules; catalogue passed for 30 pins. Documentation/recovery checks accompany the local receipt. No database/API integration, hosting, actual admission or financial transaction; fictional browser state only. Continue into hospital queues rather than stopping at this checkpoint.


## Hospital Operating Queues — Expansion 73, 4 December 2026

Admissions, Nursing Work and Discharges now share one scoped projection and table composition with search, sorting, column visibility, state/ward grouping, density and pagination preferences. Routine generated references were removed from Nursing Work; patient links open the same canonical stay. Human ward/bed labels replace technical keys. Summary cards derive from the complete scoped queue, independently of personal table search, not hardcoded metrics or clinical priority. Nursing stays remain active-only; Discharges retains the existing admitted-stay scope and shows decision, latest summary version and actual departure independently. No discharge clearance or clinical-readiness rule is added.

Local browser retained Sanjay's active stay and separately captured Tara's supplied recommendation. Required source timing/evidence validation blocked the first incomplete saves; completing those fields created one unadmitted recommendation. Admissions then showed one Awaiting Admission and one Active Stay. Search returned only Tara; State grouping retained both distinct groups. Nursing Work excluded Tara and showed Sanjay's occupancy with no current nursing receipt. Discharges showed no decision, signed summary or departure. At 390 px document width stayed 390; viewport reset and no browser console errors. [Admissions queue](expansion-hospital-admissions-queue.jpg).

Projection tests reject other-clinic/organisation stays and inaccessible patient registrations. They also retain uncertainty after reoccupying the same bed and after a later unsigned summary version; allocation alone does not manufacture occupancy. Inputs remain unchanged. Validation: 509 tests / 106 files (four workers), lint, type contracts, production build and package types passed; boundaries 7 workspaces / 1,329 modules and catalogue 30 pins passed. Docs and local recovery receipt follow. All walkthrough records are fictional local state. API/database integration, real authority, hosting and QA/work rounds remain deferred. Continue directly into diagnostics record navigation.


## Investigation Request And Report Context — Expansion 74, 4 December 2026

Investigation Requests now use canonical Overview and Report History sections with legacy redirects. The contextual title resolves the current scoped patient, while Request Information retains the original requester/time. Source report references remain meaningful; generated request and hospital-stay IDs were removed from routine investigation/results columns. Stay Care Record exposes the exact request. Header Actions links available source care/history; the version review page keeps report state inside Report Information rather than a floating badge. Separately uncaptured account names do not fall back to raw actor keys. No new clinical or filing rules.

Local walkthrough: Dr Nandini requested two existing generic investigation items on Sanjay's admitted stay. Anjali recorded source Lakeside-Report-A-01; repeating the same source reference retained exactly one version. Dr Nandini opened Version 1's explicit URL and saved its own attributed review note. Anjali then received a different amended source: Version 1 stayed reviewed, Version 2 awaited review and Investigation B stayed pending. Report History kept both source references, receipt recorder/times and separate review attribution. Receipt is not clinical review or actual investigation performance. Source capture contains no actual clinical measurements or treatment recommendations. [Report history](expansion-investigation-version-history.jpg).

At 390 px history document width remained 390, viewport reset. Self-review found Report Review's secondary menu lacked its reference owner; passing the request reference restored the compact action menu. Fresh browser followed that menu back to the canonical request, followed Stay Care Record's direct link and verified the old `/detail` redirect. No console errors. The fake localhost account was returned to Anjali at Jaipur Hospital. Tests add exact contextual-parent navigation plus cross-site/unknown-actor/unavailable-patient record guards without changing source history.

Final validation: 511 tests / 106 files with four workers, lint, type contracts, production build and package types passed; boundaries 7 workspaces / 1,332 modules and 30 catalogue pins passed. Docs and local recovery checks follow. The underlying hospital-linked investigation fixture remains deliberately partial: broader OPD/external ordering and genuine clinical authority are not completed by contextual navigation. API/database, real authentication, hosting and QA/work rounds remain deferred. Continue directly to laboratory request pages.


## Laboratory Request Sections — Expansion 75, 4 December 2026

Laboratory Requests now use configured Overview, Requested Tests, Specimens, Recorded Work and Reports sections. Collection capture has its own action route nested under Specimens; the old request `/detail` URL redirects. Header Actions uses only available patient context and capability-visible collection/report/referral actions; item decisions remain in the existing repository. Source descriptions can name an outside subject without creating or linking a local patient. Routine generated request references were removed from the queue; genuine source references remain. All displayed child specimens/work/reports are constrained to the exact request plus organisation/facility. Empty sections show specific recorded-fact states. Source civil dates use the shared formatter.

Local browser created Meera Joshi's source-only Lakeside Clinic request with source request reference LS-REQ-204 and no patient number. Direct collection capture was blocked until an acceptance account existed. Recording the supplied item decision opened Record Collection. The resulting Lakeside Specimen 204-A retained an explicitly unknown collector and partial source timing. The specimen page still showed No Receiving Event Recorded, and request Recorded Work/Reports remained empty: collection did not create receiving acceptance, analytical work or a report. The specimen was reachable from its own request section, preserving the same source subject. [Request specimens](expansion-laboratory-request-specimens.jpg), visually inspected after capture.

At 390 px document width remained 390, viewport reset. Legacy redirect and final console passed. Tests add source-only/local-patient context distinction, wrong clinic/actor/unavailable-source checks and collection's configured parent section without adding an action tab. Initial lint caught a not-yet-consumed scoped child projection; the rendering now consumes those exact filtered arrays. Final lint, type contracts, production build and package types passed; 513 tests / 106 files with four workers passed; boundaries 7 workspaces / 1,338 modules and catalogue 30 pins passed. Docs/recovery checks follow. A bounded memory observation before stopping dev for build was 412.6M physical / 1.0G peak via vmmap, not an indefinite memory-leak claim. API/database, genuine clinical authority, actual sample handling, hosting and QA/work rounds remain deferred. Continue into the linked specimen and report pages.


## Specimen Context And Receiving History — Expansion 76, 4 December 2026

Specimens now have canonical Overview and Receipt History, plus a separate receiving-event action route; old `/detail` links redirect. The context resolver requires both the exact scoped specimen and its readable request. Source-only subjects remain supported. Specimen Information holds the named subject, real source specimen label and receiving-account state. Collection details retain unknown collector/partial timing; civil dates use shared formatting. Prior-specimen navigation uses a readable scoped label rather than generated IDs. Header Actions links the exact parent request's Specimens section.

Local browser continued Lakeside Specimen 204-A from Meera's request. Empty history correctly remained No Receiving Event Recorded. The receiving form blocked an incomplete save; a separate source party and partial source timing then saved one receipt account with Anjali's recorder/time. Success returns to history rather than silently defaulting the form to the remaining rejection option. Visual review caught the rejection action being too prominent after receipt; it now lives explicitly in Actions. Fresh browser opened that menu item, showed the separate Rejected choice plus required source/reason fields, then left without saving. History still contained only the original receipt. No suitability, analytical completion, report or actual external sample action was inferred. [Receipt history](expansion-specimen-receipt-history.jpg).

The 390 px check stayed within 390 px, viewport reset. Legacy redirect, exact Request Specimens menu link and final clean console passed. Unit checks add configured event-parent navigation and source-only specimen access requiring its exact readable request, with missing/wrong-clinic sources rejected. Final validation: 515 tests / 106 files with four workers, lint, type contracts, production build and package types passed; boundaries 7 workspaces / 1,341 modules and 30 pins passed. Docs and local recovery receipt follow. Real specimen handling, clinical authority, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into laboratory report versions and source-account pages.


## Laboratory Report Versions And Source Accounts — Expansion 77, 4 December 2026

Laboratory Report now has canonical Overview and Version History with explicit version URLs and legacy redirects. New report preparation remains under its request's Reports section; revising a report remains under the report context. The shared version list opens exact historical content. Report Information groups patient, title, selected version and source state; a rectangular searchable version picker replaces floating state/selector clutter. Header Actions centralises Prepare New Version and exact Request Reports. Source verification/issue capture has a separate exact-version action route. Success returns to the same explicit version. Only the current unissued version offers capture; older/issued versions stay read-only for these commands. Existing repository stale/replay/source-correction checks remain unchanged.

Routine report IDs were removed from the release queue, and source-work cards now show the requested test name, source result, performer/timing and correction notice rather than generated work keys. Displayed work remains scoped to the exact request and organisation/facility; absent work is explicit. Source-only subject readability requires the exact request, and both source/report stores are observed for current context. These are fixture display/command controls, not genuine clinical signatory grants or live report delivery.

Local browser continued Meera's exact specimen/request: captured one supplied completed-work account with no numeric result/interpretation, prepared Lakeside Investigation Report Version 1, separately recorded exact-version source verification and then source issue. Preparing Version 2 required a change reason and retained the same work association. Version 1 preserved original content and both source accounts; Version 2 was a draft without copied verification/issue. Version History retained both titles/references, recorders/times and change reason. Directly opening Version 1's account action showed Source Account Is Not Available For This Version; no edit was saved. Source issue did not establish delivery, recipient receipt, clinical review or financial completion. [Both report versions](expansion-laboratory-report-versions.jpg), visually inspected.

Narrow history stayed 390 px with both entries; viewport reset. Old version `/detail` redirected to the exact canonical version; final console had no errors. Validation: 517 tests / 106 files with four workers, lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,345 modules and catalogue 30 pins passed. Docs/recovery checks follow. The walkthrough also found a remaining technical specimen-ID label in Laboratory Work: fix that queue next, rather than requiring user discovery. Database/API integration, real authority, actual samples/reports, hosting and QA/work rounds remain deferred.


## Laboratory Queue Controls And Readable Material — Expansion 78, 4 December 2026

Collection Work and Laboratory Work now use one typed read projection of accepted requested items. Generated item/reference columns and specimen-key labels were removed; real specimen labels and independent receiving-account text remain. Search uses the displayed specimen labels, not only a numeric count. Patient/test grouping, sorting, columns, density and pagination reuse the shared table controls. Cards count accepted items with/without collection or source-work accounts, not unique physical specimens, performed tests or clinical completion. One specimen linked to multiple items remains visible under each item without pretending there are multiple unique specimens. Work counts include recorded source accounts and do not imply completion.

The projection filters every child by exact request/item plus organisation/facility. Nearby work/report pickers use scoped current source records; missing requested-test labels do not fall back to internal keys. Source-only subject labels stay with their source, while the report queue observes patient changes for linked local registrations. Outside Laboratory Work's routine generated reference column was removed. The release queue now groups by latest source state, keeps Last Issued Version independently, and derives current Draft/Verification Recorded/Issue Recorded cards. No collection, testing, verification, delivery or clinical priority rule is added.

Browser retained Meera's one requested item, real Lakeside Specimen 204-A label, one receipt and one source-work account. Search by specimen label returned it; an unrelated search returned No Records Found. Requested Test grouping preserved its exact links. Release queue showed latest Version 2 Draft and Last Issued Version 1; no latest verification/issue was asserted. Collection queue showed one accepted item and none missing collection/rejected. Narrow release width stayed 390; viewport reset and final console clean. [Laboratory work queue](expansion-laboratory-work-queue.jpg), visually inspected. Screenshot review found wrapped labels misaligning card values; shared two-line label space now aligns all three values at the same measured top position. No styling fork or new card component.

Tests cover same-reference children in other scopes, declined tests, one shared specimen across two accepted items, rejection history, not-performed work accounts, no inferred receipt and no input mutation. Validation: 520 tests / 107 files with four workers passed; lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,346 modules and 30 catalogue pins passed. Documentation/recovery checks follow. All data is local fiction; API/database integration, genuine clinical/financial authority, hosting and QA/work rounds remain deferred. Continue directly into outside-laboratory referral navigation.


## Outside Laboratory Work Context — Expansion 79, 4 December 2026

Referral Laboratory Work now has configured Overview, Outside Work History and separate Record Account routes, with legacy redirects. Item-specific referral intake stays under the original request's Requested Tests context. Referral Information uses the original patient snapshot, outside destination and latest source-account label as plain text rather than a long status chip. The original request/item/material snapshots and existing source-change/evidence flags remain unchanged. Current material links require exact scoped source availability; captured descriptions remain readable when no current link is available. Parent-request navigation uses compact header Actions. Removed the duplicated destination field from Original Referral Request during final visual review.

Local browser captured Hillview Investigation Coordination for Meera's existing accepted item and Lakeside Specimen 204-A. Request capture did not create outside acceptance. Separate acceptance and dispatch source accounts were recorded. Dispatch showed Dispatch Awaiting Linked Outside Receipt. A later outside receipt referenced that exact dispatch and cleared only the documentary gap. Outside Work History retained all three attributed accounts, original snapshot and the receipt's dispatch link; no outside report, local laboratory result, clinical review, payment or actual external transport was created. [Outside-work history](expansion-outside-laboratory-history.jpg), visually inspected.

At 390 px history document width remained 390; viewport reset. Legacy referral `/detail` redirected to the canonical overview; final console was clean. A dev-stop recovery left the temporary browser on its connection-error document; a fresh background localhost tab restored the same local state without interacting with the blocked error document or changing browser protections. Unit checks add contextual history/action ownership, request-parent intake, wrong-clinic/missing-parent guards and preserved snapshot/source history.

Validation: 522 tests / 107 files with four workers, lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,349 modules and catalogue 30 pins passed. Final duplicate-field cleanup passed lint/type contracts/build/package types; no source commands changed. Documentation and recovery receipt follow. General outside-file storage, real service/clinical authority, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into imaging request/study/report pages.


## Imaging Request Context And Events — Expansion 80, 4 December 2026

Imaging Requests now use canonical Overview, Recorded Studies and Request History, plus separate request-event capture. Source-study capture inherits Recorded Studies context. Legacy `/detail` redirects. Request Information shows the scoped/local-or-source subject, requested examination and latest attributed source-event label as plain text; requested anatomy/side and source context remain their original facts. Header Actions centralises source-study and available patient links. Event save returns to history, retaining recorder and time. Current source-study links/counts require exact request plus organisation/facility. The queue removes routine internal references and adds shared examination/event grouping and administrative request/study-presence counts. A recorded study count is not a performed-examination or report count.

Local browser captured Meera's separate source-only Lakeside imaging requisition LS-IMG-205, with requested arm/Left side and partial source timing. Arrangement and later arrival were saved independently. Both attributed source accounts remained in Request History; neither created a study. Recorded Studies continued to show No Source Studies Recorded after arrival. No actual anatomy/side, acquisition, report, consent or clinical interpretation was inferred. [Imaging request history](expansion-imaging-request-history.jpg), visually inspected.

At 390 px document width remained 390; viewport reset. Legacy request redirect and final console passed. The local state remained in the fresh verification tab after dev restarts; old error tabs were left to normal tool cleanup rather than bypassing the browser's error-document restriction. Tests add exact section/action ownership and source-only versus inaccessible-local-patient contexts, wrong clinic/actor/missing-record guards and untouched event arrays. Validation: 524 tests / 107 files with four workers, lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,353 modules and 30 pins passed. Documentation/recovery checks follow. Real imaging workflow/clinical authority, database/API integration, image archives/PACS, hosting and QA/work rounds remain deferred. Continue directly into source-study and supplied-report navigation.


## Imaging Studies, Supplied Reports And Corrections — Expansion 81, 4 December 2026

Source studies now use canonical Overview, Supplied Reports and Correction History; supplied reports use Overview and Related Reports. Legacy `/detail` routes redirect. Capture forms inherit their request/study context; header Actions centralises source links. Study Information holds the supplied outcome and recorder/time. Requested imaging remains separate from actual source anatomy/side, with material unknowns explicit. Correction/replacement links use readable examination/report/version descriptions rather than internal keys. Every displayed child/correction/artifact requires the exact source and operating scope. Report attachment links require a currently readable document belonging to the actual linked local patient; unavailable attachments do not become guessed links. Image archives/PACS are not opened or simulated as real images.

Local browser continued Meera's imaging request. A partial source study preserved requested Left but actual side/anatomy Not Recorded, unknown operator and partial source timing. Original and amended supplied reports were saved as separate artifacts against that exact study, with explicit replacement reason. Related Reports opened the original content unchanged; both artifacts remained in the original study's Supplied Reports. A separate source-study correction then clarified anatomy/side while remaining partial. Its Correction History linked the earlier entry; opening the earlier study still showed the original actual-side unknown. The reports did not silently move to the correction. No source report established full acquisition, recipient delivery, clinical review, consent or money.

[Original study unknowns](expansion-imaging-study-source-unknowns.jpg), [report replacement](expansion-imaging-report-related.jpg), [study correction history](expansion-imaging-study-correction-history.jpg). Captured and visually inspected. Narrow correction history stayed 390 px; viewport reset. Both legacy study/report routes redirected; final console clean. Tests add exact artifact→study→readable-request context, source-only identity, missing/wrong-clinic parents and preserved unknown actual side.

Self-review also found both source-work forms preselecting Completed. Imaging study and laboratory work drafts now start with no outcome; one shared input validator retains the existing three allowed values, adds no default and gives a clear required-choice message. Browser opened both forms and submitted empty values: each displayed Select The Source Work Outcome without saving a record. Existing completed/partial/not-performed records remain unchanged. This is UI/input validation, not database or API integration.

Final validation: 528 tests / 108 files with four workers, lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,359 modules and catalogue 30 pins passed. Documentation/recovery checks follow. Real imaging acquisition/report authority, image storage, API/database integration, hosting and QA/work rounds remain deferred. Continue through reporting controls and pharmacy pages.


## Imaging Reporting Queue Controls — Expansion 82, 4 December 2026

Imaging Reporting now uses a scoped source-study projection: patient, examination, independently reported outcome, source/correction basis and exact supplied report artifacts. Report titles and supplied version descriptions are searchable; examination/outcome/source-record grouping and existing sorting/columns/density/paging controls are shared. Capture actions use existing display capabilities; hidden actions do not create grants. Source Study Accounts and with/without-report cards count source-study rows, not performed examinations, unique patients or clinical/reporting readiness. Original and correction remain separate rows, and report artifacts remain on their exact source study.

The shared source-work contract now owns outcome display text as well as the existing explicit input choice. Missing/unknown values display Outcome Not Recorded instead of silently becoming Completed or Not Performed. Laboratory source-work cards and imaging study/reporting views reuse it. This adds no workflow status option, database enum or API integration.

Local browser retained two Meera source-study accounts, one with the original/amended reports and the correction without reports. Both stayed Partly Completed. Search by Amended supplied artifact returned only its original source row; Source Record grouping kept Correction Recorded and Correction Entry independent. Cards showed 2/1/1. At 390 px document width stayed 390; viewport reset; no console errors. Visual review also found identical checkbox descriptions for the two rows; their source-record context is now included. Fresh browser confirmed distinct selection labels. [Reporting queue](expansion-imaging-reporting-queue.jpg), visually inspected.

Tests cover missing/inaccessible parent requests, same-reference child/correction records in another scope, exact original/replacement report associations, immutable inputs, a report alongside a not-performed account without changing its outcome, and the unknown-outcome presentation fallback. Final validation: 532 tests / 109 files with four workers, lint, type contracts, production build and all package types passed; boundaries 7 workspaces / 1,360 modules and catalogue 30 pins passed. Docs/recovery checks follow. Clinical/report authority, image/archive access, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into pharmacy supply/return/fulfilment pages.


## Pharmacy Supply Context And Handover — Expansion 83, 4 December 2026

Supply now uses canonical Overview, Handover, Stock Context, Returns and Collection And Delivery sections. Legacy `/detail` redirects. Return/fulfilment capture inherit the same supply context. Supply Information contains the actual scoped patient, product, prepared quantity and recorded state; routine generated references remain in URLs/Copy Reference rather than headings. Preparation retains the exact issued instruction/version and its original source context. An unavailable historical instruction does not erase the supply; unavailable stock does not become a guessed link. Handover mutation and secondary actions use existing capabilities, not new grants. Shared record navigation subscribes only to supply/patient owners for this family.

Local browser created a fictional issued Source Product A instruction for Sanjay in Jaipur Hospital: four Source Units requested, two prepared, no holding linked. Preparation stayed Prepared; Returns showed Handover Not Recorded. Empty handover submission was rejected without changing state. Separately supplied collection evidence then recorded handover, preserving preparation and partial source timing. Stock Context still showed No Stock Holding Linked, and Collection And Delivery showed no requests. No stock movement, administration, return, refund or payment was created. Legacy redirect, 390 px width and clean console passed. [Supply handover](expansion-pharmacy-supply-handover.jpg), visually inspected.

Validation: 534 tests / 109 files, type contracts, production build and package types passed; final lint passed; boundaries 7 workspaces / 1,365 source modules and catalogue 30 pins passed. Tests cover historical-source absence, inaccessible patient/clinic context, exact section/action ownership and unchanged handover state. Documentation and recovery checks follow. Database/API integration, real dispensing authority, hosting and QA/work rounds remain deferred. Continue directly into pharmacy return context and source receipt.


## Pharmacy Return Request And Receipt — Expansion 84, 4 December 2026

Returns now have canonical Request and Receipt sections with configured global metadata, a contextual sidebar and legacy `/detail` redirect. Original Supply is a compact header Action. Return Information holds the scoped patient/product, requested quantity and independently recorded state. Request source, actual receipt quantity/unit, supplied condition/custody and recording time remain separate. Patient and original-supply lookups require their exact current operating scope. Receipt mutation uses its existing capability; viewing a page creates no new grant. Supply-side return links now include quantity, state and recording context to distinguish multiple requests without displaying internal IDs.

Local browser continued Sanjay's original two-unit handover. A return request for two Source Units remained Request Recorded until a separate receipt was supplied. Empty receipt failed all required fields without saving. The source then recorded only one unit received and custody pending review; the two-unit request and original two-unit handover remained unchanged. No reuse/safety decision, stock availability, new handover, financial adjustment or refund was inferred. Original Supply and linked-return navigation worked. Legacy redirect, 390 px document width and console passed. [Return receipt](expansion-pharmacy-return-receipt.jpg), visually inspected.

Validation: 535 tests / 109 files, type contracts, production build, package types and lint passed; boundaries 7 workspaces / 1,367 source modules and catalogue 30 pins passed. Tests cover missing/wrong-clinic/wrong-patient supply relationships, record-context ownership and unchanged receipt facts. Documentation/recovery checks follow. Database/API integration, real authority/stock/financial decisions, hosting and QA/work rounds remain deferred. Continue directly into collection/delivery request history and source accounts.


## Collection And Delivery Context And History — Expansion 85, 4 December 2026

Fulfilment work now has canonical Request and Handoff History sections plus separate Record Account capture. Legacy `/detail` redirects. Request capture entered from a supply keeps that exact selection fixed. Global metadata and contextual navigation replace content breadcrumbs and local tabs. Patient Information resolves the current scoped patient, while the original request retains its captured supply/quantity/handover snapshot. Unavailable or changed live source raises review context without erasing historical accounts. Prepared Supply is a compact header Action when currently readable. Source-account save returns to history. Linked-movement selection is shown only for the existing receipt/return-receipt/clarification kinds that use it; repository validation still owns exact allowed relationships. The queue uses the current patient name, shared search/grouping and meaningful source rows without routine internal IDs.

Local browser prepared Sanjay's separate second two-unit portion against the same fictional four-unit instruction; it was not the earlier collected/returned portion. Its delivery request began with no handoff accounts. A separate dispatch raised Movement Awaiting Exact Linked Receipt Evidence. An exact same-unit two-unit receipt linked to that dispatch cleared the documentary flag only; both source accounts remained attributed in history. A later clarification retained both and verified save-to-history navigation. Original preparation still remained Prepared: these source accounts did not post stock, rewrite supply handover, administer medicine or create money. Patient search/grouping, 390 px width, source links, legacy redirect and console passed. [Delivery history](expansion-pharmacy-delivery-history.jpg), visually inspected before the later clarification.

Validation: 537 tests / 109 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,370 source modules and catalogue 30 pins passed. Tests prove context survives unavailable live supply but never crosses the actual patient's operating scope, and capture/legacy routes retain one owner. Documentation and recovery checks follow. General file storage, real delivery/clinical/financial authority, database/API integration, hosting and QA/work rounds remain deferred. Continue through stock and dispensing queue/detail refinements.


## Stock Holding Context And Independent Source Facts — Expansion 86, 4 December 2026

Stock holdings now use canonical Overview, Movement History, Availability and Counts. Source movement, source availability and reversal have separate capture routes with the exact holding context; count capture inherits Counts. Legacy `/detail` redirects. Holding Information contains product/place, recorded balance and independently reported availability. Header actions use existing read/write capabilities. Scoped movement/count/availability rows cannot be borrowed from another operating clinic. Reversal references use readable source quantity/recording labels instead of raw movement IDs. Capture saves return to their histories. The availability history is now a distinct reusable read component, preserving opening and later source accounts with recorder/time; it is not a continuously displayed edit form.

Local browser opened ten fictional Source Units of Material A in Jaipur Main Store, availability Not Established. A separately reported department issue reduced the recorded balance to eight without creating patient supply or administration. A source correction/reversal restored the recorded balance to ten while retaining both entries and the original source account; no physical return was inferred. Empty availability failed evidence/basis/party/timing validation. A separate Source Hold account preserved opening uncertainty and left quantity ten. Counts remained empty. Legacy redirect, 390 px document width and console passed. [Movement and reversal history](expansion-stock-movement-history.jpg), visually inspected before the later hold.

Validation: 539 tests / 109 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,377 source modules and catalogue 30 pins passed. Tests cover patient-independent stock context, wrong-clinic/account rejection, action ownership and unchanged source facts. Documentation/recovery checks follow. Real stock authority, supplier/patient financial posting, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into stock count evidence and queue refinements.


## Stock Count Evidence And Captured Comparison — Expansion 87, 4 December 2026

Counts now have canonical Count and Evidence History sections; correction capture inherits the same record context and legacy `/detail` redirects. Count Information separates source count from its captured recorded balance and exact same-unit difference. Opening quantity, comparison time and included source movement descriptions remain the saved basis; they are not recalculated from a later live balance. Routine movement/count IDs no longer appear in the content. Missing/current source records are distinguished, scoped correction links cannot borrow another holding/clinic, and recorder fallback is meaningful rather than a raw account key. A readable historical count can remain visible when its live holding is unavailable; mutation capture still needs the actual holding.

Local browser counted nine Source Units against the same holding's captured balance ten (difference −1). Separate corrected source evidence recorded ten against ten (difference zero), with a reason and its own comparison/recorder. Earlier nine-unit content and comparison remained unchanged and linked to later evidence; the old count no longer offered another direct correction. Included issue/reversal descriptions were readable. Holding Counts retained both, while the actual recorded balance stayed ten and availability Source Hold. No stock movement, release, money or write-off was created. Source links, legacy redirect, 390 px width and console passed. [Count evidence history](expansion-stock-count-evidence-history.jpg), visually inspected.

Validation: 541 tests / 109 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,379 source modules and catalogue 30 pins passed. Tests cover historical holding unavailability, clinic/account boundaries, exact capture ownership and unchanged saved comparison. Documentation/recovery checks follow. Database/API integration, real stock/financial authority, hosting and QA/work rounds remain deferred. Continue directly into stock/dispensing queue controls.


## Stock Queue Projections And Controls — Expansion 88, 4 December 2026

Stock counts and movements now use scoped pure UI projections. Current holding names/places, correction context and reversal descriptions cannot resolve through a foreign clinic or different holding. Source records remain visible when their live holding is unavailable; a guessed current-holding link is not rendered. Routine reference columns/selection descriptions were removed. A shared source-movement display helper in the existing stock contract owns signed quantity/purpose/recording text for queue reversals, detailed reversals and captured comparison entries.

Counts retain original and corrected rows, meaningful selection labels, scope-aware history grouping, and administrative cards (count accounts / earlier corrected accounts / comparable accounts). Stock movements show account counts, human direction/purpose groups and readable exact reversal descriptions. Stock holdings gain location/availability grouping and holdings/hold/negative-balance counts; quantities are never summed across holdings or units. Capture actions follow existing capabilities. Header wording was shortened after visual review. Source Count sorting compares exact quantities numerically within the same unit rather than comparing the display string.

Local browser retained the original nine-unit and corrected ten-unit counts. Search Has Corrected Source returned only the earlier account; grouping retained both histories. Cards showed 2/1/2. Descending numeric sort correctly placed ten before nine. Movement cards showed 2/1/1, purpose groups Department Issue/Count Correction retained original/reversal and current source descriptions. Stock showed one holding, one Source Hold and zero negative balances; availability grouping displayed Source Hold rather than an internal enum. Stock and the wider movement table stayed inside the 390 px page, with horizontal overflow confined to the shared table. Console passed. [Count queue](expansion-stock-count-queue.jpg), [movement queue](expansion-stock-movement-queue.jpg), visually inspected.

Validation: 545 tests / 110 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,380 source modules and catalogue 30 pins passed. Projection tests cover foreign/missing holdings, wrong-holding/foreign corrections, exact reversal parent scope, unchanged source arrays and readable identifier-free descriptions. Documentation/recovery checks follow. Database/API integration, live stock/financial authority, hosting and QA/work rounds remain deferred. Continue directly through dispensing/return queue controls.


## Dispensing And Return Queue Projections — Expansion 89, 4 December 2026

Dispensing and Pharmacy Returns now use pure scoped projections. Patient labels come from the readable current patient. Instruction handover totals require the exact patient, instruction version and item; prepared-only rows, another clinic, a different item/version/patient or unlike units cannot silently contribute. Exact decimal addition is retained, with an explicit review fallback if supported precision is exceeded. Historical supply rows remain readable without inventing a current instruction. Return rows require the exact same-scope same-patient original supply. Request quantity and recorded receipt quantity remain independent. Capture actions follow existing display capabilities.

Routine IDs/reference columns and ID-based selection labels were removed; the return's Original Supply column now displays the actual product and opens the exact supply. Visual testing caught the human-readable column still using its old ID-shaped column key, which triggered the shared technical-reference hiding rule; its key was corrected and a fresh browser verified the product column is visible and searchable. Cards count issued item/prepared supply/handover accounts, and return requests/receipt accounts/requests without a receipt. Shared search, patient/state grouping, columns, density and pagination remain available.

Local browser showed one issued four-unit item, two independent two-unit prepared supply records and one handover account. The issued row counted two handed-over units only; the second portion remained Prepared even though independent delivery source accounts exist elsewhere. Search isolated the second portion; State grouping retained both. Returns showed Sanjay, Source Product A, two requested units and one received unit. Cards were 1/2/1 and 1/1/0 respectively. Product search, 390 px page width and clean console passed. [Dispensing queue](expansion-pharmacy-dispensing-queue.jpg), [return queue](expansion-pharmacy-return-queue.jpg), visually inspected. No new stock/administration/return/payment event was created by these queue changes.

Validation: 549 tests / 111 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,381 source modules and catalogue 30 pins passed. Projection tests cover exact issued-version/item/patient matching, later drafts, fractional quantities, unlike units, missing readable patients, historical supplies and partial returns without mutating evidence. Documentation/recovery checks follow. Database/API integration, real dispensing/financial authority, hosting and QA/work rounds remain deferred. Continue directly into purchasing request/order context pages.


## Purchasing Request Context And Exact Order Associations — Expansion 90, 4 December 2026

Purchase requests now have canonical Overview, Requested Items and Related Order Versions, with inherited order-preparation context and legacy `/detail` redirect. Request Information uses function/place/item count and recorder/time; request fields and item specifications remain separate. Prepare Order follows existing capabilities. A pure UI association projection retains the exact order version containing a valid request-item link. It does not substitute a later supplier/version or interpret a linked draft as approval, fulfilment or payment.

Local browser created General Stores' ten Sealed Pack Gauze Pack request for Jaipur Main Store. Requested Items retained specification/unit; Related Order Versions initially showed no linked versions. Prepare Order carried the exact item association into an Aravali Supplies draft, with no unit price/currency or source issue. The request then linked specifically to Version 1 and displayed No Source Issue Recorded. No live order, delivery, stock or money was created. [Request order-version context](expansion-purchase-request-order-versions.jpg), visually inspected. Legacy redirect, 390 px width and console passed.

The optional date was checked separately after an automated fill failed to commit its displayed native date input: the first request therefore retains no needed date. Native keyboard date entry on a separate Maintenance/Replacement Lamp request survived later edits and saved/displayed 08 Dec 2026. No shared date code changed, no date was backfilled and no timestamp conversion was used for this civil date.

Validation: 551 tests / 111 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,385 source modules and catalogue 30 pins passed. Tests prove exact version/item association, foreign/wrong-item exclusions, preserved input history and patient-independent scoped request context. Documentation/recovery checks follow. Real purchasing authority, live supplier actions, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into purchase-order version/source-issue/delivery navigation.


## Purchase Order Current And Historical Version Context — Expansion 91, 4 December 2026

Purchase orders now use canonical current Overview/Version History/Current Version Deliveries, while an exact version has its own Overview/Source Issue/Deliveries sidebar. Edit and goods-delivery capture inherit their proper owner. Both old `/detail` patterns redirect. Compact actions open exact versions, all versions, source issue capture or delivery capture as permitted. Source issue capture always has an explicit version URL; an emerging later draft cannot retarget it. Old evidence is read-only and not copied into a new draft. Request links resolve the actual same-scope request item and use meaningful function/item labels; version deliveries require exact version/line scope.

Shared page-registry navigation now retains only validated parameters belonging to the current route. Missing/invalid parameters return no record context, and unrelated values are omitted. The purchase-order resolver uses the selected version parameter so a historical heading/source card does not pick up a later supplier name. Current and exact-version families subscribe to their owning order store. The version list reuses the shared RecordVersionList; no new access grant or workflow status was introduced. Empty source-issue validation now uses the shared readable validation-message helper rather than raw schema details, after browser self-review caught that issue.

Local browser continued the Aravali Supplies Version 1 draft. Missing source evidence blocked saving. Separately supplied Version 1 issue evidence was recorded locally, creating no transmission or goods receipt. A revised Version 2 draft changed the source supplier name to Aravali Supply House; its issue evidence remained absent. Version History retained both names and independent source-issue states. Exact Version 1 headings/fields/source evidence stayed Aravali Supplies; Deliveries remained empty. Empty Version 2 issue submission displayed a readable message without saving. Root/version legacy redirects, 390 px layout and console passed. [Historical issue](expansion-purchase-order-historical-issue.jpg), [version history](expansion-purchase-order-version-history.jpg), visually inspected.

Validation: 553 tests / 111 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,392 source modules and catalogue 30 pins passed. Tests cover route-parameter whitelisting/validation, exact-version links, later supplier changes, unavailable versions, operating scope and unchanged source facts. Documentation/recovery checks follow. Database/API integration, actual purchasing/approval/financial authority, live supplier actions, hosting and QA/work rounds remain deferred. Continue directly into goods delivery, source acceptance and supplier-return pages.


## Goods Receipt Delivery And Source Acceptance — Expansion 92, 4 December 2026

Goods receipts now have canonical Delivery/Source Acceptance/Supplier Returns and separate acceptance capture. Return capture inherits the receipt; old `/detail` redirects. Delivery Information separates reported item/quantity, exact available source order/version/line and the presence of acceptance evidence. Scoped source links and actions do not borrow another order/clinic. Delivery source and acceptance source each retain their own recorder/time. Readable receipt history is not erased by a missing live order; actions that need that order remain unavailable. Acceptance validation uses field messages/shared safe feedback. Evidence review retains the existing quantity/unit comparison semantics without converting units or inventing dispositions.

Local browser continued the source-issued Aravali Supplies Version 1 order, after Version 2 had become a different unissued draft. Delivery capture was fixed to Version 1 and its exact ten-pack line. A separately reported six-pack delivery created no acceptance. Empty acceptance was rejected; later source evidence classified four accepted, one held and one rejected Sealed Pack, retaining the six-pack delivery and independent source/recording times. No supplier return was created automatically. Version 1 showed the receipt; Version 2 still had none. Stock, supplier credit, payment and actual dispatch were not posted. Legacy redirect, source links, 390 px width and console passed. [Goods acceptance](expansion-goods-receipt-source-acceptance.jpg), visually inspected.

Validation: 555 tests / 111 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,396 source modules and catalogue 30 pins passed. Tests cover receipt-owned historical context, unavailable live orders, exact-version intake parameters, acceptance/return capture ownership, wrong-clinic/account exclusion and unchanged evidence. Documentation/recovery checks follow. Database/API integration, live stock/financial authority, supplier actions, hosting and QA/work rounds remain deferred. Continue directly into supplier-return request/handover/receipt context.


## Supplier Return Source Evidence — Expansion 93, 4 December 2026

Supplier returns now have canonical Request/Source Handover/Supplier Receipt sections and separate source capture pages. The legacy detail URL redirects. A scoped return owns its readable history even when the live delivery is unavailable; mutations requiring delivery/order context stay unavailable. Original delivery links use meaningful item/quantity text. Request, handover and supplier acknowledgement retain separate sources, source timing and actual recording account/time. Validation uses readable field feedback, and existing documentary comparisons remain independent of stock or finance.

Local browser continued the six-pack delivery by requesting return of one rejected Sealed Pack to Aravali Returns Counter. A separately supplied acknowledgement was entered first: the page correctly showed Supplier Receipt Has No Recorded Handover Source. Later entry of the independently supplied dispatch copy, describing an earlier source movement, cleared only that documentary gap. The acknowledgement and one-pack request remained intact. Six delivered/four accepted/one held/one rejected were not overwritten. No stock, refund, supplier credit or live dispatch was posted. 390 px layout and console passed. [Return handover](expansion-supplier-return-handover.jpg), visually inspected.

Validation: 557 tests / 111 files, type contracts, lint, boundaries 7 workspaces / 1,401 source modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Database/API integration, actual supplier/financial actions, hosting and QA/work rounds remain deferred. Continue directly into purchasing queue projections.


## Purchasing Queue Projections — Expansion 94, 4 December 2026

Purchase requests, orders, goods receipts and supplier returns now use scoped pure projections and readable selection labels. Source-version and receipt lookups require the same organisation/clinic; missing parents keep the own source account with explicit unavailable context. Receipt labels require the exact version and line, preventing a later supplier name from rewriting a historical delivery. Order summaries distinguish the current unissued version from older source-issue history. Requests count actual item-linked versions without declaring fulfilment. Return links show original delivery description/quantity. Quantities remain alongside their source unit, with numeric delivery sorting only within the same unit. Shared cards, grouping, search, column visibility and pagination are reused; new actions follow configured display capabilities.

Local browser retained two requests, one linked to both historical/current order versions and one with the separately captured 08 Dec 2026 date. Order cards showed one current unissued draft and one account with source issue history. The delivery grouped under Aravali Supplies Version 1 while the current order showed Aravali Supply House Version 2. One six-pack delivery retained source acceptance; the one-pack return retained independent handover/acknowledgement. No raw record reference was needed for these row labels. [Grouped delivery queue](expansion-purchasing-receipt-queue.jpg), visually inspected; [return queue](expansion-purchasing-return-queue.jpg). 390 px page width and console passed. No new stock, supplier credit, payment or transmission was created.

Validation: 561 tests / 112 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,402 modules and catalogue 30 pins passed. Tests cover exact historical labels, wrong-scope/missing-line parents, unknown needed dates, empty order histories and unchanged source facts. Documentation/recovery checks follow. Database/API integration, financial authority, hosting and QA/work rounds remain deferred. Continue directly into finance source-context pages.


## Supplier Obligation Context And Evidence — Expansion 95, 4 December 2026

Supplier/partner obligations now have canonical Overview/Original Obligation/Captured Purchasing Context/Source Activity History, separate source activity capture and legacy detail redirect. Own-record scope and configured capabilities control the sidebar/actions. Captured supplier/version/line and delivery acceptance quantities remain readable independently of a later live order. Missing live parents now have accurate unavailable review messages rather than being mislabelled as newer evidence. Source activity uses the existing shared form/history and returns to history on save. Shared history no longer exposes an unknown recording-account key as its person label.

Local browser recorded a supplied 1,200 INR invoice against Aravali Supplies Version 1 and the six-pack delivery, after the differently named Version 2 existed. Captured context retained ten ordered, six delivered, four accepted/one held/one rejected Sealed Pack. Missing activity evidence was rejected. A separate 200 INR supplier credit report appeared in source history, retaining the original 1,200 INR invoice without calculating a payable balance or making a payment. Invoice acceptance and bank realisation remained unestablished. Original source, actual recorder/time and reported timing stayed separate. Canonical sidebar, legacy redirect and 390 px layout passed. [Supplier obligation history](expansion-supplier-obligation-history.jpg), visually inspected. Initial local compilation exposed a misplaced client directive introduced during editing; it was corrected before the walkthrough and production validation.

Validation: 562 tests / 112 files, type contracts, lint, boundaries 7 workspaces / 1,407 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Tests cover own-record context, wrong-clinic/account exclusion and capture navigation. Database/API integration, financial posting/approval authority, live supplier activity, hosting and QA/work rounds remain deferred. Continue directly into settlement and reconciliation pages.


## Settlement Source And Review Context — Expansion 96, 4 December 2026

Settlement/reconciliation records now use canonical Overview/Batch Source/Captured Collections/Evidence And Review History, plus separate bank/custody and comparison-review capture. Old detail URLs redirect. Shared contextual navigation names the actual supplied batch reference and preserves the same scoped source record. Original batch figures, captured collection evidence and later bank reports remain separate. Review history names the specific bank/custody sources used, instead of showing internal event keys. The source activity form and attributed review form return to history after saving.

Local browser created JP-CARD-206 with 5,000 INR gross, 20 fees and 4,980 net, explicitly without a local collection association. Independently supplied bank credit of 4,980 produced a zero arithmetic difference, while collection/review gaps remained. An Unresolved review retained only the credit evidence known at that time. A later source reversal preserved the credit and original review, changed bank comparison to Not Established and showed Newer Evidence Requires Another Review. It created no new patient receipt, bank transaction or financial posting. Captured Collections remained explicitly unlinked. Legacy redirect, 390 px width and console passed. [Reversal and retained review](expansion-settlement-reversal-review.jpg), visually inspected.

Validation: 564 tests / 112 files, type contracts, lint, boundaries 7 workspaces / 1,413 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Tests cover operating scope, nonpatient source context, shared section ownership and separate capture routes; existing arithmetic/reversal/stale-review tests remain passing. Database/API integration, financial approval/execution, hosting and QA/work rounds remain deferred. Continue directly into period-review pages.


## Period Snapshot And Source Account Context — Expansion 97, 4 December 2026

Period reviews now use canonical Snapshot/Source Accounts/Snapshot History and separate source-account capture. Revision inherits the same context; legacy detail redirects. The record sidebar names the latest saved review title. Snapshot values, supporting source snapshots and attributable accounts remain distinct. Capture returns to Source Accounts, preserving the opened snapshot basis and existing stale-version protection. No ledger close/lock, authority grant or accounting policy was introduced.

Local browser created a Jaipur source-position snapshot with 1,000 INR opening, -200 movement and 800 closing, retaining two settlement source accounts and one unresolved review. Zero arithmetic difference did not imply zero funds or closure. A source review account explicitly concerned Snapshot 1. A later supplied closing-only revision to 900 INR produced Snapshot 2 and a 100 INR discrepancy; Snapshot History retained both 800 and 900, while the old review still named Snapshot 1. No dates were invented for an unknown source cutoff. Legacy redirect, 390 px width and console passed. [Exact review basis beside current snapshot](expansion-period-snapshot-source-account.jpg), visually inspected.

Validation: 565 tests / 112 files passed. Lint caught and removed a now-unused breadcrumb import. Type contracts, lint, boundaries (7 workspaces / 1,417 modules), catalogue (30 pins), production build and package types passed; documentation/recovery checks follow. Tests cover nonpatient contextual navigation, operating scope and capture/revision ownership; existing source arithmetic/history/stale-review tests remain passing. Database/API integration, financial posting/closure execution, hosting and QA/work rounds remain deferred. Continue directly into finance queue controls and funding/refund pages.


## Finance Queue Controls — Expansion 98, 4 December 2026

Obligation, settlement/reconciliation and period-review queues now reuse shared account cards, readable selection labels and configured action visibility. Grouping includes supplier/currency, custodian/review and period scope/current account as applicable. Cards count scoped source accounts and evidence presence rather than summing unrelated money. Supplier amount sorting compares exact amounts within currency, with unknown values preserved. Settlement review labels sort as labels; the exact bank-difference comparator now belongs to the bank-difference column instead of incorrectly sorting review labels by money. Period summaries use the latest snapshot only and do not attach an older review account to a newer snapshot.

Local browser showed the retained supplier invoice/credit report, one reversal-bearing settlement with unresolved comparison and five review flags, and the period's 100 INR discrepancy with Not Recorded For This Snapshot. Currency grouping retained the 1,200 INR original invoice without subtracting the 200 credit. Existing search, columns, density and pagination stayed available. 390 px page width and console passed. [Reconciliation queue](expansion-finance-reconciliation-queue.jpg), visually inspected. No source facts, postings, approvals or bank actions changed.

Validation: 565 tests / 112 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,417 modules and catalogue 30 pins passed. This presentation-only increment reuses existing source arithmetic/unknown-value tests and adds no implementation-mirroring tests. Documentation/recovery checks follow. Database/API integration, financial execution, hosting and QA/work rounds remain deferred. Continue directly into refund/funding source-context pages.


## Credit And Refund Request Context — Expansion 99, 4 December 2026

Credit/refund records now have canonical Overview/Original Request/Captured Collection/Source Activity History, separate source capture and legacy detail redirect. Linked patient context requires a readable patient in the same operating scope; a genuinely source-only request does not invent one. Original collection amounts/payer/recipient/outcome are shown from the saved snapshot, without exposing internal evidence keys. Missing live collection context now has an accurate unavailable note instead of implying a later event. Original collection queue text is meaningful captured context and selection labels no longer use the record reference. Shared attributed activity/history and scoped document selection remain unchanged.

Local browser recorded Sanjay's supplied 1,000 INR refund request without inventing an original collection or granting payout authority. Captured Collection explicitly remained unlinked. A separate supplied decision discussing only 600 INR appeared in history while Request Information retained 1,000 INR. No approval command, payout, internal credit, recipient receipt, stock or ledger posting occurred. The actual account/time and reported source timing remain independent. Legacy redirect, 390 px width and console passed. [Partial decision beside original request](expansion-refund-partial-decision-history.jpg), visually inspected.

Validation: 567 tests / 112 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,422 modules and catalogue 30 pins passed. Tests cover unavailable linked patients, source-only context, wrong-clinic exclusion, inherited capture and preserved collection snapshots without a false newer-event claim. Documentation/recovery checks follow. Database/API integration, financial authority/execution, hosting and QA/work rounds remain deferred. Continue directly into funding work and payer-query context.


## Funding Work Source Context — Expansion 100, 4 December 2026

Funding work now has canonical Overview/Original Work Scope/Captured Arrangement/Related Claims/Source Activity History and separate source capture. Legacy detail redirects. Source activity requires the existing configured coverage activity capability; read-only sections remain distinct. The contextual sidebar resolves the actual saved purpose only while its linked patient remains readable. Captured arrangement name/version/references stay separate from the current patient arrangement directory. Related claims retain both work and patient scope, with an explicit empty state when none is linked. The existing shared source activity/history and document selectors are reused.

Local browser continued Sanjay's Jaipur account with a supplied funding-coordination request. No arrangement, claim, amount or service dates were invented. Captured Arrangement and Related Claims explicitly remained empty. A separately supplied query asking for the service window and arrangement evidence saved into history; Source Amount remained Not Supplied and the original work scope stayed intact. A query does not establish approval or payment. Legacy redirect, 390 px width and console passed. [Funding query history](expansion-funding-query-history.jpg), visually inspected. The suspected save-to-detail scroll offset did not persist on the settled canonical page; no global scrolling change was introduced without a confirmed defect.

Validation: 568 tests / 112 files, type contracts, lint, boundaries 7 workspaces / 1,428 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Tests cover linked patient availability, wrong-clinic/account exclusion, own-store context and inherited source-capture navigation; existing immutable arrangement/source-window tests remain passing. Database/API integration, payer decisions/financial execution, hosting and QA/work rounds remain deferred. Continue directly into claim/payer-query source pages.


## Claim Source And Payer Query Context — Expansion 101, 4 December 2026

Claim-source records now have canonical Overview/Original Claim Source/Captured Funding Scope/Source Activity History and separate source capture. The supplied claim reference names the context; the linked patient must remain readable. Legacy detail redirects. Claimed amount, intended recipient and source scope remain separate from acknowledgement, query, response, decision and reported payout. Captured funding scope/reference count stays historical; later or unavailable funding evidence produces an accurate review note rather than relinking. Existing display capabilities are centralised once for source activity routes/options. Read-only navigation hides capture; a response capability offers response only. These controls remain fake-account UI availability, not backend authorisation. Payout recipient appears only for payout activity through the existing shared conditional-fields mechanism.

Local browser connected Sanjay's supplied 12,000 INR CL-SRC-JP-206 to the prior funding work, retaining its one captured activity reference and service scope. An independent packet acknowledgement cleared only the missing acknowledgement note. A later payer query retained that receipt history without a decision/payment or new financial posting. Funding's Related Claims opened the same claim; the claim's current funding-history link opened the exact history section. The final conditional field/link checks initially saw stale dev rendering, so the owned server was restarted and both changes were reverified against the final files. Legacy redirect, 390 px width and console passed. [Claim query history](expansion-claim-source-query-history.jpg), visually inspected. No live filing occurred.

Validation: 570 tests / 112 files, type contracts, lint, boundaries 7 workspaces / 1,434 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Tests cover source-scoped context, unavailable patients, capture ownership, read-only/response/payout display choices and later funding evidence without snapshot mutation. Database/API integration, payer/financial execution, hosting and QA/work rounds remain deferred. Continue directly into collection report/evidence context.


## Collection Report And Receipt Evidence Context — Expansion 102, 4 December 2026

Collections now have canonical Overview/Original Collection Report/Receipt Evidence History/Related Credit And Refund Requests, separate evidence capture and legacy detail redirect. Patient-linked context requires the exact readable patient; a genuinely unmatched source account keeps its own purpose. Capture follows the existing collection-confirm display capability and retains the opened evidence count. Shared field presentation replaces duplicated report/history markup and account keys; the original source report is never rewritten by receipt evidence. Related refund requests require an explicit collection association, and known patient context excludes unrelated-patient links.

Local browser recorded Sanjay's reported 5,000 INR advance without confirming money receipt. Empty receipt evidence was rejected. Independent receiving-account evidence established 4,800 INR, preserving both original report and source receipt and showing their discrepancy. No fee, write-off, adjustment, liability or ledger posting was inferred. Related Refund Requests remained empty despite another request for the same patient, because that request had not been linked to this collection. Legacy redirect, 390 px width and console passed. [Reported versus evidenced amount](expansion-collection-receipt-difference.jpg), visually inspected.

Validation: 572 tests / 112 files, type contracts, lint, production build and package types passed; boundaries 7 workspaces / 1,439 modules and catalogue 30 pins passed. Tests cover scope, unavailable linked patients, genuine unmatched context, read-only capture visibility and unchanged source facts; existing evidence/reversal/duplicate tests remain passing. Documentation/recovery checks follow. Database/API integration, financial execution, hosting and QA/work rounds remain deferred. Continue directly into patient-linked funding/claim/refund/collection queues.


## Patient-Linked Finance Queue Scope And Controls — Expansion 103, 4 December 2026

Funding, claim, refund and collection lists now share one operating-scope patient lookup/filter in the consumed care-contract package. Linked records are omitted when their exact organisation/active-clinic patient is unavailable; source-only accounts appear only for explicitly supporting owners. Same-number foreign/other-clinic patients cannot supply a row name. This is UI scope selection, not an authorisation grant. Source amount formatting also has one shared owner, preserving known currency with unknown amount and keeping actual zero distinct; lists, source history and obligation presentation consume it. Shared cards count accounts/evidence presence, not financial totals. Grouping includes payer/source and exact amount sorting stays currency-aware. Routine reference columns and raw selection labels have been removed from these lists.

Local browser showed Jaipur's claim/query/acknowledgement, funding query without decision, refund decision without payout and collection receipt with a remaining discrepancy. Switching to North removed the Jaipur claim and changed its cards to zero; returning restored the same claim. Collection queue retained 5,000 reported beside 4,800 receipt with review context. Existing columns/search/group/density/paging stayed available. 390 px page width and console passed. [Collection queue](expansion-patient-finance-collection-queue.jpg), visually inspected. No underlying source or financial records changed.

Validation: 575 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,439 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. New tests cover colliding patient references across scopes, unavailable associations, explicitly unmatched accounts, immutability and unknown/known-currency/zero amount semantics. Database/API integration, financial authority/execution, hosting and QA/work rounds remain deferred. Continue directly into estimate/charge/bill contextual pages.


## Estimate Current And Historical Context — Expansion 104, 4 December 2026

Estimates now have canonical current Overview/Estimated Items/Version History and exact-version Overview/Estimated Items. Revision inherits current estimate context, while historical headings resolve the selected saved version title. Both legacy detail patterns redirect. Shared RecordVersionList and RecordFieldList replace local tab/history markup. Exact planned-item links require the same patient, scope, plan version and item version; missing source labels do not borrow a newer item. Unknown line amounts remain distinct from stated amounts and a sum is established only when all line amounts are known.

A shared pure version-parameter parser accepts canonical positive safe integers only. Malformed version input cannot silently fall back to latest. Local browser created Sanjay's initial quote with one unknown line and one 200 INR line; total remained unestablished. A later revision changed the title and supplied a 5,000 INR first line, producing a 5,200 INR sum without inventing quantity/unit price, a charge or a bill. Exact Version 1 retained its original title, assumptions, unknown first price and unestablished sum. Version History retained both; malformed `01` returned Page Not Found. Root/version legacy redirects, 390 px width and console passed. [Historical unknown-price estimate](expansion-estimate-historical-unknown-price.jpg), visually inspected.

Validation: 577 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,444 modules and catalogue 30 pins passed. Production build and package types passed; documentation/recovery checks follow. Tests cover later title changes, exact old version context, scope, invalid/unavailable versions and parser bounds. Database/API integration, invoice/financial authority, hosting and QA/work rounds remain deferred. Continue directly into charge review and bill draft contextual pages. The malformed-route check also exposed an existing nested main landmark in the shared not-found experience; keep that accessibility cleanup in the following shared-shell pass, not a reason to stop this goal.


## Charge Source And Exact Version Context — Expansion 105, 4 December 2026

Charges now use canonical Overview/Recorded Work Source/Version History/Related Bill Versions, with exact-version sections and compatibility redirects. Shared fields/history and scoped patient/work associations retain the selected source version. Related bills match the exact charge version and patient/operating scope, including the bill snapshot patient; later versions do not replace historical evidence. Strict version parsing rejects malformed routes. The workspace not-found boundary now has one main landmark.

Local browser recorded Sanjay’s partial Part A work with an explicitly unknown original performer; the recording doctor was not assumed to be that performer. An administrator prepared a charge with unknown price/quantity, then recorded a later 2,000 INR Part A line amount without inferring quantity/unit price or billing remaining work. Original Version 1 retained its original description and unknown price with known INR currency; the current version showed the revised description and amount once. Exact source and empty historical bill associations, legacy redirects, 390 px width and console passed. [Charge context](expansion-charge-source-version-context.jpg), visually inspected. Malformed `01` showed Page Not Found with one main landmark.

Validation: 578 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,453 modules and catalogue 30 pins passed. Production build/package types and documentation/recovery checks are recorded with the checkpoint. A bounded dev memory measurement before restart reported 465.6 MB physical footprint and 2.1 GB peak; this is not proof of an indefinite leak cure. No database/API integration, invoice issue, posting, hosting or QA/work-round work. Continue directly into bill draft context.


## Bill Draft Current And Frozen Version Context — Expansion 106, 4 December 2026

Bill drafts now use canonical Overview/Bill Items/Current Source Review/Version History with separate exact-version Overview/Bill Items. Revision inherits current context; strict version parsing and legacy redirects preserve route compatibility. Shared fields/history replace local tabs and repeated headers. Exact selected charge/work versions remain captured; current-source holds stay separate from frozen facts. Freeze visibility follows the existing prepare capability and repository guards remain authoritative within the fake local implementation. Missing recording accounts use a human fallback, not internal actor keys.

Browser prepared Sanjay’s 2,000 INR draft from Charge Version 2/Work Version 1, checked scope and sources, then froze Version 1 for review. A later explicit title-only revision produced Version 2 Draft, while Version 1 retained its original title, frozen actor/time, amount and source links. Charge Version 2 listed both exact bill versions without substituting their titles. Historical and current legacy redirects, malformed `01`, one main landmark, 390 px layout and console passed. [Original frozen draft](expansion-bill-frozen-version-context.jpg), visually inspected. No invoice issue, liability, collection or posting was created.

Validation: 579 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,459 modules, catalogue 30 pins, production build and package types passed. New context tests cover exact historical names, invalid versions, scope, unavailable patient links and unchanged earlier snapshots; existing freeze/idempotency/source-change tests stay passing. Documentation/recovery checks accompany the checkpoint. Database/API integration, hosting and QA/work-round redesign remain deferred. Continue directly into estimate/charge/bill queues.


## Billing Preparation Queue Scope And Controls — Expansion 107, 4 December 2026

Estimate, charge and bill queues now consume shared scoped patient selection, retain known currency beside unknown amounts, and sort amounts exactly within currency. Human record/source labels replace routine public-ID columns and selection labels. Charge work labels resolve only the exact patient, scope and selected work version. Shared summary cards distinguish accounts/pricing/review facts; currency and review grouping, searchable column selection, sort, density and pagination remain available. New-record actions respect existing display capability metadata. Bill review text maps exact source references to captured descriptions without modifying stored review facts.

Browser showed one Jaipur estimate, charge and bill with Sanjay’s name and expected source context. The estimate had stated item amounts but no supplied total; it correctly did not invent a total. Bill currency grouping produced INR (1); switching to North removed the Jaipur bill and returning restored it. The charge showed the original Recorded Service A Version 1, not the later charge label or raw work ID. 390 px page width and console passed. [Estimate queue](expansion-billing-estimate-queue.jpg), visually inspected.

Validation: 580 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,459 modules and catalogue 30 pins passed; production build/package types and docs/recovery checks accompany the checkpoint. New review-label test preserves exact original facts; shared scope/decimal comparator tests remain passing. No database/API, actual authorisation, hosting, posting or QA/work-round redesign. Continue into people/workforce contextual pages.


## Staff Contextual Navigation — Expansion 108, 4 December 2026

Staff now has canonical Overview/Work Engagements/Assignments/Attendance Sources/Clinics And Hospitals under the shared record shell. One scoped professional-directory lookup owns the name and site visibility; the shell observes only its directory store. Compatibility detail redirects. Person information includes name and directory state within the fields rather than an isolated badge; related operational records have their own pages. Staff queue uses shared cards, human selection labels and no routine reference column. Actions use existing metadata visibility.

Browser opened Dr Nandini from the three-person Jaipur queue. Her directory-described visiting relationship did not fabricate an engagement: Work Engagements, Assignments and Attendance Sources correctly remained empty. Related clinics showed North and Jaipur as directory associations, not attendance or employment proof. All five sections, canonical heading, compatibility redirect, 390 px layout and console passed. [Staff context](expansion-staff-context-navigation.jpg), visually inspected.

Validation: 581 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,464 modules and catalogue 30 pins passed. Production build/package types and documentation/recovery checks accompany the checkpoint. New context tests cover nonpatient staff records, scoped/current directory names, source subscriptions, unavailable clinics and unchanged empty engagement history. Actual access/authentication, database/API, hosting and QA/work rounds remain deferred. Continue directly into work engagement pages.


## Engagement Exact Versions And Site Scope — Expansion 109, 4 December 2026

Work engagements now have canonical Overview/Site Responsibilities/Version History and an exact-version Overview. Revision and payroll work retain context; saved person/relationship snapshots supply the title without borrowing current directory details. Shared fields/version history replace the former all-version page. Exact historical selection requires both the record’s current site scope and the selected version’s own site scope. The common owner supplies this selection to page and shell. Original detail redirects. Assignment source links now open exact engagement versions; payroll’s explicitly current-history link opens current Version History.

Browser recorded Dr Nandini’s visiting arrangement for Jaipur with unknown effective dates and no inferred shift/attendance/authority. A later version added North to the same engagement; original Version 1 remained Jaipur-only. Jaipur showed both versions. North could see Version 2 and its history row, but direct Version 1 was unavailable; returning to Jaipur retained the original. Related responsibilities remained empty rather than inferred. Canonical/legacy navigation, 390 px page width and console passed. [Jaipur original engagement](expansion-engagement-historical-site-context.jpg), visually inspected.

Validation: 582 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,468 modules and catalogue 30 pins passed; production build/package types and documentation/recovery accompany the checkpoint. Tests cover exact old names, later site additions, foreign scope, unavailable versions and unchanged original history. Database/API integration, real permissions, hosting and QA/work rounds remain deferred. Continue directly into site responsibility pages and their contextual capture.


## Site Responsibility Context And Capture — Expansion 110, 4 December 2026

Responsibilities now have canonical Overview/Engagement Source/Version History and exact-version Overview/Engagement Source. Staff- and engagement-scoped capture routes inherit metadata and restrict eligible source choices. An engagement entry carries its latest visible version as a fixed initial basis; a person entry offers only that person’s eligible versions. Cancel returns to the originating context. Exact source links, historical field snapshots and shared version history replace the all-version detail page. Missing current engagement evidence does not rewrite the responsibility’s captured person/designation; source availability and newer-version context are explicit. Original detail redirects. Existing attendance-source links now target the exact responsibility version instead of removed historical anchors.

Browser started from Dr Nandini’s engagement and carried Version 2/Jaipur into responsibility capture. It recorded Consultation Room A with unknown dates, then changed the room to B in a new version while retaining engagement Version 2. Original Version 1 still showed A. Staff Assignments listed the same responsibility; person-scoped capture offered only Dr Nandini’s Version 1/2 choices. An initial double separator/version spacing issue was corrected and reverified after restarting the owned dev server. Legacy redirect, exact source page, 390 px width and console passed. [Original room context](expansion-responsibility-historical-location.jpg), visually inspected. No shift attendance, receipt of work or clinical privilege was inferred.

Validation: 583 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,475 modules and catalogue 30 pins passed. Production build/package types and docs/recovery checks accompany the checkpoint. New tests retain historical responsibility names, isolate clinic scope, reject malformed exact context and preserve own snapshots when the linked engagement disappears. Database/API integration, real grants, hosting and QA/work rounds remain deferred. Continue directly into attendance source pages.


## Attendance Source Context And Corrections — Expansion 111, 4 December 2026

Attendance sources now use canonical Overview/Responsibility Source/Source Evidence/Version History and separate exact-version sections. Staff contextual capture fixes the selected person and keeps eligible responsibility choices scoped. Saved person/source meaning supplies metadata; prior evidence can remain readable when a current directory/assignment is absent. Exact responsibility references open the selected version and distinguish newer or unavailable sources. Corrections preserve original accounts; source event timing remains separate from the actual recorder/time. Detail redirects and strict version parsing retain compatibility without fallback to current.

Browser started at Dr Nandini’s Attendance Sources, recorded a return-after-leave declaration linked to responsibility Version 1, and kept activity date unknown. The source explicitly did not establish actual presence or accepted handover. Responsibility Source showed the exact Version 1 with a newer-version notice. Corrected supporting text created Version 2; exact Version 1 Source Evidence retained the original wording. Source person was Dr Nandini, recorder Anjali. North could not open Jaipur’s record. Staff/record navigation, legacy redirect, 390 px layout and console passed. [Original declaration evidence](expansion-attendance-original-source-evidence.jpg), visually inspected.

Validation: 584 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,483 modules and catalogue 30 pins passed. Production build/package types and documentation/recovery checks accompany the checkpoint. Tests cover exact source meaning, later corrections, missing current parents, unchanged original history, foreign clinic and malformed context. No clinical-work/attendance proof, payroll approval, database/API, hosting or QA/work-round change. Continue directly into payroll input/evidence pages.


## Payroll Input And Source Account Context — Expansion 112, 4 December 2026

Restricted payroll interface work now has canonical Inputs/Engagement Source/Source Accounts/Input History, a separate source-account capture page, and exact-input sections. Saved input titles and engagement snapshots supply context without rewriting earlier input versions. Current source history shows each account against its original input; exact-input pages filter accounts and review gaps to that input. Shared version history replaces local tabs; source capture returns to accounts after a successful local save. Exact engagement navigation and original detail redirects remain available. Existing local payroll duties/site-snapshot checks remain in force; navigation does not grant real authority.

Browser started from Dr Nandini’s engagement and saved proposed December visiting-fee inputs without computing approved attendance or pay. A source account reported a 1,000 INR employer debit without a result/instruction or worker credit. Review retained both missing-instruction and debit-not-credit gaps. A title-only Input 2 retained the original Input 1; exact Input 2 had no inherited source account, while Input 1 still showed the debit and original title. Engagement basis, legacy redirect, 390 px width and console passed. [Debit evidence and review gaps](expansion-payroll-debit-source-review.jpg), visually inspected. No money movement, worker credit, payroll approval or calculation occurred.

Validation: 585 tests / 113 files passed. Type contracts, lint, catalogue, boundaries, production build/package types and docs/recovery results accompany the checkpoint. Exact-context tests cover old titles, unavailable source parents, clinic restrictions, non-payroll users, malformed versions and unchanged history; existing result/instruction/credit/return tests remain passing. Database/API integration, real authorisation, hosting and QA/work rounds remain deferred. Continue directly into workforce queues.


## Workforce Queue Scope And Controls — Expansion 113, 4 December 2026

Engagement, site responsibility, attendance-source and restricted payroll queues now use shared summary cards and table controls with human selection labels and no routine public references. Captured engagement designation/version replaces internal source references in responsibility rows. Grouping includes meaningful party/source/review fields. Payroll distinguishes the latest input’s source account from review gaps on any input, so earlier unresolved evidence does not disappear when inputs are revised. Entry actions use existing metadata visibility; engagement-scoped payroll cancellation returns to its originating engagement.

Browser showed the multi-clinic engagement with unknown start date, the Jaipur responsibility’s captured Consulting Doctor Version 2, one return declaration with unknown activity date and one payroll work item with earlier evidence gaps. The latest payroll input still showed no account while the queue retained Source Review Required. Evidence Review grouping produced one group; switching to North removed the Jaipur payroll row. Shared columns, search, density and pagination remained present. 390 px page width and console passed. [Engagement queue](expansion-workforce-engagement-queue.jpg), visually inspected.

Validation: 585 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,491 modules and catalogue 30 pins passed. Production build/package types and documentation/recovery checks accompany the checkpoint. Existing scoped source/history/review tests remain passing; no redundant presentation-only unit tests were added. Database/API integration, hosting, real payroll/access and QA/work rounds remain deferred. Continue directly into facilities/support-service record pages.


## Facilities Work Request And Source History — Expansion 114, 4 December 2026

Facilities work now has canonical Overview/Original Request/Work History and separate activity capture, with one scoped source owner for metadata. Shared SourceAccountHistory supplies chronological accounts and recording attribution; original request facts remain separate from current reported work. Progress sits within Work Information rather than an isolated badge. The latest clarification shows its source/timing without becoming a new work-state transition. Queue cards, human labels, responsibility grouping and shared table controls replace reference-heavy presentation. Original detail redirects and display capability checks remain.

Browser created a Jaipur Room B light complaint, recorded a contractor closure account, then a continuing-flicker complaint and location-only clarification. Overview remained Continuing Problem Reported with Facilities Team responsibility; the clarification did not clear it. Original Request retained original concern/onset uncertainty. History preserved all three accounts; the queue showed one continuing problem. Legacy redirect, North isolation, 390 px page width and console passed. [Continuing problem and clarification](expansion-facilities-continuing-problem.jpg), visually inspected. No room/bed readiness, technical certification or actual work completion was inferred.

Validation: 586 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,495 modules and catalogue 30 pins passed. Production build/package types and docs/recovery accompany the checkpoint. Context tests cover nonpatient source ownership, scope and unchanged original concern; existing clarification/idempotency/hospital-nonmutation tests stay passing. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into equipment records.


## Equipment Unit And Service Evidence Context — Expansion 115, 4 December 2026

Equipment now has canonical Overview/Unit At Capture/Product Catalogue/Service History and separate activity capture. The physical unit’s own saved name supplies metadata; product association preserves captured name/revision beside the current scoped catalogue record and its unavailable/newer context. Shared source-account history retains service, custody, verification and availability accounts without equating them. The availability badge sits inside Unit Information. Queue cards count review/unknown contexts and routine public-reference columns are removed. Original detail redirects and existing record-unit/display capabilities remain.

Browser captured Portable Monitor A with unknown manufacturer serial/model and no catalogue link. A source reported availability, then a technician reported an intermittent fault. Overview became Later Activity Needs Review, retaining the earlier statement, original location/custody and uncertainty. Product Catalogue did not fabricate a link. Queue showed one unit requiring review; Unit At Capture retained the initial report. Source history, legacy redirect, 390 px width and console passed. [Later fault review](expansion-equipment-later-fault-review.jpg), visually inspected. No clinical readiness, maintenance certification, stock movement or room availability was inferred.

Validation: 587 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,500 modules and catalogue 30 pins passed. Production build/package types and docs/recovery accompany the checkpoint. New tests cover nonpatient unit context, clinic isolation, own-source subscriptions, unknown serial/catalogue and unchanged original fields; prior availability/work/stock/hospital separation tests stay passing. A legacy content breadcrumb observed on the capture form is queued for the immediately following shared header correction. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into that shared correction, then remaining support services.


## Shared Workspace Breadcrumb Placement — Expansion 116, 4 December 2026

PageHeadingProvider now configures breadcrumb placement independently from heading placement. Rikuj’s workspace selects shell-owned breadcrumbs, so legacy PageHeader breadcrumb props no longer render above content headings. Standalone shared components keep their original content-breadcrumb default. The application header renders compact central-metadata breadcrumbs for nonrecord nested pages; record pages retain their named record navigation. Unresolved record contexts keep their generic fallback rather than borrowing another record’s title. Shared action portals, record sidebars and ordinary list content headings remain in place.

Browser rechecked Record Equipment: Equipment → Record Equipment appeared in the top bar, content had no breadcrumb and exactly one h1. Equipment list retained its one content heading. Sanjay’s patient record retained Patient Directory → Sanjay Garg → Overview in the top bar with one h1 and no content breadcrumb. The equipment form fit 390 px without document overflow and console was clear. [Shared form header](expansion-shared-form-breadcrumb-header.jpg), visually inspected. No owner-by-owner breadcrumb copies or data changes were needed.

Validation: 587 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,500 modules and catalogue 30 pins passed. Production build/package types and docs/recovery accompany the checkpoint. Browser assertions checked actual heading/navigation placement; no redundant implementation-mirroring unit test was added. Database/API, hosting and QA/work rounds remain deferred. Continue directly into linen and remaining support services.


## Linen Movement And Corrected Receipt Context — Expansion 117, 4 December 2026

Linen movements now have canonical Overview/Original Dispatch/Receipt Portions/Movement History and separate activity capture. Scoped source metadata uses the saved item description. Current receipt portions show only the latest observations per portion, while shared source history retains replaced quantity accounts and their original evidence. Correction choices and history use human source labels plus recorded-entry numbers, distinguishing accounts captured in the same minute without exposing technical event IDs. Dispatch correction/source comparison labels also resolve human context. Original detail redirects. Queue cards distinguish quantity differences from an unestablished comparable receipt total; units remain source-defined.

Browser reported 10 individual sheets dispatched, then 8 received in RECEIPT-A. An explicit correction selected that exact receipt and changed its count to 9; the current comparison became 10−9=1 Piece, not 10−(8+9). Receipt Portions showed only the 9-piece account; Movement History retained the 8-piece earlier basis and named its replacement. Original dispatch remained unchanged. Legacy redirect, 390 px page width and console passed. Final correction labels/history were rechecked after a dev-server restart. [Corrected receipt comparison](expansion-linen-corrected-receipt-comparison.jpg), visually inspected. No cleanliness certification, stock posting, bag-to-piece or mass conversion occurred.

Validation: 588 tests / 113 files, type contracts, lint, boundaries 7 workspaces / 1,505 modules and catalogue 30 pins passed. Production build/package types and docs/recovery accompany the checkpoint. New tests cover scoped nonpatient context and unchanged original quantities; existing partial-receipt/correction/scope/unit tests remain passing. Bounded macOS vmmap before restart reported 562.7 MB physical footprint / 1.0 GB peak, not RSS or a long-term leak guarantee. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into waste custody/evidence pages.


## Waste Handover, Quantity And Custody Evidence — Expansion 118, 4 December 2026

Waste handovers now have canonical Overview/Original Handover/Quantity Comparisons/Custody History and separate source activity capture. Container count and mass retain independent comparison bases. Overview separates latest source activity from consignment-associated treatment/onward evidence. Original facts remain intact; corrections/history use human observation references rather than internal event IDs. Shared source-entry labels now have one consumed care-contract owner used by linen and waste, distinguishing same-minute accounts by recording order rather than inventing source-event chronology. Queue cards and selection labels follow the shared pattern. Detail redirects.

Browser recorded a source handover of 2 containers and 5 kg, then a whole-consignment destination receipt reporting 2 containers but no mass. Container comparison agreed at zero difference; mass comparison remained unestablished. A general treatment account with uncertain consignment association remained Consignment Association Uncertain, with no onward disposal evidence. Original measurements, custody accounts, legacy redirect, North isolation, 390 px layout and console passed. [Separate count/mass comparison](expansion-waste-count-mass-separation.jpg), visually inspected. No waste classification, treatment/disposal certification or actual movement was performed.

Validation initially found an obsolete reference-column test requiring more than 40 such columns to remain. Its count assumption was replaced with explicit positive/negative AST fixtures while continuing to check every configured reference column is optional; fully removing a reference column is now allowed. The source-entry label test distinguishes identical-time accounts, avoids internal-ID exposure and preserves inputs. Scope tests retain original handover measurements. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into dietary services.


## Dietary Request, Instructions And Service Evidence — Expansion 119, 4 December 2026

Dietary requests now have canonical Overview/Original Request/Instruction Accounts/Service History and separate account capture. Scoped metadata uses the saved request title; group requests remain distinct from requests linked to an actual scoped patient. Original instruction, changed instructions, exact acknowledgements, dispatch, ward receipt and intake retain their own evidence. Shared source-account history resolves related accounts against the scoped full history even when displaying an instruction-only subset. Human recorded-entry labels distinguish same-minute accounts without exposing internal IDs.

Browser recorded Ward Lunch Delivery for an explicitly described ward group, requesting 2 Trays. A receiving-place change remained unacknowledged until an account selected that exact change. A dispatch still referenced the original instruction; history explicitly showed its selected basis and other instructions known at capture, without declaring the original instruction invalid or inventing an automatic hold. The later acknowledgement did not rewrite the dispatch or establish receipt/intake. Original request, North isolation, 390 px layout and clear console were verified. [Exact instruction acknowledgement](expansion-dietary-exact-change-acknowledgement.jpg), visually inspected. No clinical diet advice, patient assignment or actual kitchen action occurred.

Validation: 592 tests / 114 files, type contracts, lint, boundaries 7 workspaces / 1,515 modules, catalogue 30 pins, production build and package types passed. Documentation validation/recovery accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into sterile supply.


## Sterile Set Contents And Exact Version Context — Expansion 120, 4 December 2026

Set definitions now have canonical Overview/Physical Packs/Contents History and exact Contents Version pages. Scoped saved metadata preserves each version's name; the shared immutable version list links to actual historical contents. Physical pack links resolve the captured definition version instead of a page anchor. Version-specific related packs are filtered by their exact captured basis. Existing detail URLs redirect; edit remains a separate route. Queue cards and human row names replace routine technical-reference columns.

Browser captured Examination Set A, two Instrument A items, then physical PACK-A against Version 1. Revising the definition to Revised Examination Set A with three items left Version 1, its source wording and its related pack unchanged. The pack opened the original exact definition; history retained both versions. North could not open Jaipur's historical definition. Narrow 390 px width and console passed. [Original contents version](expansion-sterile-set-original-version.jpg), visually inspected. No pack assembly, processing, release, readiness or stock movement was inferred.

A new test verifies exact historical versus latest titles, noncanonical/missing version rejection, own-store subscription, clinic isolation and unchanged prior contents. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into physical pack processing and custody contexts.


## Physical Pack, Processing And Custody Context — Expansion 121, 4 December 2026

Physical packs now have canonical Overview/Captured Contents/Processing Evidence/Disposition Accounts/Custody And Use. The saved pack identity owns navigation, with an explicit captured set-version link and newer-definition notice. Processing, source dispositions and handoff reports occupy separate sections instead of one long record. Existing pack detail redirects. Shared source-entry labels disambiguate repeated handoff/earlier-account choices and disposition history without exposing internal event IDs. Pack queue cards and human row names replace routine references.

Browser reused PACK-A from the earlier two-item definition. Processing and disposition pages correctly had no evidence. A reported dispatch created one account, then a ward receipt selected that exact dispatch; custody retained both, without reporting clinical use, return, processing or release. Source timing and recorder remained separate. 390 px layout and console passed. [Pack custody accounts](expansion-pack-custody-receipt-history.jpg), visually inspected. Existing standalone handoff detail still has legacy generic navigation; the next source-detail pass addresses that observed limitation rather than marking every sterile-supply page finished.

A new test covers nonpatient pack metadata, own-source subscription, clinic isolation and unchanged captured pack. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into processing-cycle and remaining source-account contexts.


## Processing Cycle Versions And Pack Source-Account Navigation — Expansion 122, 4 December 2026

Processing cycles now have canonical Overview/Captured Packs/Evidence History and exact Evidence Version pages, with shared version tables, saved source names, queue cards and human row labels. Pack processing/disposition links resolve exact versions rather than history anchors. Standalone handoff and disposition details derive navigation from their actual scoped pack: the same sidebar remains, the corresponding section stays active and the top bar names the source account. The account and its parent pack must both be available; no unrelated patient's navigation is borrowed. Repeated handoff heading copy is removed.

Browser reopened the earlier receipt in PACK-A's Custody And Use context. CYCLE-A Version 1 reported completion and captured PACK-A's original two-item definition. A source release statement selected that exact cycle version. Revising cycle evidence to Source Reports Failed created Version 2; Version 1 and the statement's original completed basis remained unchanged. The disposition showed Newer Cycle Version Available/Newer Recorded Processing Evidence rather than silently replacing its basis. North could not open Jaipur's disposition. Narrow 390 px layout and console passed. [Earlier disposition basis with newer evidence](expansion-cycle-disposition-earlier-basis.jpg), visually inspected after correcting version-label spacing. No sterilisation, clinical release, actual custody transfer or suitability decision occurred.

Two new tests cover historical/current cycle names, noncanonical versions, clinic isolation, actual parent-pack context and missing-parent fallback; original pack snapshots remain unchanged. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into restricted incidents/grievances and remaining staff-web contexts.


## Restricted Incident And Grievance Record Context — Expansion 123, 4 December 2026

Incidents and grievances now have canonical Overview/Original Report/Case Accounts and separate Record Case Account routes. Their own restricted source titles own the sidebar/header, with no routine technical-reference columns. Queue metrics and history use only accounts visible to the current named party. Shared source-account history and recorded-entry choices preserve exact reply relationships without surfacing owner-only note content. Existing source-review meanings and restrictions remain; no QA/work-round model or new role policy was added. Original detail URLs redirect.

Browser Rohan reported Interrupted Document Handoff at North, naming Anjali as receiving function, without inventing a patient association. Anjali recorded an owner-only investigation and a shared information request. Rohan's history contained the request, not the internal note; his action menu offered only existing reporter actions and his earlier-account selector contained only visible accounts. His reply linked the exact request and retained unresolved review, without inferring effectiveness or closure. Anjali still saw the internal note afterward. Unrelated Dr Nandini could not open the record. A separate Consultation Desk Communication grievance had its own original/context/history and no inherited incident accounts. Narrow 390 px layout and console passed. [Reporter-visible history](expansion-restricted-case-reporter-history.jpg), visually inspected.

A new metadata test covers incident/grievance separation, named reporter/receiver versus unrelated-account visibility, clinic isolation and unchanged sources. Production typing caught an unused timezone prop on the shared history component; the call now uses its existing workspace-timezone owner. Final unit/static/build/docs/recovery results accompany the checkpoint. These are fake local UI restrictions, not implemented backend authorisation. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into support work overview and remaining configuration/reporting contexts.


## Connected Support-Service Overviews — Expansion 124, 4 December 2026

Support Service Work now uses shared cards and a searchable/groupable/paginated source-record table instead of button-only sections. Linen movements, waste handovers, dietary requests and physical packs retain separate type counts and exact record links. All sources use existing clinic/read selectors and page visibility; dietary rows also preserve the queue's actual-patient/source-only distinction. Recorded timestamps mean original local capture, not service occurrence. The overview has its own app-local composition owner rather than living inside linen. Sterile Supply separately counts set definitions, cycle evidence records and physical packs; no quantity/readiness/release total is inferred.

Browser North showed none of Jaipur's four records. Switching to Jaipur showed one record of each supported type; searching Ward Lunch isolated the existing request and opened the same contextual dietary record. Sterile Supply showed one set/one cycle/one pack. Shared column/group/sort/page controls remained available. Narrow 390 px width and console passed. [Connected service overview](expansion-support-connected-overview.jpg), visually inspected; the screenshot was captured after search with the content scrolled, not evidence of a missing page heading. Existing source selectors/tests remain unchanged; no implementation-mirroring unit test was added for reversible composition. Lint, boundaries, catalogue, type contracts, production build/package types and docs/recovery accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into rates/configuration context.


## Tariff Context And Exact Price Versions — Expansion 125, 4 December 2026

Tariffs now have canonical Overview/Rate Items/Version History, separate revision capture and exact Tariff Version pages. Scoped saved metadata distinguishes historical from latest names; shared field/version components replace an in-page version picker and editing state. Directory labels in the item table explicitly mean Current Catalogue Item rather than an invented historical-name snapshot. Effective dates, excluded end date, source reference, currency, unknown values and draft/supplied state retain their existing contracts. Queue cards use source-record/latest-draft counts; routine reference columns are removed. Existing detail redirects.

Browser North's supplied Clinic Service Tariff had General Consultation at ₹500. A revision created Revised Consultation Tariff Version 2, Draft, with ₹650. Exact Version 1 retained the original name, ₹500, original date/source and Supplied Version state. Jaipur could not open North's historical tariff. Separate edit navigation, 390 px layout and clear console passed. [Original price version](expansion-tariff-original-price-version.jpg), visually inspected. No rate publication, approved entitlement, applied patient charge, bill or financial posting was created.

A new test covers exact historical/latest names, noncanonical/missing version handling, clinic isolation, own-source subscriptions and unchanged original prices. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into service-session calendar detail and remaining configuration pages.


## Service Session, Linked Appointments And Change History — Expansion 126, 4 December 2026

Calendar sessions now have real Overview/Appointments/Session Changes routes and scoped source metadata. Shared app-local session presentation resolves current offering/directory context for the list and shell; it does not claim historical clinician/service-name capture. The directory has human row names/cards and opens each session. Linked appointments retain actual scoped patients and open their existing booking records, including cancelled booking context when present. The appointments section requires its existing appointment-view capability in addition to session configuration visibility. Local session dates/times retain the clinic timezone; actual recording timestamps remain separate.

Browser North's General Consultation session linked Asha Sharma and Reena Roy. Closing it kept both booking states Confirmed; reopening retained both. Asha's link opened the same original appointment, whose separate attendance projection was Checked In. Session history retained both transitions. Browser self-review caught the new history labels interpreting a stored prior-state flag as the resulting state; the display was corrected through one shared session-change label used by detail and change audit. The existing repository/storage meaning was preserved and documented in the type; audit links now open the exact session. Corrected history, 390 px width, clinic isolation and clear console passed. [Corrected session history](expansion-session-open-close-history.jpg), visually inspected. No appointment cancellation, actual doctor attendance or clinical service was inferred.

Two new tests verify scoped/current service metadata and subscriptions, immutable original session context, and correct prior-state transition labels while preserving appointments. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into connection metadata and delivery-source contexts.


## Connection Metadata And Captured Version Context — Expansion 127, 4 December 2026

Connections now have canonical Overview/Delivery Exceptions/Metadata History and exact Metadata Version pages. Saved source names own scoped navigation; revision capture inherits the same context. Original details redirect. Shared field/version components and queue cards preserve source origin, account alias, transaction scope, readiness uncertainty and source evidence independently. Exceptions filter by exact metadata version on historical pages, and their captured-basis link now resolves that version rather than latest metadata.

Browser captured Reference Lab Exchange with a reserved example origin and source account alias A, then recorded Uncertain Lab Report Handoff against Metadata Version 1. A later revision named Revised Lab Exchange changed its source alias context. Exact Version 1 retained the original name/alias/scope/evidence and its associated exception. Jaipur could not open North's historical metadata. Narrow 390 px width and console passed. [Original metadata version](expansion-connection-original-metadata.jpg), visually inspected. No credential, live provider probe, payload, activation, delivery or replay was used.

A new test covers historical/latest names, malformed/missing version and clinic rejection, own-store subscription and unchanged captured exception metadata. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into delivery-exception source-account context.


## Delivery Exception, Original Basis And Source Accounts — Expansion 128, 4 December 2026

Delivery exceptions now have canonical Overview/Original Exception/Metadata At Capture/Source Accounts and separate account capture. Their saved source title owns navigation. The original connection snapshot remains readable independently of current metadata, with exact-version linkage and distinct changed/unavailable notices. Shared source history and human recorded-entry selectors preserve precise account relationships. Queue cards use source exceptions/review flags; routine technical-reference columns are removed. Legacy details redirect.

Browser reused Uncertain Lab Report Handoff against original Reference Lab Exchange alias A, while current connection metadata was Version 2 alias B. A Retry Review Request left the source outcome Not Established and prior-outcome warning intact. A separate Source Outcome Confirmation, linked to that exact review, reported no effect for the original request; Overview then showed Source Reports No Effect and the existing outcome warning cleared. History retained both independent accounts, original exception and captured metadata. No retry, API request, transmission, recipient receipt or clinical/financial effect was performed. North/Jaipur isolation, 390 px layout and console passed. [Linked source confirmation](expansion-delivery-source-confirmation.jpg), visually inspected.

A new test verifies source-owned metadata navigation remains available with its captured snapshot when the current connection record is unavailable, while clinic scope and source immutability remain. Existing retry/receipt/outcome/replay tests stay passing. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into stewardship and remaining configuration contexts.


## Stewardship Selection, Documents And Custodian Accounts — Expansion 129, 4 December 2026

Stewardship reviews now have canonical Overview/Original Selection/Selected Documents/Source Accounts and separate account capture, with source-owned sidebar/header metadata. Shared source history and recorded-entry labels preserve exact account links. Queue cards retain scoped custodian review counts; routine technical references are removed. Original detail redirects. Selected document names, purposes and fingerprints remain captured evidence rather than a live query replacing the original selection.

Browser captured Referral Copy Preservation Review for Asha's existing Referral Letter.txt copy, preserving its purpose/fingerprint. A source preservation statement produced the existing custodian follow-up flag. A separately recorded release selected that exact statement; the flag cleared while both accounts, original selection and document remained. No application hold, deletion, export, retention duration or restore was enacted. Selected-document hash fitted 390 px; clinic isolation and console passed. [Linked custodian release](expansion-stewardship-linked-release.jpg), visually inspected.

A new test covers source-owned metadata, custodian capability/clinic isolation, own-store subscription and unchanged original selection. Existing snapshot-change/hold/export/recovery tests remain passing. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into template/presentation definition contexts.


## Template And Presentation Definition Version Context — Expansion 130, 4 December 2026

Message templates and option definitions now have canonical Definition/Preview/Approval Account/Version History and exact Definition Version pages. Saved source names own navigation; revision capture stays in the same context. Shared version tables replace an all-versions content dump. Source approval capture remains version-specific, using the existing stale-version protections; historical pages are read-only. Queue cards distinguish definitions without a source approval account rather than claiming active publication. Original detail redirects and routine technical-reference columns are removed.

Browser created Arrival Desk Message with allowed administrative placeholders. Preview rendered example values locally, with no send action. A supplied approval account attached to Version 1. Revising to Revised Arrival Desk Message created Version 2 with no inherited approval; exact Version 1 retained original wording/name and its separate source approval evidence. North/Jaipur isolation, 390 px layout and console passed. [Original definition approval](expansion-template-original-approval-version.jpg), visually inspected. Source approval does not activate a workflow, publish an option set or deliver a message.

A new test verifies historical/latest names, malformed/missing version rejection, own-store subscription, clinic isolation and unchanged version-specific approval. Lint caught an obsolete breadcrumb import left after adopting shell context; it was removed before final verification. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into saved report views and remaining report/context controls.


## Personal Saved Report Selection And Version History — Expansion 131, 4 December 2026

Saved report views now have Current Selection/Version History and exact selection-version pages. Own-user/clinic scoped metadata supplies record navigation; history is a real page rather than a side sheet. List names still reopen the normal report directly, while History links open the named view context. Shared version lists now optionally omit their Reason column; existing consumers retain it by default, and saved views omit a cause the source does not record. Queue cards distinguish active/archived personal views and routine technical-reference columns are removed. Rename remains in the existing small shared form; archive/restore still creates revisions.

Browser saved North Daily Flow from the ordinary patient-flow report, renamed it North Consultation Flow, archived it and restored the same view. Four exact revisions retained original name, filters and archive states. Version 1's Open Report With Selection returned to the current patient-flow report with its original range/cohort query; no historical report-result snapshot was claimed or created. The refined history omitted the unsupported Reason column. North/Jaipur isolation, 390 px width and console passed. [Personal selection history](expansion-saved-report-selection-history.jpg), visually inspected.

A new test covers exact historical/current names, malformed versions, own-user and clinic isolation, source subscription and unchanged original filters. Existing result-source immutability and rename/archive/restore tests remain passing. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into account/access visibility and remaining staff-web consistency checks.


## Read-Only Account Context And Page Visibility — Expansion 132, 4 December 2026

Users And Access now opens named account Overview/Clinics/Page Visibility pages instead of embedding an account picker beneath the directory. Central route metadata and existing display capabilities still own page visibility; no grant editor or impersonation is added. Clinic associations are filtered to the selected organisation. The searchable/groupable/paginated page table uses titles/section/area/context rather than raw route patterns or capability strings. Parent metadata supplies inherited areas; blank legacy redirect aliases are excluded while intentional Coming Soon destinations stay visible. Account/clinic icons are registered centrally with existing Lucide components. Fake account profile slugs remain URL context only.

Browser Anjali opened Rohan's account, North association and appointment-page visibility. Her own sidebar account remained Anjali and no Open Page action was offered as Rohan. Jaipur could not open the North-only Rohan record. Anjali's own Savera association view showed North/Jaipur without her other-customer association. Final inherited-area/legacy-alias cleanup was rechecked; 390 px layout and console passed. [Scoped page visibility](expansion-account-page-visibility.jpg), visually inspected. This is existing local UI visibility, not real RBAC/ABAC enforcement, credentialing or an action/access grant.

A new test covers selected-clinic account metadata, viewer access, registered context icons and clinic isolation. Lint reserved-name and registry union-typing issues caught during the inherited-area refinement were corrected using a task-specific name and the shared PageDefinition type. Final unit/static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into organisation/service offering context and remaining staff-web consistency checks.


## Service Offering Context And Committed Effective Date — Expansion 133, 4 December 2026

Facility setup now has shared summary/table controls and named service offering Overview/Sessions pages, with separate creation. Scoped service/doctor directory labels and effective dates identify offerings; doctor-account selection is not credential verification or clinical privilege. Session details link back to their actual offering. Activation remains the existing local flag; no unsupported change history is invented.

Browser deactivated and reactivated the original North offering. Its open session and two confirmed bookings remained intact. Creation rejected a missing service. The first valid capture exposed an onChange-only native-date mismatch: the control displayed December 4 but the saved record retained December 2. That fictional record was preserved. The form now commits onInput and reads the submitted form date. After changing service and doctor selections, both the native value and committed state retained December 4; the next saved offering showed December 4 and no invented sessions. Jaipur could not open it; 390 px width and console passed. [Committed service offering date](expansion-service-offering-committed-date.jpg), visually inspected.

Existing patient, appointment, session and tariff controls already use onInput; this correction follows that established convention. Unit tests passed 607 tests across 114 files with four workers; test type contracts, lint, 7-workspace/1577-module boundary check, 30 catalogue pins, production build and package typecheck passed. Documentation/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue into form consistency and remaining staff-web pages.


## Readable Recorded Changes And Exact Source Links — Expansion 134, 4 December 2026

The former Access And Change Audit destination is now accurately named Recorded Changes in central metadata. Its existing four local sources are directory revisions, tariff versions, service-session changes and appointment changes; this is not complete platform access/export logging. A pure projection keeps own-clinic source filtering, requires the appointment's actual scoped patient and preserves source input. Names replace technical references in search/table/selection labels. Tariff entries link to their exact saved version and use that version's name; session/directory/appointment context uses current scoped names rather than inventing historical snapshots. Unknown recording actors do not expose raw account IDs. Scoped cards distinguish recorded events, rate versions and appointment changes.

Browser searched the two North rate entries, opened original Clinic Service Tariff Version 1 and verified its ₹500 consultation rate beside the later ₹650 draft. Jaipur showed its own three session events and no North tariff match. Narrow 390 px layout and console passed. [Exact source-version change links](expansion-recorded-changes-exact-versions.jpg), visually inspected. Two projection tests verify exact version links/names, clinic/patient isolation, distinct close/reopen actions and unchanged source records.

The native-field audit also saved a separate Dental Consultation session for December 5, 10:30–12:30 with capacity four after changing the offering selection; entered dates/times were preserved and no appointments were created. Its new recorded-change entry opened the same session. Existing patient/session/tariff/appointment form capture already uses onInput. The offering picker did expose ambiguous identical labels across effective periods; it now reuses the established offering presentation with effective dates. Browser recheck distinguished December 1, 2 and 4 General Consultation offerings. No duplicate date component or new date library was introduced. Final static/build/docs/recovery results accompany the checkpoint. Continue into remaining staff-web page consistency; database/API integration, hosting and QA/work rounds remain deferred.


## Report Date Capture And Readable Source Tables — Expansion 135, 4 December 2026

Patient-flow range inputs now follow the existing onInput convention and submit actual native form values. Browser first reproduced December 5 entries reverting to December 2 when Run Report was pressed; after correction the generated range stayed December 5 with its correct empty activity cohort. A reversed range returned End Date Must Not Precede Start Date and retained the prior snapshot under its original date label with the changed-selection notice. Returning to December 2 produced the two appointment rows; Asha's link opened the same checked-in appointment and actual session. No appointments or clinical facts were generated by running the report.

Routine technical-reference columns were removed from patient-flow, financial, resource and work report definitions, preferences and selection labels; source IDs remain internal link/row identity. Patient names, work titles, product/location and financial source context identify rows. Unknown work owners no longer expose raw account IDs. Existing metric definitions, independent source cohorts, unsummed financial evidence, snapshot freshness and original-record drill-through remain. Browser verified North's empty financial report versus Jaipur's five source rows and one resource holding; Jaipur work report's empty state and 390 px layout/console passed. [Committed report date selection](expansion-report-committed-date-selection.jpg), visually inspected.

This UI-only refinement uses the prior 609-test result from Expansion 134; no business projection changed and no new implementation-mirroring unit test was added. Final type-contract/lint/boundary/catalogue/build/typecheck/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue into remaining directory record contexts.


## Shared Directory Overview, History And Edit Routes — Expansion 136, 4 December 2026

All existing directory kinds now use canonical `/directories/[kind]/[entry]`, separate `/history` and `/edit`, with `/detail` preserved as a redirect. Central metadata owns route titles and sections; the shared record resolver selects the actual kind's directory title/Back link and subscribes only to directory changes. It requires matching kind, record and organisation/clinic. Shared fields/validation/stale-write/unsaved-navigation protections remain. Overview places status in its information section rather than an isolated badge; inline tabs/editing, redundant directory action and routine reference column are removed. Existing field distinctions and recorded business references remain. No new grant editor or directory permissions are introduced.

Browser opened North's Lake Road Pharmacy, rejected a blank-name edit, then saved Lake Road Pharmacy Services with Prescription Supply scope on its separate Edit page. History preserved old/new name and scope; the breadcrumb/sidebar used the current saved name and Back returned to Partner Businesses. The old `/detail` URL redirected to the same canonical overview. A partner ID addressed as a test record was unavailable. 390 px layout and console passed. [Contextual directory history](expansion-directory-context-history.jpg), visually inspected.

A new test covers all eight configured directory kinds' own index/name/sections, wrong-kind rejection, North-only facility isolation and own-store subscription. Unit tests passed 610 tests across 115 files; final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue with exact directory revision review and remaining staff-web consistency.


## Exact Retained Directory Revision Pages — Expansion 137, 4 December 2026

Directory history now links each before/after revision to a read-only exact Entry Version page. A directory-owned projection resolves retained before snapshots or the current input; it rejects invalid/missing versions and uses that revision's own recording basis. In particular, the time a later change captures an old snapshot is not presented as the old revision's creation time. Central metadata and own-store record context use the historical name/version, actual directory Back link and Current Entry action. No edit/restore/approval action is offered on historical content. Shared field rendering and existing change history retain field-purpose distinctions.

Browser opened the pharmacy's Version 1 from its history: original Lake Road Pharmacy name, absent Prescription Supply scope and Not Captured original recording time remained. Current Entry opened the revised record; Version 2 showed Lake Road Pharmacy Services, its Prescription Supply scope and actual Anjali recording time. No original timestamp was invented for the seeded entry. Read-only 390 px layout and console passed. [Original directory version](expansion-directory-original-version.jpg), visually inspected.

A new test covers three successive revisions, original versus revised names, correctly attributed recording times, malformed/missing versions and exact historical shell names. Unit tests passed 611 tests across 115 files; final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue remaining staff-web form/page consistency.


## Searchable Personal Work Queue And Shared Task Context — Expansion 138, 4 December 2026

My Work now uses the shared searchable/sortable/groupable/column-controlled/paginated table for existing care tasks, with separate Work and Requests tabs and scoped summary cards. Task rows consistently identify the actual patient and next work. Waiting attendances appear individually instead of one aggregate link. Existing duty/doctor/follow-up/request visibility remains; patient-linked task branches require an actual patient in the clinic, and departed attendances are excluded from pending routing/waiting. My Day retains compact cards from the same hook. Work and Requests use separate personal table-preference keys; request tables omit routine technical IDs and unknown recipient account identifiers. No assignment, work-round or QA model was added.

Browser Anjali opened Asha's existing unrouted attendance through My Work and used the existing Route To Doctor action. Returning showed Waiting To Start Consultation for the same patient. Area grouping persisted through the separate empty Requests tab without changing that tab's layout. Dr Nandini's own fake login showed Asha waiting plus Qasim's saved draft; Open Note reached the existing Qasim addendum without editing or signing it. Restoring Anjali showed the same waiting task under Today's Tasks on My Day. Narrow 390 px layout and console passed. [Grouped personal work queue](expansion-personal-work-grouped-queue.jpg), visually inspected.

Production typechecking caught a table-preference key being reused as a page-registry key; the view key and actual page key are now kept separate. Existing unit suite passed 611 tests across 115 files; no hook-rendering or implementation-mirroring test was introduced for this local composition. Final static/build/docs/recovery results accompany the checkpoint. Real permissions, database/API integration, hosting and QA/work rounds remain deferred. Continue directly into the arrivals queue and its record context.


## Arrival Queue And Same-Record Detail Context — Expansion 139, 4 December 2026

Arrivals now uses shared cards/table/search/grouping/columns/page controls and a routing-state filter. Derived routing labels distinguish Routing Needed/Routed/Departed from the recorded source timestamps; no new persisted lifecycle is invented. The queue and new `/arrivals/[attendance]` detail require the actual patient in the organisation/clinic. Detail separates check-in recording, reported arrival, routing and departure, with attributable recording accounts and existing linked appointment/consultation records. Routing does not create an appointment or consultation. My Work's unrouted task now opens the same arrival directly. The central Lucide map also registers History for existing directory navigation.

Browser opened Asha's booked arrival and its same appointment link, keeping her December 2 appointment separate from later check-in/routing recording times. It then used the existing walk-in form for Kabir, opened the same new arrival through My Work, and routed it on its own detail page. Reported arrival/departure stayed Not Recorded; no appointment or consultation was invented. Routing Needed filtered to an empty result afterward. Qasim's existing arrival linked to his actual consultation. Jaipur could not open North's Kabir record; 390 px detail layout and console passed. [Connected arrival record](expansion-arrival-connected-record.jpg), visually inspected.

A new test verifies actual scoped patient linkage, distinct reported/recorded times, derived departed precedence, clinic isolation and source subscriptions. Unit tests passed 612 tests across 115 files; final static/build/docs/recovery results accompany the checkpoint. No new routing permission or live action was introduced. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into the consultation worklist.


## Consultation Worklist And Shared Waiting Projection — Expansion 140, 4 December 2026

Consultations now uses scoped cards/shared table controls, Note Context filtering and actual patient/service/doctor/check-in context. A feature-owned clinical queue projection requires the actual patient and matches consultations by attendance, patient and clinic; it retains the existing administrator/assigned-doctor display rule. The same projection supplies waiting tasks to My Work/My Day, avoiding independent waiting-count logic. Latest saved note/attestation determines Draft/Signed; a started consultation without a saved note remains Started. A recorded departure without a consultation is labelled separately rather than silently called waiting. These are source-derived display contexts, not a new persisted status/clinical policy.

Browser administrator saw three routed arrivals, Qasim's latest draft and Asha/Kabir waiting. It caught the inherited Open Consultation link targeting a doctor-only draft and returning to My Day. The action now uses consultation detail for a non-assigned/non-drafting account, preserving existing access rather than broadening it. Administrator recheck opened Qasim's overview. Dr Nandini then started Kabir's same routed arrival through the existing command: the note editor was empty, the worklist showed Started, and My Work showed Write The Consultation Note. No note was saved or signed. Qasim's draft and Asha's waiting state remained. Started filtering, Jaipur isolation, 390 px layout and console passed. [Started without a note](expansion-consultation-started-without-note.jpg), visually inspected. Anjali/North was restored.

Two projection tests cover scoped actual patients/assigned doctors, no borrowing a contact from another patient, source immutability and started/draft/signed/addendum/departure distinctions. Unit tests passed 614 tests across 116 files; final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue remaining staff-web destinations and consistency review.


## Patient Context In Notifications And Counterpart Replies — Expansion 141, 4 December 2026

The bell and notification table now show the actual current scoped patient name beside the request subject/update. Routine request/message identifiers were removed from table choices/selection labels, and unknown sending accounts use a readable fallback. The inbox hook now subscribes to patient changes as well as conversations/personal read state, so a correction or loss of patient scope refreshes visible context. Notification identity/read state remains separate from patient display names, source messages and request completion. No email/push delivery or new notification audience was added.

Browser Anjali created a local Confirm Referral Documents request for Kabir to Dr Nandini. The doctor's bell and inbox showed Kabir/New Request; opening the same request marked the update read. A local reply created a separate unread New Reply for Anjali while the source request remained Open. Mark Read removed it from Unread but retained it in All Updates; Mark Unread restored it. Jaipur did not show North's request. 390 px layout and console passed, and Anjali/North was restored. [Patient-linked counterpart reply](expansion-notification-patient-reply.jpg), visually inspected. No external message was sent.

A new test verifies current patient corrections update names without changing notification identity/read state/source messages, and removal of patient scope hides the update. Existing participant/observer/site and independent-message read tests remain passing: 615 tests across 116 files. Final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into report-review queue/context.


## Pending Report Queue And Exact Review Context — Expansion 142, 4 December 2026

Results Awaiting Review now shows scoped counts for pending report versions, distinct patients/items and later versions, with meaningful investigation grouping. A feature-owned all-version projection supplies both the queue's pending filter and the requesting doctor's existing My Work filter. It does not infer an amendment solely from a version number, erase earlier review, remove evidence when an item is cancelled or limit historical pages to pending work. Exact report pages now have patient/item/version-owned header/sidebar metadata, strict version parameters and their own Results Back link. The existing Actions menu retains Investigation Request and optional reference lookup; routine technical references remain outside ordinary content.

Browser North's queue was empty; Jaipur had Sanjay's independently pending Version 2 while Version 1 was already reviewed. Administrator viewed the exact version without a clinical review form. Dr Nandini opened the same version through My Work and recorded a local review account. Only that pending version cleared from queue/My Work; its exact page stayed available with the saved review. Actions returned to the original investigation and its history retained both versions/review times. Version 1 still had its original source reference and earlier review wording/time. The separate second investigation item remained pending; no completion or treatment was inferred. 390 px layout and console passed. [Earlier review retained](expansion-original-report-review-retained.jpg), visually inspected. Anjali/North was restored.

Two new tests verify all-version retention versus pending filtering, source immutability, patient/clinic/item/version guards and reviewed-version shell identity. The existing navigation test was updated for the deliberately selected exact-version context while still checking canonical request history/legacy routing. All 617 tests across 117 files passed. Final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue directly into follow-up queue/source labels and the existing handoff flow.


## Contextual Follow-Up Handoff And Readable Sources — Expansion 143, 4 December 2026

Follow-Up Work now has scoped summary cards and readable receiver/state grouping without routine references. Source choices use patient names, exact versions and source timing instead of internal IDs. Older captured labels remain unchanged in storage; presentation omits only an exact generated reference token, preserving meaningful captured wording. Detail now follows the shared Overview/History/separate Record Action structure, with canonical `/clinical/follow-up/[followup]` and preserved `/detail` redirect. State belongs in Work Context rather than an isolated badge. Record context and the outer guard subscribe to actual patient changes. Existing owner/creator actions, acceptance rules, stale-basis checks and unsaved-work protection remain; action saves return to the same record's history.

Browser doctor proposed Confirm Amended Report Receipt for Sanjay from exact Investigation A Version 2. Source choices used readable received/version context, and December 5 remained the stated review date after receiver selection. Anjali saw the same proposal in My Work, reviewed its context and accepted it. Separate progress and resolution accounts preserved all four events. Resolution without evidence was blocked; adding the fictional records-desk acknowledgement resolved only this work item and cleared it from My Work. The linked Version 2 review retained its original wording/9:06 am recording; no care or financial completion occurred. Receiver grouping showed Anjali Sharma rather than an account key. North could not open Jaipur's record; the old detail URL redirected; 390 px history layout and console passed. [Receiver handoff history](expansion-follow-up-receiver-history.jpg), visually inspected. Anjali/North was restored.

Two additional tests cover readable versus internal source identity without stored-label mutation, and shared context/sections/subscriptions with clinic/patient-loss guards. All 619 tests across 117 files passed; final static/build/docs/recovery results accompany the checkpoint. No real approval/access policy or QA/work-round redesign was introduced. Database/API integration and hosting remain deferred. Continue directly into patient registration history presentation.


## Patient Registration History In The Shared Sidebar — Expansion 144, 4 December 2026

Patient overview no longer adds a second content-level Overview/History tab row. Registration History now has its own central `/patients/[patient]/registration-history` route and inherits the patient record sidebar/header/scope, separate from Clinical History. Existing registration event summaries retain revision/actor/time; this increment does not add a field-diff viewer or invent registration history for seeded patients. History timestamps use the shared instant formatter, and unknown recording actors do not expose raw account keys. The patient overview's name/status indicator and existing Edit/Correction actions remain.

Browser opened Kabir's initially empty Registration History, edited Preferred Language from Hindi to Hindi And English in the existing form, and returned to its recorded Revision 2/Anjali/time event. Overview retained Kabir's repeated information name plus Registered tick, with no content tab list. Jaipur could not view this North-only patient's history. 390 px layout and console passed. [Registration history section](expansion-patient-registration-history.jpg), visually inspected.

The central navigation expectation now includes Registration History; all 619 tests across 117 files passed, preserving registration revision/stale-write tests. Final static/build/docs/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue remaining clinic request capture and connected staff-web pages.


## Clinic Investigation Request Capture Without A Stay — Expansion 145, 4 December 2026

Doctors can now record a local investigation request from the regular queue for a scoped patient, optionally linking that patient's own consultation. Shared UI projection contracts own capture fields; items support active test-catalogue revision/name snapshots or a manual description and separate request note. There is no arbitrary service-line cap or fabricated stay/appointment. Current catalogue selection is checked before capture; prior saved-command replay returns its original request instead of rewriting it after a catalogue change.

Existing hospital requests and all item/report history remain in the same browser store. Legacy rows lacking receipts are retained; optional consultation/patient context is separate from the stay reference. New item actions use exact request IDs; older stay callers retain their existing local lookup. Receipt/cancellation/review now target one exact request with actual patient/clinic checks. A small shared local receipt helper also serves the existing source-work store without changing its duty/read-scope checks or error messages. None of this is a production ordering API, clinical protocol, specimen record, test performance, lab acceptance or external submission.

Browser doctor selected Kabir's same 8:56 am consultation, one catalogue investigation and one manually described item. Empty capture rejected a missing patient. Attempting to change to Asha prompted the existing unsaved-work guard; declining retained Kabir/context/items. Saved request retained both notes and its real consultation link. Cancelling only the second item left the first pending. Anjali recorded North-Report-01 receipt on the first item without a hospital stay, and the doctor reviewed that exact version through My Work. Jaipur could not open North's request. Sanjay's old hospital report history still retained both original reviewed versions/times. Form/history 390 px layout and console passed. [Clinic request and receipt history](expansion-clinic-request-report-history.jpg), visually inspected. Anjali/North was restored.

Four new tests cover no fabricated stay, duplicate replay/payload mismatch, doctor/patient/own-consultation and stale-catalogue checks, independent request/item/report actions, original-review preservation and old browser rows without receipts. All 623 tests across 118 files passed; static checks passed 7 workspaces/1597 modules and 30 pins, with production build/package typecheck passing. Documentation/recovery results accompany the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue into patient/consultation entry points for the same capture form.


## Connected Patient And Consultation Investigation Entry — Expansion 146, 4 December 2026

The doctor can open the same request capture from a consultation's Actions menu or the patient's Clinical History → Investigations. Consultation entry selects the actual patient and own consultation; patient entry selects only the patient and retains Patient Record context. URL parameters are hints checked against actual scoped records, not authority. Unknown, mismatched, other-doctor and cross-clinic sources are unavailable; duplicate parameter arrays are rejected by the route. Opening/cancelling the form does not create a request.

The patient chart embeds the existing scoped request table and exact request links, preserving per-item cancellation/report review counts. Consultation history now opens read-only detail for the administrator and the assigned doctor's draft where available. Routine consultation references no longer occupy the chart table. No notes, stays, laboratory acceptance or performed tests are invented.

Browser: Kabir's 8:56 am consultation preselected both sources; cancel returned without another request. Kabir's chart showed the same existing request with one active item, one cancelled item and zero versions awaiting review. Patient-chart New Request selected Kabir but no consultation. A deliberately mismatched patient/consultation URL showed Request Context Is Unavailable. Narrow 390 px form had no document overflow; console errors were empty. [Patient investigation entry](expansion-patient-investigation-entry.jpg), visually inspected. Restored Anjali/North.

Two new pure tests cover preselection, URL construction, unchanged records and rejection of unknown/mismatched/cross-clinic/other-doctor contexts. All 625 tests across 119 files passed; lint/type contracts, 7-workspace/1598-module boundaries and 30 pins passed. Production build/package typecheck and documentation checks are recorded in the recovery receipt. Database/API integration and hosting remain deferred. Continue remaining clinical record pages without routine checkpoint stops.


## Connected Prescription Capture And Readable Clinical Tables — Expansion 147, 4 December 2026

Prescription capture now opens from the patient's Clinical History or the own consultation's Actions menu. Investigation and prescription forms use one app-local capture-context owner for central paths and actual patient/own-consultation scope checks. Patient-only entry does not select a consultation; mismatched source hints are unavailable. Changing a new prescription's patient uses the existing unsaved-work confirmation and clears its patient-specific consultation/items only after acceptance. Declining preserves the original draft. Save reads the committed native authoring-date control. This is source transcription with fictional items, not generated prescribing advice.

Prescription detail opens the actual same-patient/same-clinic consultation; missing context remains unavailable rather than resolving a different record. Prescription and recorded-work tables omit routine public-reference columns; patient, date/work description, state/version and existing table controls remain. Public references remain URL/copy-reference context. Draft, issued prescription, pharmacy supply, administration and billing remain separate.

Browser: doctor opened Kabir's same 8:56 am consultation → New Prescription, entered the 4 December authoring date and fictional manually described product/instruction, declined a change to Asha and saved. The draft retained Kabir, the committed date and exact consultation link. It appeared once in Kabir's chart with one item and Not Issued; opening its consultation returned to the same source with no note recorded. Chart New Prescription selected only Kabir. Mismatched hints were unavailable. Empty recorded-work chart and reference-free headings were checked. Form at 390 px had no document overflow; console errors empty. [Linked draft](expansion-prescription-linked-consultation.jpg), visually inspected; Anjali/North restored. No version was issued or supply/charge created.

625 tests across 119 files pass, including shared capture hint/URL coverage for both consumers; type contracts, lint, 7 workspaces/1598 modules and 30 consumed pins pass. Production build, package typecheck and docs/recovery are recorded with the checkpoint. Database/API integration, hosting and QA/work rounds remain deferred. Continue connected recorded-work capture.


## Patient And Consultation Clinical Work Entry — Expansion 148, 4 December 2026

Recorded clinical work now uses the same source-checked capture context as investigations/prescriptions. Patient Clinical History → Recorded Work can start with only that patient; the own consultation's Actions menu selects both. Invalid/mismatched hints are unavailable. Existing plan-item entry, historical versions and edit routes remain independent. No plan, attendance, procedure or performer is manufactured from the selected consultation.

New-record patient changes use the existing unsaved-work confirmation. Declining retains all fields; accepting clears patient-specific scope, performer, timing, documents and plan links. Source date controls are read from submitted FormData and retain their source-date purpose, separately from audit recording time. Detail opens the actual matching consultation; unavailable performer accounts get a readable label. Unknown completion/quantity/performer remain unknown.

Browser: from Kabir's 8:56 am consultation, doctor saved a manually transcribed fictional account as Reported / Unknown, performer Not Recorded, source date range 4 December. No completed clinical act was asserted. Saved source dates remained 4 December and recording time remained 9:53 am; exact consultation link returned to the same unchanged no-note source. The patient chart listed the same account. A new patient-chart form preselected Kabir without a consultation; declining Asha preserved entered text, while a later accepted Asha change cleared the previous patient details/context. Cancel did not create another account. Mismatched patient/consultation was unavailable; 390 px form no document overflow, console empty. [Connected work account](expansion-work-linked-consultation.jpg), visually inspected; Anjali/North restored.

Shared capture tests include the work route alongside both prior consumers. Full unit/static/build/type/docs results accompany the checkpoint; no domain rules or database files changed. Actual treatment, charges, clinical authority, database/API integration, hosting and QA/work rounds remain deferred. Continue the remaining staff-web presentation/workflow gaps.


## Consultation Plan Entry And Named Replacement — Expansion 149, 4 December 2026

Own consultation Actions can now start a source-checked treatment-plan draft using the shared capture owner. Existing patient-specific creation still fixes that actual patient and leaves consultation unlinked until chosen. Unknown/mismatched sources are unavailable; routine plan reference columns are removed. Plan detail opens its actual matching consultation. Unsaved patient changes require confirmation and clear the prior patient's title/items/context only after acceptance.

The revision form's previously empty Replaces label now names the earlier planned item from the retained history. It does not infer a replacement by anatomy/code, merge intents or mark a service performed. Existing explicit replacement/version semantics, original item links and work associations remain.

Browser doctor created Kabir's Consultation Follow-Up Plan from his same consultation with Future Service A. Revision form named Replaces Future Service A; version 2 saved Future Service B with its explicit revision reason. Version 1 still showed A and its original scope; both original and revised Record Work links selected their own exact plan-item version without creating work. The patient Plans page showed version 2 under its readable name. Patient-specific New Plan retained Kabir with no consultation selected. Mismatched hints were unavailable; 390 px form no document overflow, console empty. [Named replacement](expansion-plan-named-replacement.jpg), visually inspected; Anjali/North restored. A test initially waited on a repeated table cell rather than the selected version; the check was corrected to await Version 1 before following its original item, and both exact contexts were witnessed.

Shared capture URL tests now cover all four consumers. Full unit/static/build/type/docs results accompany the checkpoint. No performed work, funding, bill, actual clinical authority, database/API integration or hosting was created. Continue remaining staff-web queues.


## Scoped Scheduling Queue Summaries And Filters — Expansion 150, 4 December 2026

Appointments and appointment requests now have state summaries, searchable rectangular state controls and readable patient/date/service row labels. Routine ID columns are removed. Card counts describe the full actual-patient clinic queue; selecting a state narrows only the table. Existing sorting, grouping, personal columns/density/pagination and record links remain. No arrival/cancellation is inferred from a filter or the current date.

Appointment projection now requires the actual scoped patient and checks a check-in against both that appointment's patient and its organisation/clinic. A similar reference from another patient/site cannot mark the row checked in. Cancellation remains cancellation even if an attendance record exists. Request queue also requires its actual local patient. This is local display scope, not server authority.

Browser Anjali/North: two appointments remained, one confirmed and Asha checked in. Checked In filter retained only Asha and opened her original appointment with the same date/time/session. Requests retained Reena Arranged and Qasim Withdrawn; Withdrawn filter retained Qasim and opened his original request/contact/source details. No new bookings or request events were written. 390 px table page had no document overflow; console empty. [Request queue](expansion-appointment-request-queue.jpg), visually inspected. Existing account/scope retained.

Two meaningful projection tests cover orphan/cross-clinic patients, wrong-patient/site attendance, unchanged sources and cancellation precedence. Full unit/static/build/type/docs results accompany recovery. Database/API integration, hosting, notification sending and scheduling policies remain deferred. Continue document queues and patient context.


## Patient-Scoped Document Capture From The Queue — Expansion 151, 4 December 2026

The normal Documents queue now has Add Document → scoped patient selection, reusing the existing DocumentPanel/file validation/hash/IndexedDB capture/download path. Central page metadata applies existing registration/doctor capture capabilities; a read-only evidence viewer does not gain a write route. Patient selection uses the existing dirty-navigation confirmation and remounts the upload panel only after acceptance. No second file implementation, external storage, disclosure or clinical review is created.

The queue removes routine ID columns, links patient names to their actual document chart and adds actual-source purpose filtering plus full-queue document/patient/purpose counts. Purpose filter keys distinguish arbitrary source text from the All Purposes control. Summary counts do not pretend to mean verified/read/reviewed. Appointment/request state controls now use the established bounded-width wrapper instead of stretching across the page.

Browser Anjali/North selected Kabir, chose a fictional text file and Registration Support purpose, attempted Asha and declined: Kabir/file/purpose remained. One successful save showed the same file in the normal queue and Kabir's chart. Original-file download completed and its bytes exactly matched the supplied fictional text. Purpose filter selected that file while cards retained both existing clinic documents/patients/purposes. A later accepted patient change cleared unsaved purpose and showed Asha's own previously stored referral instead of Kabir's file. Form/chart at 390 px had no document overflow; console empty. [Document queue](expansion-document-patient-queue.jpg), visually inspected. Account/scope retained; no real data uploaded.

Navigation test covers literal new route versus document reference, existing doctor/registration capture visibility and read-only denial. Full unit/static/build/type/docs results accompany recovery. Actual authentication, server access, malware scanning, encrypted hosted storage/retention, sharing, database/API integration and hosting remain deferred. Continue record and coordination pages.


## Correction Sharing And Registration Evidence Queues — Expansion 152, 4 December 2026

Correction, record-sharing and registration-review tables now omit routine reference columns and show bounded evidence summaries/filters. Correction scope says Without Linked Result, matching its actual predicate instead of calling declined/accepted requests universally pending. Sharing counts/selectors refer to the latest recorded selection account; an old receipt does not complete a later selection. Registration review counts match the exact source basis and do not merge records or change particulars.

Correction/sharing local readable owners now require the actual patient in the active clinic, preserving existing requester/owner/reviewer constraints. Lists subscribe to patient changes; retained source snapshots still show captured context rather than being rewritten. Tests move the patient to a different valid clinic scope and verify old histories remain stored but unavailable. An initial test removed the only facility, producing an invalid fixture that the existing store decoder rejected; the fixture was corrected to a valid other-clinic patient rather than weakening validation.

Browser Anjali/North: existing correction stayed Owner Acceptance with no linked result, source document and original request intact. Existing Lakeside sharing request remained Selection Frozen; selection filter opened that same request, cards showed zero latest receipt accounts. No approval/release/receipt was created. Registration review retained four Needs Review items and zero note-recorded items; the latter filter showed a valid empty table without changing cards/history. Narrow 390 px review page no document overflow, console empty. [Sharing queue](expansion-record-sharing-queue.jpg), visually inspected; account/scope retained.

All 630 tests across 121 files pass, including two new retained-history/actual-patient-scope cases. Static/build/type/docs results accompany recovery. These are fixture UI duties, not real RBAC/ABAC or disclosure authority. Clinical correction, external sharing, record merge, database/API integration and hosting remain deferred. Continue coordination/referral pages.


## Referral And Transport Queue Evidence — Expansion 153, 4 December 2026

Referral and transport queues now use readable record context, state/evidence summaries and searchable recorded-progress/latest-activity filters, retaining shared table controls and exact record links. Routine ID columns are removed. Referral rows require the actual clinic patient. Transport local reads require an actual scoped patient only when linked; genuine source-only context remains available without a fabricated registration. Historical patient/source snapshots are retained.

Counts describe requests, rows with existing review flags and recorded responsibility/source-only accounts. They are not clinical triage, fulfilled transport or admission counts. Existing independent response/departure/arrival/responsibility semantics remain; latest recorded activity is not inferred journey completion.

Browser Anjali/North: Asha's referral filtered by Response Recorded and opened the same source recommendation/coordination context. Its response did not create departure, arrival or responsibility accounts. The existing Lakeside pickup remained source-only with Local Patient Not Linked; filtering Transport Team Acceptance opened the same request and original journey/uncertainty details, not an arrival or hospital stay. No new events/records were created. Detail at 390 px had no document overflow; console empty. [Source-only transport queue](expansion-transport-source-only-queue.jpg), visually inspected; account/scope retained.

All 631 tests across 121 files pass; new transport test moves the linked patient out of clinic scope while preserving source-only work and unchanged stored histories. Static/build/type/docs results accompany recovery. Real transport coordination, clinical acceptance, RLS/access, database/API integration and hosting remain deferred. Continue home-service queues and remaining presentation gaps.


## Home-Service Intake And Arrangement Queue Context — Expansion 154, 4 December 2026

Home-service intake and arrangement queues now omit routine public-ID columns, retain readable names/source context and show scoped source-account summaries. Decision/account filters use the shared table toolbar slot, searchable rectangular controls and existing column/group/density/pagination preferences. Counts describe the latest supplied decision or arrangement account, not scheduled attendance, delivered care, live contracts or payment.

Local request reads require the actual active-clinic patient when one is linked, retaining source-only enquiries. Arrangement reads similarly check their captured patient while keeping original versions/source snapshots. Both queues subscribe to patient changes. No external contact, acceptance decision or service allocation is performed by these filters.

Browser Anjali/North: accepted Asha home assessment enquiry opened its same original request, uncertainty and arrangement link. Arrangements showed one agreed account, no proposed/end accounts. Proposed filter showed a valid empty table while cards stayed scoped to the full queue; agreement filter restored the same version-2 arrangement. Detail and Version History retained the original version-1 name/access uncertainty beside later clarification; no schedule or completed service was inferred. Narrow 390 px history no document overflow, console empty. [Arrangement queue](expansion-home-arrangement-queue.jpg), visually inspected; account/scope retained.

Two new scope cases cover retained request/arrangement histories and source-only enquiries when the linked patient moves to another valid clinic. Full unit/static/build/type/docs results accompany recovery. Actual operational/clinical authority, service delivery, contracts, database/API integration and hosting remain deferred. Continue service allocation, handover and equipment pages.


## Home-Service Allocation Handover And Equipment Queues — Expansion 155, 4 December 2026

Coordinator schedule, assigned My Field Work, pending handover and equipment queues now omit routine reference columns and use shared toolbar filters/cards/table controls. Summary meanings remain planned-service/assignment acceptance, handover receiver accounts and recorded equipment custody/missing accounts. Unknown physical-unit identity is not manufactured from an equipment description or a receipt.

One service-owner patient-context helper now checks an actual linked patient when that source service remains available; child handover/equipment owners retain their separate participant/operations duties. A missing parent does not revoke separately authorised retained handover history. Initial tests caught exactly that regression when the first guard required a present service; the guard was narrowed to check known retained context without changing receiver access or deleting history. Actual allocated-service patient scope still applies to coordinator/assigned views; no real access grants are created.

Browser Anjali/North schedule opened the same accepted Asha allocation with its linked handover/equipment. Handover stayed Accepted — Work Pending, with no completion account. Equipment queue retained Recipient Receipt Account with zero identified physical units; the original description still states its uncertainty. Doctor's My Field Work listed only the same assigned service; he opened the existing received handover and retained source scope. No new care, custody, completion or financial event was written. Narrow 390 px personal queue no document overflow, console empty. [Equipment queue](expansion-home-equipment-queue.jpg), visually inspected; Anjali/North restored. An early browser visit preceded dev-server readiness; after readiness, the regular page was rechecked successfully in a fresh tab.

All 634 tests across 121 files pass, including a new linked-patient scope/history case and existing receiver-history-without-parent proof. Static/build/type/docs results accompany recovery. Production authority, real home care/transport/equipment custody, API/database integration and hosting remain deferred. Continue long-text queue readability and conditional care pages.


## Shared Bounded Queue Text — Expansion 156, 4 December 2026

The shared UI package now owns DataTableText, a small wrapper around the existing shadcn/Radix tooltip primitive. Long/multiline prose gets a bounded two-line preview, focus indicator and full text on hover/keyboard focus; short text stays plain. The original accessor value is unchanged for sorting/filtering and the full value stays in the rendered source/detail. This is presentation only, not a field-length policy or stored truncation.

Transport, referral, home-request/arrangement/service and equipment queues consume the same wrapper for source context, destinations, timing and equipment descriptions. Transport now has its readable request title as the primary record link, with source-only patient context in its own cell. No ID is substituted as a display label; existing actor/source guards remain.

Browser Anjali/North: equipment's long description fit a bounded cell, and keyboard focus opened the full matching tooltip text. Escape on the focusable cell dismissed it. A zero-result search followed by the phrase not established returned the same row from the full description, including its hidden tail. Transport displayed Lakeside Pickup Coordination as its record link while retaining the separate source-only description. Narrow 390 px queue no document overflow, console empty. [Bounded description](expansion-bounded-equipment-description.jpg), visually inspected. Initial test targeted the inner nonfocusable text and later the disappearing tooltip; targeting the actual focusable cell verified the intended keyboard path.

No additional unit tests mirror this small visual wrapper; full existing tests, static/build/type/docs results accompany recovery. Source records, clinical/financial meanings, database/API integration and hosting remain unchanged/deferred. Continue conditional care queue presentation and source context.


## Contextual Emergency And Critical Care Pages — Expansion 157, 4 December 2026

Emergency and critical-care records now follow the same contextual shell as other staff records: canonical Overview, Source Accounts, separate Record Account and Patient Records/Stay Records routes. Central page metadata owns titles/paths/sidebar sections and the record resolver owns the actual record title/patient context. Former content tabs are removed; existing /detail bookmarks redirect to their canonical record. Account forms retain existing validation, source evidence and unsaved-navigation behaviour; creating a context does not create an event, arrival, admission, patient or clinical action.

Browser Anjali/Jaipur: created one source-only Hospital Coordination Enquiry with no patient/arrival/team acceptance asserted. Its sidebar displayed all four sections, history stayed No Source Account Recorded and Patient Records kept Local Patient Association Not Established. Typing an unsaved account then declining leave kept the form open; accepting discard returned to Overview, with no event saved. The old detail URL redirected correctly. Created Stay Documentation Coordination against Sanjay's actual existing stay: original bed/admission basis was captured, without another critical-care admission/clinical assessment. Stay Records linked the same stay/care/medicines/discharge/patient documents. Source history remained empty and Record Account rendered separately. Its old detail URL redirected. Switching to North removed the disabled hospital module and returned to My Day; no source record/title leaked. Narrow 390 px account page no document overflow, console empty; Anjali/North restored.

[Emergency context](expansion-emergency-context-sidebar.jpg) and [critical-care context](expansion-critical-care-context-sidebar.jpg), both visually inspected. Two metadata/resolver tests cover section ownership, original URL recognition, source-only title resolution and cross-clinic null resolution. All 636 tests across 121 files pass. A test caught the new resolver branch using a variable before its existing declaration; branch order was corrected before browser validation. Static/build/type/docs results accompany recovery. Source history/clinical meanings remain, with no actual clinical policy, database/API integration, hosting or live operation added. Continue these queues and remaining conditional care record contexts.


## Hospital Coordination Queue Scope And Time Meaning — Expansion 158, 4 December 2026

Emergency/critical-care queues now omit routine ID columns, use shared bounded source-text cells and show documentary work/patient/follow-up counts with toolbar context filters. Linked rows display the current actual patient name; original detail snapshots remain captured history. Source-only emergency rows display the supplied identity description, avoiding the false inference that no local registration means an unidentified person. Patient-scoped local readable owners preserve source-only work and retained history without granting real clinical access.

The shared hospital request label now names Request Recorded explicitly alongside the current source stay state. The old choice paired Admitted with the recommendation/request timestamp without explaining its purpose; this no longer looks like an admission timestamp. Emergency related-stay links and critical-care stay choices consume the same helper. No underlying date, admission or bed basis was rewritten.

Browser Anjali/Jaipur: the existing source-only enquiry remained visible under Without Local Patient and displayed its supplied description. Critical-care queue retained the same Sanjay documentary context/current patient/old bed-at-capture; no new event or context was saved. New-context stay choices explicitly showed Request Recorded 1 December, separately from the existing 4 December admission capture. Cancel returned without capture. Narrow 390 px queue no document overflow, console empty; Anjali/North restored. [Hospital queue](expansion-hospital-coordination-queue.jpg), visually inspected.

Three new tests cover linked-patient clinic changes with unchanged histories/source-only support and current admitted state versus original request timestamp. Full unit/static/build/type/docs results accompany recovery. No clinical urgency/triage rule, assessment, admission, treatment, database/API integration or hosting added. Continue remaining specialist contextual layouts.


## Operation Theatre Context And Queue — Expansion 159, 4 December 2026

Operation Theatre now has central contextual Overview, Source Accounts, separate Record Account and Related Records pages. Former /detail URLs redirect to canonical records; source forms/history and exact prior plan/work selection semantics are retained. The queue uses scoped documentary counts, follow-up filter, current actual patient names and bounded source text, without routine ID columns. Known patient scope is checked by the local readable owner; captured source history remains unchanged.

Browser Anjali/Jaipur created Procedure Paperwork Coordination for Sanjay using a message with unestablished procedure/readiness/slot details. It created only the documentary coordination record, no clinical work/slot/bill. Overview/sidebar and patient link matched the same record. Source Accounts remained empty; Related Records did not invent a plan or performed-work link. Account page stood separately. Typed unsaved scope remained after declining leave (DOM verified); accepting discard opened empty history without saving an event. Old detail URL redirected to Overview. Narrow 390 px detail no document overflow, console empty; Anjali/North restored. [Theatre context](expansion-theatre-context-sidebar.jpg), visually inspected.

All 641 tests across 121 files pass, including two new central navigation/legacy/cross-clinic and retained-patient-scope/history cases. Static/build/type/docs results accompany recovery. Existing documentary review items remain informational source checks, not a new clinical readiness/consent rule. No actual booking, procedure, legal/clinical authority, integration or hosting added. Continue maternity/newborn and dialysis record contexts.


## Maternal And Child Contextual Pages — Expansion 160, 4 December 2026

Maternity And Newborn records now have central contextual Overview, Child Associations, Source Accounts and separate Record Account pages. Former detail URLs redirect to canonical records, with actual maternal/child scope checks retained by the existing owner. Queue cards/filter use current source associations and documentary review items, not inferred births/pregnancies, and omit routine IDs. Captured maternal names remain explicitly labelled At Capture; no global patient/relationship merge is introduced.

Browser Kavita/Jaipur: created Maternal Record Clarification against Reena's actual local record with clinical stage/source dates unestablished. Child Associations initially showed its proper empty state. Recorded one Source Child Association with source-only Child A description/evidence and no local child selection. Child page then showed that source independently, without a Current Child Record link or a new patient registration. Source Accounts retained exact scope, identity uncertainty, source date text and Kavita's recording time. No birth event, diagnosis, verified parentage or legal authority was inferred. Legacy detail redirected; narrow 390 px overview no document overflow, console empty. [Child association page](expansion-maternal-child-context-sidebar.jpg), visually inspected; Anjali/North restored.

All 642 tests across 121 files pass, including a new nurse-context section/legacy/cross-clinic resolver case; existing tests continue to protect separate children, clarification history and access to all linked records. Static/build/type/docs results accompany recovery. Clinical protocols, patient merges, real family authority, database/API integration and hosting remain deferred. Continue dialysis contexts and remaining staff UI/report gaps.


## Dialysis Context And Queue — Expansion 161, 4 December 2026

Dialysis uses central contextual Overview, Source Accounts, separate Record Account and Related Records routes, with legacy detail redirects. The queue has source-context counts, follow-up/account filters and current actual patient names without routine ID columns. Source slot prose uses the shared bounded text cell. Exact clinical plan/work links remain optional and require their existing owner validation.

Browser Anjali/North created Session Paperwork Coordination for Kabir with unknown course/slot/machine/treatment details. Overview and all four sidebar sections matched the same record; Source Accounts stayed empty. Related Records linked Kabir and his documents, without inventing a plan or performed-work association. The account form retained unsaved text when leave was declined; accepting discard returned to empty history without an event. At 390 px document width remained 390 px; console had no errors. [Dialysis context](expansion-dialysis-context-sidebar.jpg), visually inspected.

One metadata/resolver test covers contextual ownership, actual title and cross-clinic isolation; all 643 tests across 121 files pass. Lint, type contracts, architecture/catalogue, production build and typecheck passed. Database/API integration, treatment decisions, hosting and live operation remain deferred. Continue remaining queue and report presentation.


## Shared Patient Coordination Queues — Expansion 162, 4 December 2026

The existing shared blood-service/mortuary page composition now supplies summary cards and a searchable shadcn context filter in the table toolbar. Without Source Accounts is distinct from With Follow-Up Items; empty history reads No Source Account, rather than claiming a request activity occurred. Domain-specific capture, evidence, history and relationship validation remain with their existing owners.

Browser Anjali/North: Blood Centre showed the existing External Component Request for Asha, one context without source accounts, and no derived follow-up items. Follow-up filter returned no rows; Without Source Accounts restored the existing record and its actual patient/context. Death And Mortuary independently showed External Documentation Follow-Up for Asha; filtering/search retained that exact record. No activity or clinical/custody action was saved. Narrow 390 px layout had no document overflow; console empty. [Shared queue](expansion-patient-coordination-queue.jpg), visually inspected at 1280 × 900. An initial screenshot caught viewport-reset resizing; this was replaced after explicit desktop dimension verification.

All 643 tests/121 files, type contracts, lint, architecture/catalogue, production build and typecheck pass. This is local presentation over fictional records, not new clinical policy, database/API integration or hosting. Continue reporting controls and remaining UI gaps.


## Reporting Toolbar Consistency — Expansion 163, 4 December 2026

Patient-flow, financial, resource and work reports now use the shared searchable rectangular selection control in the table toolbar. Existing metric definitions, snapshot/range/source freshness, exact cohorts, saved-view state and owner projections are retained. Long financial source basis/purpose/timing, flow date basis and stock location descriptions use the shared bounded full-text cell, retaining original search/sort content. No financial amount aggregation, currency rule or report authority changes.

Browser Anjali: North patient-flow report for 2 December showed two confirmed appointments; searching Cancelled in Included Records selected the empty cancelled cohort. Resource report's empty holdings snapshot retained its controls. Jaipur financial report contained five source report records; Collection Reports selected the one Sanjay record with reported 5,000 INR while the snapshot card remained five records and unavailable summary balances remained dashes. Jaipur work report retained the resolved source item in All Accessible Recorded Work and excluded it from Open Follow-Up Records. No source mutations or report selections were saved. Financial narrow layout stayed at 390 px without document overflow; console empty; North restored. [Financial report toolbar](expansion-report-toolbar.jpg), visually inspected.

All 643 tests/121 files, type contracts, lint, architecture/catalogue, build and typecheck passed. Exports, live analytics, clinical/financial policies, database/API integration and hosting remain deferred. Continue remaining staff UI gaps.


## Saved Report View Filters — Expansion 164, 4 December 2026

Saved Report Views now has searchable rectangular Active/Archived/All and report-type filters in the shared table toolbar, replacing the separate Include Archived checkbox. Summary cards continue to describe the signed-in user's scoped selections, independently of the selected result filter. Saved selection text uses the shared bounded full-text cell; no stored selection or version is rewritten by filtering.

Browser Anjali/North saved Clinic Activity Review from the patient-flow selection. Archive removed it from Active Views and Archived Views showed its second version without an executable report-name link. Financial Sources filter correctly returned no rows; Patient Flow restored the matching archived selection. Restore produced version three. History retained original active, archived and restored entries with the same range/cohort. Search found the named view. Narrow 390 px layout had no document overflow and console was empty. [Saved-view controls](expansion-saved-report-filters.jpg), desktop capture visually inspected; captured after a separate viewport-state observation to avoid the resizing race seen in the initial capture.

All 643 tests/121 files, type contracts, lint, architecture/catalogue, production build and typecheck pass. No actual report results, exports or sharing were saved; database/API integration and hosting remain deferred. Continue administration and navigation consistency.


## Compact Saved Report Actions — Expansion 165, 4 December 2026

Visual self-review found the saved-view row's three inline buttons forced actions outside the desktop table. One shadcn Actions menu now owns Saved Selection, active-only Open Report With Selection, Version History and reversible Archive/Restore. Name links open the canonical saved-selection context, including archived metadata; this does not make an archived selection executable. Rename remains in its existing detail sheet.

Browser Anjali/North: menu opened the correct current selection; Rename displayed its original name and Cancel saved nothing. Archive created the next version and its menu omitted Open Report while retaining metadata/history/Restore. Restore retained prior versions. At 1280 px the table and container both measured 974 px, so actions fit without table overflow. At 390 px document width remained 390 px and Version History was reachable in the menu. Console empty. [Compact saved-view actions](expansion-saved-report-actions.jpg), visually inspected. Existing domain/version validation is unchanged. Static/build/type results accompany recovery; integrations/hosting remain deferred. Continue Recorded Changes navigation/search.


## Recorded Change Search And Filters — Expansion 166, 4 December 2026

Recorded Changes now has searchable area and recording-account filters alongside the table controls. Account choices come only from the already scoped change projection. The Recorded By accessor uses the actual displayed account name, so searching Anjali Sharma works instead of searching the hidden administrator key; original actor IDs, changes, source timings and exact-version links are unchanged. Summary cards describe the complete scoped projection, not the selected result subset. This is not a new comprehensive access/security audit.

Browser Anjali/North: 12 changes included two rate versions and three appointment changes. Searching Anjali Sharma returned named rows. Rates plus Rohan returned no records; switching the account to Anjali returned two rate versions. Clinic Service Tariff opened original Version 1 with its supplied basis, not the later draft. Browser Back returned to Recorded Changes. Narrow 390 px document width stayed 390 px; console empty. [Recorded change filters](expansion-recorded-change-filters.jpg), visually inspected. No change history was edited or new event saved. Static/build/type results accompany recovery; database/API integration, actual access auditing and hosting remain deferred. Continue account-page visibility navigation.


## Account Page Visibility Filters — Expansion 167, 4 December 2026

The existing read-only account visibility table now has searchable area and Direct/Record Context page filters within the shared toolbar. Options derive from that account's already configured visible metadata; no grant, role, account binding or permission is changed. Existing current-account-only direct navigation and non-executable record placeholders remain.

Browser Anjali/North opened Dr Nandini's account and its Page Visibility sidebar section. Of 143 visible definitions, Direct Pages showed 49; Patients plus Direct Pages showed the one Patient Directory definition marked Visible, with no Open Page impersonation link. Patients plus Record Context Pages showed nine context definitions, again no execution links. Narrow 390 px document width stayed 390 px; console empty. [Account page filters](expansion-account-page-filters.jpg), visually inspected. Counts describe metadata definitions including nested sections, not distinct working applications or production authorisations. All 643 tests/121 files, type contracts, lint, architecture/catalogue, production build and typecheck pass. Continue allocation-review scope/readability; database/API integration and hosting remain deferred.


## Allocation Review Patient Scope — Expansion 168, 4 December 2026

Self-audit found Allocation Work's embedded collection table and count used clinic-only checks, while Collections/direct detail also checked the actual linked patient. One collection-owner readable population now serves the main queue, allocation queue/count and direct collection lookup. Linked patients must belong to the current organisation/clinic; genuinely unmatched source reports remain supported. No stored history is dropped. Collection Purpose replaces the routine ID column, selection labels describe purpose/amount, and reported-amount sorting compares decimals within currency rather than formatted text.

A regression test records linked and unmatched collections, moves the linked patient's clinic in the supplied read population, and verifies only the unmatched source remains, another clinic sees neither, and stored histories stay byte-for-byte equivalent. All 644 tests/121 files pass. Lint initially caught an unused scope import after consolidation; it was removed and lint/typecheck/boundaries rerun successfully. The production build passed before this dead-import cleanup; runtime logic was unchanged by removing the unused import.

Browser Anjali: North Allocation Work had no collection; Jaipur had the same Sanjay source report with its readable purpose, original 5,000 INR and latest evidenced 4,800 INR. Opening it retained the explicit 200 INR discrepancy without inferring a fee, application or patient liability. Returning to North removed it. Narrow document width remained 390 px; console empty. [Allocation review](expansion-allocation-review-purpose.jpg), visually inspected. No money or evidence was posted. Database/API integration and hosting remain deferred. Continue My Day patient-scope consistency.


## My Day Scoped Record Population — Expansion 169, 4 December 2026

My Day's pure projection now uses actual patient scope for appointments, active arrivals and consultations before deriving its cards. Cancelled/out-of-operating-date appointments remain excluded. Recorded departures are excluded from waiting/routing work, and only a same-patient consultation for that attendance clears the waiting item. Original notes, arrivals, appointments and timestamps remain untouched; this selects no clinical priority or wait-duration policy.

Two regression tests cover moved-patient/other-clinic exclusion, configured-day/cancellation rules, departed attendance and a mismatched patient's same-number contact. All 646 tests/122 files pass. Browser Anjali/North retained two configured-day appointments, one waiting item, 28 patients and one unsigned note. Asha's schedule link opened the same checked-in appointment. Jaipur showed its own ten patients with no North appointments/tasks. Narrow document width remained 390 px, console empty and North restored. [My Day](expansion-my-day-scoped-records.jpg), visually inspected. Lint/type-contracts/boundaries/catalogue/build/typecheck passed. Existing personal task owner guards were reviewed and already enforce actual patient scope; no redundant change made. Database/API integration and hosting remain deferred. Continue central route/page coverage checks.


## Exact Mounted Route Coverage — Expansion 170, 4 December 2026

A new reverse-coverage check enumerates every mounted page and requires its exact central route pattern, complementing the existing metadata→file tests. It found ten historical detail redirect aliases without their own registry entries: connection, delivery exception, stewardship, tariff, template, grievance, incident and sterile cycle/pack/set. Their destination pages and redirects existed; this was missing alias metadata, not a claim of a demonstrated live data breach.

One shared createLegacyPage helper now derives those aliases' module/access/availability from their existing destinations, strips navigation/actions and preserves typed path parameters. The blank aliases add no sidebar item or account-visibility destination. No route URL, record ID or database structure changes. All 655 mounted page patterns now have exact definitions. Two tests cover reverse coverage and access parity for the ten aliases across the existing four fake roles; all 648 tests/122 files pass. Type contracts, lint, boundaries/catalogue, build and typecheck pass.

Browser Anjali/North: the old Revised Lab Exchange detail URL redirected to its canonical Overview and kept existing version-two source context. After switching to Dr Nandini, the same old URL returned to My Day without that record heading; Anjali/North was restored. Console empty. This verifies local display behaviour, not production authorisation. Continue record-page error/recovery consistency; database/API integration and hosting remain deferred.


## Record Error Recovery Visibility — Expansion 171, 4 December 2026

The workspace error boundary previously rendered only PageHeader. On a resolved record the shell owns the heading and hides that content header, which could hide the failure message. It now reuses UnavailablePage inside an alert, preserving a visible failure panel and Try Again action in either heading placement without exposing exception details.

A temporary local-only throw for fictional Kabir's patient route exercised the actual Next error boundary. Browser retained the correct patient sidebar/header and visibly showed Unable To Open Page plus Try Again. Retry while the injected fault remained kept a visible error panel; the 390 px panel/button remained usable with no document overflow. [Controlled error state](expansion-record-error-recovery.jpg), visually inspected; the Next development issue badge is expected for that deliberate throw. The temporary throw was then removed, and the original route bytes were restored exactly (SHA256 c36380846f58e3f810c7cfaba599729a916e02486cdc44a8d9526000aaf54b77). A fresh browser visit showed normal patient information and no console errors. No fault route, data mutation or probe remains in app source.

All 648 tests/122 files, type contracts, lint, boundaries/catalogue, production build and typecheck pass after restoration. No DB/API integration or hosting added. Continue the still-open management overview using the existing scoped report owners, not new financial/clinical metrics.


## Management Overview — Expansion 172, 4 December 2026

Management Overview now mounts at the planned /reports/overview route, with central title/access/sidebar metadata and report-hub entry. Four independently permission-gated groups reuse the existing patient-flow, work-backlog, stock and financial projection owners. One report-source hook owner now supplies the same subscriptions to each standalone report and its dashboard group, preserving exact owner-readable conversations/follow-ups. No new clinical, financial, productivity or conversion metric is introduced. Patient Flow states its configured reporting day/timezone; the other sections explicitly describe current records, not that day's cohort.

Every figure retains its existing Definition popover and each group opens its matching report selection. Missing summary balances remain accessible dashes, distinct from numeric summary/source counts. Review caught the initial dashboard treating the two count definitions like amounts before browser handoff; one shared financialMetricValue owner now feeds report and overview, with a regression for unknown balances beside numeric counts. These are browser-local projections, not server-backed analytics, complete inventory, posted balances, payer performance or AI insights.

Browser Anjali/North: dashboard displayed two configured-day confirmed appointments, current open request work and unknown financial balances; opening patient flow retained the same dates and returned two confirmed rows after Run Report. Its balance definition explained missing/conflicting summaries without adding payment reports. Jaipur had one held stock holding (not one physical unit) and five financial source records with unknown summary balances. Held resource report showed the same source holding and independent quantity; financial/work reports retained five source rows and the existing resolved follow-up after hook consolidation. Doctor navigation to overview returned to My Day. 390 px document width remained 390 px, console empty, Anjali/North restored. [North overview](expansion-management-overview.jpg) and [Jaipur overview viewport](expansion-management-overview-hospital.jpg), visually inspected.

All 649 tests/122 files, type contracts, lint, boundaries (7 workspaces/1,624 modules), catalogue, production build and typecheck pass. Exact mounted-route checks include the new page. Wider dashboard definitions/trends/exports remain open. Continue shared report date controls and overview interaction; database/API integration and hosting remain deferred.


## Shared Report Date Controls — Expansion 173, 4 December 2026

Patient Flow in Management Overview now has applied From/Through controls, reusing the same report-semantic range form as the standalone flow report. The shared shadcn inputs read actual submitted native date values; owning projections/schema retain validation and timezone meaning. Draft selection is distinct from the displayed applied range. Invalid/reversed dates retain the last valid figures/report link with an explicit error and applied-basis message. Other overview sections remain current-record groups, not silently date-filtered.

Browser Anjali/North: entering 4 December before Apply retained 2 December's two appointments and showed the applied-basis message. Apply changed flow to zero confirmed appointments, one recorded arrival and one started consultation. Reversing the range showed End Date Must Not Precede Start Date and retained the valid figures/link. Repairing it cleared the error. Open Report carried the exact applied dates; Run Report produced the same counts. Current open request conversations stayed two throughout. Narrow 390 px controls/Apply remained visible with no document overflow; console empty. [Overview date controls](expansion-management-date-range.jpg), visually inspected. No source record was changed.

All 649 tests/122 files, type contracts, lint, boundaries (7 workspaces/1,625 modules), catalogue, production build and typecheck pass. Continue preserving overview selection across report navigation/bookmarks and malformed query handling; database/API integration and hosting remain deferred.


## Overview Date Query Recovery — Expansion 174, 4 December 2026

Applying an overview range now writes its validated date selection to the central overview URL. The async route passes date query values to the client and keys the view by that selection, so report navigation/Back and bookmarks restore the applied range. A shared report-range query parser rejects malformed, reversed or repeated dates rather than silently substituting the configured day's figures. With no valid initial range, Patient Flow has controls/error but no metrics or report link; independently authorised current-record groups remain available. The standalone flow report reuses initial query validation; its existing explicit Run/saved-selection behaviour remains.

Two tests cover validated URL round-trip/default absence and duplicate/invalid/reversed input without an applied range. All 651 tests/123 files pass. Browser: applying 4 December normalized overview query values; Open Report then Back retained 4 December. Reversed and repeated-date bookmarks produced explicit errors and no flow link/figures. Repair restored metrics and removed duplicate query values. Standalone repeated-date input also showed an error and accepted repaired dates on Run. Narrow document width stayed 390 px, console empty. [Repeated-date recovery](expansion-overview-date-query-error.jpg), visually inspected. No source mutation, API integration or hosting. Type/lint/architecture/catalogue/build/docs proof accompanies recovery. Continue metric-to-cohort navigation and remaining dashboard/page gaps.


## Overview Metric Cohort Links — Expansion 175, 4 December 2026

Overview figures now have keyboard-accessible links carrying their matching report cohort and, for flow, the applied range. Accessible link names retain both the displayed value and its metric meaning. Reports retain their explicit Run action to materialise a source snapshot. Financial summary/balance figures open supplied summary sources; Source Report Records opens a new Source Reports Only cohort, explicitly a filter rather than another financial record/posting type. One financial cohort helper serves the report filter; saved selections accept that cohort without changing database structures.

A regression verifies non-summary rows match source-report count, balances remain separate and filtering leaves source rows unchanged; a type-contract check rejects reports as a financial record kind while allowing it as a filter/selection. All 652 tests/123 files pass. Browser: keyboard opening one Recorded Arrival selected arrivals and returned one attendance; two Open Request Conversations returned two conversations. Jaipur's held figure returned the same holding. Five Source Report Records selected Source Reports Only and returned five rows. Saving Hospital Source Reports then reopening it retained that cohort. No financial/source records changed. Narrow document width stayed 390 px, console empty and North restored. [Source-report cohort](expansion-overview-metric-cohorts.jpg), visually inspected.

Type contracts, lint, boundaries/catalogue, build and typecheck passed. No automated financial decision, export, real sharing, API integration or hosting. Continue page search/navigation discoverability and remaining staff UI gaps.


## Grouped Page Search — Expansion 176, 4 December 2026

Page search now derives grouped options from the same allowed sidebar destinations and central group order. Keywords include the configured title, route, page kind and group label, so dashboard/report/billing terms can find allowed destinations without invented record links. Existing unsaved-navigation checks remain on selection.

One regression checks complete destination-set equivalence for all four fake profiles, sidebar group/within-group ordering, route/group keyword inclusion, no record placeholders and no doctor billing destinations. The first run exposed an incorrect test assumption that regrouped pages retain flat global order; the check now separately verifies membership and the actual group/order contract. During another project's build the reference-column test timed out; it passed with its original timeout on focused rerun. No foreign process or test timeout was changed. Full suite with two workers passed 653 tests/123 files; type contracts, lint, boundaries/catalogue, build and typecheck passed.

Browser Anjali/North: dashboard search showed My Day plus Management Overview under Reports, and selection opened the overview. From a patient edit, declining leave retained the typed unsaved language; accepting discard opened overview, and the patient's original Hindi And English value remained. Doctor billing search had No Pages Found; dashboard search retained only My Day. Narrow popover stayed inside 390 px document width, console empty and Anjali/North restored. [Grouped search](expansion-grouped-page-search.jpg), visually inspected. No source record was saved.

Recovery correction: the first expansion-175 recovery capture overlapped these next-increment edits in navigation.ts, page-search.tsx and workspace-context.test.ts. A verified replacement ref restores those files' prior checked versions while retaining the actual 175 changes. Its updated receipt identifies both snapshots; the original ref, working files, branch and actual index are preserved. Expansion 176 descends from refs/checkpoints/ui-expansion-175-verified-2026-12-04. No push or DB/API/hosting change. Continue broader fake-data staff UI audit and close witnessed gaps.


## Saved Main Handoff — 4 December 2026

[Paused audit 177 and remaining checklist](audit-177/README.md) preserves the partial results and explicit finish line. Implementation through 176 remains the latest completed code validation; audit 177 has five witnessed passes and eighteen executable checks pending. No database/API integration or hosting was added.


## Connected Review Data — 4 December 2026

[Review dataset, preservation contract and checks](review-data/README.md) owns the populated fictional dataset for the temporary deployed staff UI. It replaces empty initial stores for new reviewers without adding database/API integration or resetting their existing edits. The broader paused audit remains separately tracked.


## Team Work — Expansion182

The resumed local goal adds the first connected Team Work workload view using canonical work-read/team-backlog display restrictions, existing source read rules, shared table/filter controls and live source state. Lead→same item→doctor My Work→acceptance/progress→lead revision update has browser proof, with clinic switching, denied direct entry, narrow layout and the report consumer checked. [Exact implementation, proof, corrected permission-contract finding and remaining allocation/cover work](team-work-182/README.md). No database/API integration, real grant, migrations, hosting, push or QA/work-round implementation occurred. That owner records the final668-test/build/typecheck result and post-build preset check.

## Direct-Main Save — 8 December 2026

Jayant explicitly requested committing and pushing all current local work directly to main. The save includes the completed Team Work increment182 and the in-progress follow-up handover slice (proposal, named receiver acceptance/decline, proposer withdrawal, stale-root/proposal protection, independent ownership and replay-safe local acknowledgements).

Fresh checks for this save: 673 unit tests in126 files passed; type contracts, all workspace typechecks, lint, boundaries,30 catalogue pins, documentation links and secret-pattern scan passed. The first typecheck caught a FormField render-prop mismatch; it was corrected and the full standalone typecheck passed. An older navigation assertion was updated to include the added Handover section. Production compilation succeeded in11.1seconds, but the memory guard terminated the build during its later TypeScript phase (supervisor exit75; build child137). This is an incomplete production build, not a build pass. No retry or resource-limit override was performed.

Increment182 browser evidence remains in its linked owner. The new handover slice has unit/static proof only; browser/narrow-layout review and broader allocation/temporary-cover behaviour remain pending. Database files, migrations and integrations were not changed. This save is a recovery checkpoint, not full workflow or production certification.

## Handover Browser Review — Increment183

[Connected acceptance/decline proof and responsive finding](handover-183/README.md) completes the first browser review of the saved follow-up handover slice. The shared narrow header now retains the record title above its action row. Other source types and cover/capacity policies remain open.

## Handover Notifications — Increment184

[Scoped handover inbox/bell and exact source navigation](handover-notifications-184/README.md) extends the personal notification owner. Read state is independent from acceptance/ownership, personal and revalidated against current source visibility.

## Assigned Home-Service Work — Increment185

[Shared lead/personal home-work projection and original source links](home-work-185/README.md) connects existing allocations/handovers without merging their independent responsibilities or changing report populations.

## Home Allocation Source Review — Increment186

[Corrected fresh fixture chains and deliberate retained-record repair](home-allocation-review-186/README.md) closes a connected source-prerequisite gap found in the bulk data. Source versions and reviewer edits are preserved; current review indicators link to the original owners.

## Catalogue And Remaining UI Gates — Increment187

[Current190-destination accounting, explicit host/rename bindings and remaining gates](catalogue-review-187/README.md) replaces route-count guesses with a structural trace and source-aware scope. Full local production validation remains open; no completion is claimed from mounted pages.


## Patient Scheduling Regression — Expansion 188

[Patient-context scheduling and doctor handoff](core-regression-188/README.md) records the actual browser checks, shared form reuse, command guards and remaining production gate.


## Consultation Source — Expansion 189

[Exact recorded arrival back-link and round-trip](consultation-source-189/README.md). No inferred arrival or new event.


## Consultation Documents — Expansion 190

[Purpose validation, exact-byte retrieval and same-consultation links](consultation-documents-190/README.md); evidence-only review of existing controls.


## Financial Drafts — Expansion 191

[Unknown pricing, retained estimate versions and no inferred posted balance](financial-drafts-191/README.md).


## Current Requirement Audit — Expansion 192

[Scope, preservation and concrete remaining laboratory handoff](catalogue-review-187/audit-192.md).


## Laboratory To Clinical Receipt — Expansion 193

[Explicit received source version, independent clinical review and retained amendments](laboratory-clinical-193/README.md); final visual refinement validation in progress.


## Imaging Clinical Receipt — Expansion 194

[Exact supplied imaging artifact handoff](imaging-clinical-194/README.md) is implemented locally, with separate source version text, immutable captured evidence, explicit same-patient association, replay protection and independent doctor review. Final validation is in progress; no database/API/hosting or push.


## Pharmacy/Hospital And Clinical Source Review — Expansion195

[Scoped autoqa report](core-regression-195/autoqa-report.md) records11passing UI/structural rows and1optimized-build infrastructure interruption. Exact pharmacy/return and hospital care/discharge contexts remain separate; retained laboratory/imaging evidence and390px pickers pass. Fixed an empty optional author label. No new clinical/financial records; current bounded dev proof does not substitute for the interrupted final production build.


## Stay Care Notes — Expansion196

[Attributed care-note capture and preserved corrections](stay-care-notes-196/README.md) fills the general-note gap in Stay Care Record using the existing hospital source/role context. Full validation/browser walkthrough in progress. No new route/store, clinical privilege or integration.


## Financial Report Dependency Isolation And Serial Validation — Expansion197

[Regression/fix and full validation](core-regression-195/report-refresh-197.md) prevent clinical notes/bed context from falsely invalidating financial snapshots, while real financial/patient-association changes still require refresh.708tests and a complete one-worker optimized Webpack build pass under the existing adaptive guard; built report/care-source smoke passes. Earlier195/196build interruptions remain historical. Broader staff UI goal remains active.


## Personal Help Requests — Expansion198

[Own scoped requests, retained history and validation](personal-help-198/README.md) add the existing catalogue request action to Help without external delivery.713tests preceded the final sheet-mount refinement; subsequent app checks, complete optimized build and bounded browser checks cover the refinement.


## Record Queue Controls — Expansion200

[Shared sharing/correction toolbar and linked-result filters](record-queues-200/README.md) retain scoped source histories and independent summary totals; browser/typecheck proof and interrupted-validation limits are recorded.


## Consultation Observations — Expansion201

[Independent observations, corrections and patient-history links](clinical-observations-201/README.md) fill the narrative-only clinical capture gap, retaining five value representations, explicit source context and unchanged signed notes. Full717test suite, final lint and bounded browser checks pass; optimized build interrupted by system memory guard, production gate open.


## Patient Flow Source Isolation — Expansion202

[Witnessed regression and dependency fix](clinical-observations-201/flow-dependencies-202.md) keep observation corrections/draft bodies from falsely invalidating unchanged patient-flow snapshots. Note-signing and patient-link changes still invalidate.12targeted tests, app types and projection lint pass; production gate remains open.


## Clinical History And Exact Medicine Review — Expansion203

[Source-attributed allergy/medicine statements and immutable review snapshots](clinical-history-203/README.md) preserve explicit uncertainty, corrections and signed notes.722tests/type contracts, app checks and desktop/narrow workflow proof recorded. Production build yielded to RCM priority; cross-consultation patient reuse and an anchor-paint discrepancy remain explicit next work.


## Prior Patient History Across Consultations — Expansion204

[Patient-scoped source reuse, origin ownership and returning-patient walkthrough](clinical-history-203/reuse-204/README.md) close203local reuse gap without copying statements.18targeted tests/types/lint/boundaries and new walk-in→doctor→prior-version review proof pass. Full724-test suite and type contracts pass; optimized build interrupted by system memory pressure, production gate open.


## Clinical Recorded Changes — Expansion 205

[Exact-version clinical source review](clinical-changes-205/README.md) connects explicit note/signature/observation/history/review recording facts to their actual sources without exposing body values in the changes queue. Legacy events are not inferred. Current optimized build remains open.


## Manual Clinical Assessments — Expansion 206 In Progress

[Current implementation and partial browser proof](clinical-assessments-206/README.md) retain assessment history, actual source snapshots and note independence. Current validation and final responsive/source checks remain pending; no production or all-workflow completion claim.


## Structured Hospital Care Sources — Expansion207

[Hospital observation/assessment proof](stay-clinical-207/README.md) reuses the clinical contracts, source editors and exact-version selection without creating a consultation for the stay.742tests/139files, full optimized build and built hospital/clinic browser checks pass. Patient-context hospital aggregation is the next source-link gap; staff/shift assignment and real access/integration remain separate.


## Patient Hospital Care — Expansion208

[Patient/stay summary and source drill-through](patient-hospital-care-208/README.md) connects the actual hospital care records into Patient Clinical History without creating consultations.745tests and complete feature build/browser proof pass. A later one-line shared singular-count copy fix awaits final rendered verification after its build yielded; no post-copy build pass is claimed.


## Staff UI Reconciliation — 9 December 2026

[Current completed/partial/pending packages and estimates](../../../product/staff-ui-status.md) replace stale current-status summaries without reclassifying every source-only module as an operational system. [Exact190-row trace and30-package manifest](catalogue-review-187/reconciliation-2026-12-09.json) preserves the existing destination bindings. This is an audit while implementation is paused; the three finance-review source files are unchanged. New targeted check evidence is recorded beside the manifest when available; no fresh full build/browser or hosted verification is claimed.


## Finance Receipt Sorting And Document Choices — 14 December 2026

The active local UI goal resumed with [exact collection receipt sorting](finance-table-209/README.md) and [shared readable document choices](document-choices-210/README.md). Development witnesses preserve original source accounts and prove singular count copy, both decimal sort directions, latest uncertainty without fallback, scoped document choices and blocked unfrozen approval. The current consolidated build/proof gate remains separately recorded; no real integration, hosted action or push.


## Existing Work-Family Acceptance — 14 December 2026

[Review211](team-work-review-211/README.md) closesR03using current optimized lead/receiver/My Work/source/scope/narrow browser proof and still-applicable751-test evidence. General assignment/cover and QA/work-round policy remain deferred; no real permissions or backend changes.


## Defined Report Acceptance — 14 December 2026

[Review212](report-review-212/README.md) closesR04against the current optimized build, current report regressions and explicit source/date/cohort/scope/freshness/saved-selection browser witnesses. Unknown balances stay unknown, summaries stay separate from unsummed payment/claim reports and unsupported metrics/exports remain deferred. No app source, backend, real grants or hosting changed.


## Seven Conditional Source Families — 14 December 2026

[Review213](specialist-review-213/README.md) closesR05with current optimized source/history/unknown/role/site checks, seven verified390×844record layouts and unchanged current751-test evidence. Broader specialist engines remain deferred. R06retains cross-module state/label clarity; no app source, live care, legal action, backend or hosting changed in213.


## Current Source States And Practical Keyboard Review — 15 December 2026

[214](review-flags-214/README.md) retains separate derived review flags, passed current optimized build, form discard/validation, clinic scope and board/calendar checks. [215](cross-module-states-215/README.md) records concurrent-edit recovery, exact source-version/parent validation with preserved signed note and the bounded G03keyboard/focus/narrow matrix. G03closed; R06/G01/G02/G04remain open. No app integration, hosting or push.


## Final Staff UI Acceptance — 16 December 2026

[Final216evidence](connected-regression-216/README.md) and [receipt](connected-regression-216/acceptance-final.json) closeR06/G01/G02/G04after the final source fixes,752-test validation, complete optimized build, current built checks and local recovery. Together withG03and prior bounded packages, all30original local staff-UI acceptance packages are complete.161staffdestinations accounted for/29other audiences deferred. [Current status](../../../product/staff-ui-status.md) owns deferrals; real product integration/hosting remain later. Main unchanged, no push.

## Shared Top Bar Refinement — 217

[Current header/breadcrumb/summary refinement and actual built proof](top-bar-217/README.md), following the original216acceptance. Earlier screenshot/source receipts remain dated history.

## Sidebar Search And Full-Card Actions — 218

[Whole-card, shortcut, search navigation and detail-menu proof](sidebar-search-218/README.md), superseding217search placement.

## Concise Sidebar Labels — 219

[Short-label and resized/mobile proof](sidebar-labels-219/README.md), preserving full page metadata and permissions.

## Sidebar Conjunction Convention — 220

[111-label built audit and consistent & convention](sidebar-convention-220/README.md).

## Shared Action Menus — 221

[Cross-module icon, direct reference copy, clipboard and narrow-layout proof](action-menus-221/README.md).

## Shared Interactive Cursors — 222

[Built computed-cursor receipt and shared policy](cursors-222/README.md).

## Nested Record Views — 223

[Patient Scheduling, Clinical History and shared metadata-driven groups](nested-record-navigation-223/README.md).

## Shared Table Controls — 224

[Combined Filters & Groups sheet, expanding search and footer controls](table-controls-224/README.md).

## Compact Table Options — 225

[One footer options control and distinct Filters/Grouping sections](table-options-225/README.md).

## Pinned Filter-Sheet Actions — 226

[Equal-width bottom actions and distinct section/field typography](sheet-actions-226/README.md).

## Shared Control Heights — 227

[Root sizing token, sidebar Search and soft Reset styling](control-sizing-227/README.md).

## Active Summary Filters — 228

[Cards, sheet values and active Filters & Groups trigger share one state](active-card-filters-228/README.md).

## Application-Wide Filter Indicators — 229

[Complete current table-filter owner audit, reset baselines and cross-module browser checks](all-filter-indicators-229/README.md).
