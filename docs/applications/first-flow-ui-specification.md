# First connected staff-web flow: UI specification

## Current Shared Page Presentation — 16 December 2026

Cursor convention: enabled buttons and semantic menu/option/checkbox/radio/tab controls use the hand cursor through one shared stylesheet policy. Native/ARIA/Radix disabled states retain a disabled cursor; text-entry fields and resize/drag handles keep their appropriate native cursors. Do not add per-page cursor fixes.

Actions-menu convention: meaningful leading Lucide icons come from the typed shared ActionIcon intent map and the existing UiIcon physical size/stroke contract. Owners choose intent explicitly; do not infer behaviour or icons from display strings at runtime. Reuse this across detail menus, row actions and page CTAs. Keep native markers for selection controls and avoid making informational rows look actionable.

Within the shared record Actions menu, clicking the visible reference itself copies it. Do not add a separate Copy Reference row. Show success on that same row using a check icon/tooltip and an accessible live announcement, rather than another visible status paragraph. Keep a compact, truthful error if clipboard access is unavailable; preserve selectable reference text. This convention applies across all record families, not just patients.

Sidebar conjunction convention: use `&` consistently for all configured group, child and record-section labels, including fallback labels and the sidebar account links. One shared display formatter converts standalone `And`/`and`; it does not alter words such as Handovers, stored business/person names, full page titles, browser metadata, routes or access rules. Do not hand-format individual menus independently.

Sidebar labels are concise navigation text, centrally configured with optional `sidebarLabel` on page definitions and groups. They do not replace the full page title, breadcrumb, browser metadata, route, scope or permission. Current group aliases: Records And Coordination → Records; Facilities And Services → Facility Ops; Pharmacy And Stock → Pharmacy & Stock. Long child names have meaningful short forms such as Handovers & Cover, Equipment Custody, Payables, Funding Sources and Codes & Terms. Search indexes both short and full labels. Record sections can use the same optional alias while keeping their existing breadcrumb fallback.

All sidebar menu label spans stay on one line, including group labels followed by a chevron. They may ellipsize at the user's minimum resized width; a native hover title exposes the full page/group title, while collapsed icon navigation retains the existing tooltip. Do not shrink the font or change routes to make names fit.

Latest refinement: page search lives below the customer/clinic selectors in the sidebar, not in the top bar. Ctrl+K or Cmd+K opens the same permission-filtered search from any signed-in workspace page, including when the sidebar is collapsed or mobile navigation is closed. Search uses the existing shadcn/Radix Sheet/Command primitives as a centered palette, with input focus, Escape and focus return. It never searches hidden patient data or invents additional navigation access.

Every actionable summary MetricCard has one full-card native button hit target; click its value or empty space, or use Enter/Space. Non-actionable metrics remain informational. Selected cohorts have an explicit pressed state. Do not place other interactive children inside a full-card action.

Record detail page-level actions belong inside its one Actions dropdown, including Edit. Queue primary CTAs remain visible in the top bar. The shared PageHeader adapts its existing Button/link actions into menu items, retaining handlers, permission conditions and disabled state. Custom dialog launchers opt into shared action-menu context so opening the dialog does not unmount its state. Forms, row controls and action-history content remain next to the work.

Jayant's latest instruction supersedes earlier content-heading decisions below, including My Day. All staff workspace pages use one title/navigation heading in the top bar, with page-level primary CTAs and permitted secondary Actions there. No duplicate content H1 or empty content-header row. This is owned by the shared PageHeadingProvider/PageHeader portal and ApplicationHeader, not copied per module. The login remains a standalone page. Form Save/Cancel, row actions, selected-row controls and work-specific actions remain next to the work; a page-header action does not replace these.

Detail breadcrumbs identify the directory and readable record name only (for example Patient Directory > Qasim Khan). The active section belongs to contextual sidebar navigation. Browser-tab metadata retains the section-specific title; suppressing the visible breadcrumb segment does not change routes, permissions, record identity or metadata. Resolved record context continues to come from the scoped owning record. Do not show a previously resolved record after scope/route changes.

PageHeader accepts primary actions plus any number of permitted secondaryActions. The shared Actions menu also works without a record reference, so queue actions need not invent a public ID. Existing controls retain their handlers and permission predicates. The header action area wraps on narrow screens.

Summary tiles are optional and must express supported, useful counts rather than a mandatory set of four. Keep existing queue/report summaries. Patient Directory uses Total Patients plus Registered, Needs Review and Provisional, derived from the current organisation/clinic's patients. Each tile selects its exact status cohort and clears the gender filter; search/table controls remain independent, and selected state is explicit. Other summary semantics remain with their page owner. Record details and forms do not acquire decorative dashboard cards.


Status: selected UI structure, reconciled manual contracts and saved-image/state review, **1 December 2026**. Owner: Codex for UI/API/record/state reconciliation; Jayant for product intent and material operating policy. Scope authorised by “Do it” after the proposed login-to-signed-consultation specification. **Documentation only: no runtime UI, API implementation, migrations, hosting or new images in this increment.**

This specifies the normal and exception paths behind the liked warm manual-first design. It does not certify every generated pixel, publish state options, grant clinical authority or claim runtime API proof. The nine manual design gaps are now reconciled in the [canonical manual contract](../architecture/execution/manual-flow-contract.md); optional AI G09 remains deferred. The [exact binding snapshot](first-flow-ui-bindings.json) records current API and physical-source hashes; [known gaps](#contract-gaps-before-build) explicitly separate existing contracts from proposed additions.


## Visual Specification Before Further Implementation

Status: **documentation-first correction, 1 December 2026**. Jayant requested that fonts, text, icons, layout and the remaining visual differences be documented before further UI work. This section is the single visual contract for the current staff shell and first flow. No new UI implementation is performed by documenting it. Earlier visual-pass claims are superseded where this audit identifies unresolved differences. Owner: Codex for measurement, decisions proposed with evidence and verification; Jayant for product direction. Do not ask Jayant to rediscover mismatches one at a time.

### Latest Shared Control Refinement — Short Badges And Searchable Rectangular Pickers

Jayant's 1 December refinement supersedes the first U1 component reference: use concise status labels such as **Document Needed**, not a sentence wrapped into an oversized badge. Detailed reasons belong in adjacent record detail, not inside the badge. Status labels remain single-line and bounded; overflow retains its accessible full text. Selection and removable filter controls are rectangular with the existing modest corner radius, matching the clinic selector; do not use pill-shaped controls for those interactions. Read-only status badges can retain their compact badge shape.

View Options must offer search plus actual selection, including keyboard operation, checked state, disabled options and a no-results state. The shared composition uses the consumed shadcn Command/Popover primitives; single-selection clinic pickers reuse it, while View Options demonstrates multiple selections. Normal action-only menus do not automatically become searchable lists. These are local reference interactions, not a completed table or a production saved-view API.

### Latest My Day Corrections — Content Heading, Tasks, Borders And Bell

Jayant explicitly requires the content-level **My Day** heading and **Today’s Tasks**, alongside the compact header title. This supersedes the earlier decision to place the only visible heading in the header: header text is a navigation label; the content heading is the single semantic H1. Keep Title Case. Show the date once in the content heading row and the current time once in the timeline marker; no second live clock/date subtitle. Add a top-bar Notifications bell beside search, while retaining the user menu in the sidebar. It opens an honest empty local notification menu; no unread dot or invented live notification feed.

Control borders must be compared against the source rather than inheriting an overall disabled opacity that washes out their edges. Use a separate control-border token for outlined interactive surfaces, preserving subtle layout dividers. Disabled prototype actions stay nonfunctional and retain an explicit muted text treatment, without making their borders disappear. Do not reintroduce Notes/Files/Assistance or explanatory subtitles.

### Current Foundation Status

The later2Decemberlocal UI goal now implements shared shell/sidebar/page/table/form/work-card patterns and bounded clinic/hospital journeys, with [runtime evidence](../engineering/evidence/ui-rebuild/README.md#autonomous-local-ui-goal--2-december-2026). [Full catalogue and integration mapping](web-design-coverage.md#local-runtime-and-integration-readiness--2-december-2026) distinguishes actual local controls from unfinished pages. Real Auth/API/database access, final visual fidelity and complete platform/domain safety remain open. Earlier paused/blocked and proposed typography/icon paragraphs are dated history; the [single checklist](../product/implementation-checklist.md) owns current execution.

### Historical Implementation Checkpoint — Shared Visual Foundation

Following Jayant’s explicit instruction to execute, the first shared correction is implemented locally. [Current visual report](../engineering/design-qa.md), [source-left/built-right](../engineering/evidence/shell/shared-shell-comparison.png), [font proof](../engineering/evidence/shell/font-comparison.jpg). Inter Variable4.1 is selected/self-hosted, not identified as the original raster font. Central metadata uses Title Case; shared header holds one H1/search; shared UiIcon owns physical size/stroke; app icons have one semantic map; sidebar and login use the source-backed entry wordmark. Existing login composition is retained, now using the shared face/heading casing. No right utilities, subtitles, repeated role line or editable-default controls were restored.

VIS01–VIS06 have bounded local evidence. VIS07 covers keyboard, current scope and390px overflow, not comprehensive zoom/language/accessibility certification. VIS08 technical checks pass independently of visual proof. Earlier Open rows below are the pre-implementation plan, not a second current queue. Exact original typeface remains unknown. Patient Directory is still Coming Soon.

### Source precedence and evidence

1. Latest explicit user changes below override older pixels.
2. [Refined entry/setup board](assets/web-design/entry-and-setup-refined.png) owns login composition; it supersedes the login panels in remaining-01 and remaining-02. The centred login was accepted in chat; do not replace it with a split marketing layout.
3. [Patient-access board](assets/web-design/patient-access.png) owns My Day/header/sidebar visual direction and the next patient screens. Other existing boards own their respective pages.
4. [Current source/built comparison](../engineering/evidence/shell/header-before-comparison.png) is the captured **before** state, not proof of a match. Original My Day panel: crop x29/y51, 792×378 from 1672×941. Comparison normalises it to 1280×611 and adds 109px white bottom canvas; implementation is 1280×720. Do not mistake that added canvas or removed utility column for a spacing defect.
5. [Current full-width built screen](../engineering/evidence/shell/my-day-no-utilities.jpg) records the later removed-utilities state. It is an implementation screenshot, not a finalised design image.

Reference state should use the same organisation, clinic, records, selection and display date where meaningful. Current fixture defaults to Jaipur Clinic while the source depicts Jaipur Hospital; counts and available modules will differ unless scope is deliberately aligned. Do not equate a source drawing with clinical/access/financial policy.

### Confirmed user changes to preserve

| Area | Current decision |
| --- | --- |
| Login | Retain accepted centred layout; keep fake credentials behind it for now, with no demo/test/preview labels in normal UI |
| Primary context | Login directly to assigned primary organisation/clinic; sidebar switches remain temporary; editable-default controls are deferred |
| User control | Bottom-left sidebar footer; no top-right avatar; no repeated Doctor/role line; menu fits sidebar bounds |
| Right utilities | Notes, Files and Assistance are deferred and must not render |
| Copy | No unnecessary subtitles, implementation commentary, repeated headings or repeated row-state text; preserve necessary labels, record identity, errors and meaningful states |
| Header | Include the current page title and the search control shown in the finalised design |
| Capitalisation | First letter of every word in page/navigation headings is capitalised: My Day, My Work, Patient Directory, Results To Review; preserve established acronyms such as ICD, CPT and AI |
| Delivery | Web UI and fake data first; no real Auth claims, hosted changes or new migrations from this visual work |

### Audit findings: not yet resolved

| ID | Severity / surface | Actual implementation | Required correction / proof |
| --- | --- | --- | --- |
| VF01 | P1 — header layout | Shared header is nearly empty: no search control or current page title | Reconcile central title/breadcrumb owner and search layout with the source. Show the title once in the intended hierarchy; do not introduce another repeated large heading. Verify My Day and a nested page |
| VF02 | P1 — typography identity | Shared stylesheet explicitly uses Arial, sans-serif; no approved font asset or font metadata from the images | Compare a limited font proof against the source, choose and record one explicit family/asset/version, then apply it centrally. Do not call a guessed font the original generated font |
| VF03 | P2 — type scale/weight | App CSS has many overlapping rem/px declarations, weights 500/600/650/700 and late selector overrides; physical output varies by component | Consolidate the proposed role scale below; one owner for each size/weight/line-height. Verify actual computed values and wrapping, not just source declarations |
| VF04 | P2 — icons | Lucide is installed, but icon symbol, CSS size, component defaults and perceived stroke are not governed by one role map | Use one icon family, a finite symbol map and explicit optical sizes/strokes; compare every visible shell icon and hidden account/menu controls |
| VF05 | P2 — brand asset/scale | Shell still uses the older small My Day wordmark crop while login uses the sharper entry-board crop | Establish one source-backed brand asset and display dimensions. Never replace the leaf with a handmade SVG/shape or stretch a low-resolution crop |
| VF06 | P2 — heading case | Central metadata still contains My day, My work, Patient directory and other sentence-case titles | Apply Title Case at the metadata owner, including document title/sidebar/header and navigation-related action references. Do not transform patient names or arbitrary clinical content |
| VF07 | P2 — vertical rhythm | Current full-width page deliberately removes subtitles/utility pane, but spacing has accumulated corrective overrides rather than a single reconciled layout | Re-measure header/content/summary/timeline after applying the user's overrides; remove obsolete CSS rather than stacking another patch |
| VF08 | P2 — verification honesty | Prior reports marked scoped visual passes while obvious shell differences remained | Current visual result is blocked until the matrix below is witnessed. Build/unit/link checks do not prove design fidelity |

### Typography specification: proposed, not yet applied

The generated boards contain rasterised text, not embedded font metadata. **Exact source font family is unknown.** Current Arial is an implementation fact, not an accepted design choice. First candidate: Inter, because it is designed for screen UI and offers explicit weight control; this is a proposal to compare, not a claim that the images use Inter. If its glyphs/widths do not match sufficiently, compare one alternative before committing a font choice. Do not cycle through unrelated typefaces or keep OS-dependent font selection implicit.

Official evidence: [Inter project](https://rsms.me/work/inter/), [web/variable font distribution](https://rsms.me/inter/download/) and [licence/source](https://github.com/rsms/inter). No font is installed by this document. Production font delivery should use a pinned, licensed local asset or the selected framework's managed font build path; no runtime third-party font fetch merely to render healthcare screens.

| Text role | Proposed size / line-height | Weight | Use / limit |
| --- | --- | --- | --- |
| Shared header page title | 16 / 24px | 600 | Current page title, once; source header is compact |
| Standalone entry heading | 28 / 34px | 700 | Preserve accepted Welcome Back composition; capitalisation update is separate from changing its layout |
| Section heading, when needed | 16 / 24px | 600 | Only adds genuine structure; no decorative subtitles |
| Sidebar group / main navigation | 14 / 20px | 600 | Active state changes colour/surface, not arbitrary font family/size |
| Nested navigation | 14 / 20px | 500 | Same baseline and horizontal rhythm |
| Patient/primary row name | 16 / 22px | 600 | Do not mechanically Title Case person data |
| Body / form label / controls | 14 / 20px | 400 / 500 / 500 | Explicit role, not inherited by accident |
| Record reference / chip / supporting value | 12 / 18px minimum | 400 / 500 | No tiny 10px status labels; retain full accessible value when truncated |
| Summary number | 28 / 34px | 700 | Optional tabular figures; not a new metrics definition |
| Monetary/count columns | 14 / 20px | 400–600 by role | Tabular figures for alignment, never for patient names |

Use a small shared role scale, preferably rem equivalents with text zoom intact. Avoid using 650 with a static font that has no corresponding face and relying on synthesized weight. Test real glyph strings: My Day, Patient Directory, Welcome Back, RVP-PAT-00000041, 10:30 AM, ₹1,250.00, and long person/facility names. Explicitly verify required Indian-language fallback before claiming language coverage; Latin Inter coverage alone does not establish it.

Proposed ownership: family/font loading at the app root with shared semantic font tokens in `packages/web/ui`; page composition consumes those roles. No page-local font-family declarations, duplicated font downloads or per-page letter-spacing guesses. Do not create empty abstraction packages.

### Icon specification: proposed, not yet applied

Use **Lucide React**, already selected in the consumed dependency catalogue, for standard UI icons. This does not prove the generated images used Lucide. The original bitmap includes imperfect/inconsistent symbols; match the intended shape, density and optical weight without hand tracing it. [Official React properties](https://lucide.dev/guide/react/getting-started) document default size 24 and strokeWidth 2; [stroke behaviour](https://lucide.dev/guide/react/basics/stroke-width) explains relative scaling. A CSS-shrunk 24-unit icon is not necessarily a 2px rendered stroke.

| Role | Proposed physical size | Proposed stroke | Rule |
| --- | --- | --- | --- |
| Sidebar group, search, form/toolbar icon | 16px | 1.75px | Align optically to 20px text line; standardise rendered stroke |
| Chevron / nested disclosure | 14px | 1.75px | Same family and baseline; 90° rotation for expanded state |
| Alert / selection emphasis | 20px | 1.75px | Semantic use, not decorative scaling |
| Icon-only control | 16px icon; at least 32px button | 1.75px | Visible focus and accessible label; narrow targets should remain usable |
| Brand leaf / wordmark | Source asset, not Lucide | Not applicable | Do not approximate branding with icons or CSS |

When implemented, pass explicit size/stroke semantics consistently, including `absoluteStrokeWidth` where a fixed rendered stroke is chosen. Do not set an icon's size prop to one value and override it through arbitrary CSS elsewhere. Keep this default stable for normal/hover/selected states; fill colour must not silently change icon family or stroke.

| Meaning | Current Lucide symbol | Documented plan |
| --- | --- | --- |
| My Day / appointments | CalendarDays | Retain subject to close visual check |
| Patients | Users | Retain; compare source group silhouette |
| Clinical | Stethoscope | Retain; align apparent stroke with neighbouring icons |
| Hospital | BedDouble | Retain for enabled hospital scope only |
| Diagnostics | FlaskConical | Retain |
| Pharmacy | Pill | Retain |
| Finance | Wallet | Provisional symbol; compare intended source glyph rather than assuming a match |
| Records | Files | Catalogue extension not pictured in the original My Day panel; keep explicit provisional status |
| Operations | ContactRound | Provisional: exact source symbol not verified; select once after icon proof |
| Reports | ChartNoAxesCombined | Compare source chart silhouette |
| Directories | BookOpen | Catalogue extension; meaning/symbol needs explicit review |
| Administration | Settings | Retain |
| Organisation / clinic selector | Building2 / MapPin | Retain, same physical size/stroke as toolbar icons |
| Search / disclosure | Search / ChevronRight | Search is missing in built header; disclosure exists |
| Account / sign-out | Initials / ChevronUp / Mail / LogOut | Preserve current sidebar placement and no role subtitle |
| Row actions / open | MoreHorizontal / ArrowUpRight | Consistent 16px role, named icon button |
| Time / timeline | Clock3 / Circle / CircleDot | Do not present a decorative clock as live source data |

Meaning-to-icon map belongs with central app/navigation metadata; shared UI primitives own rendering rules, not business semantics. Static named imports retain normal tree-shaking; no new icon library, dynamic entire-library payload, emoji or handcrafted icon substitutes.

### Layout, colours and copy contract

| Surface | Target / provenance | Current limitation |
| --- | --- | --- |
| Sidebar | Approximately 216px open width, consistent small insets, compact selector rows, active sage surface | Different permitted module sets naturally change rows; source image is not the entire platform catalogue |
| Sidebar account | Upward menu, trigger-aligned width contained by sidebar; no role line | Preserve measured fit; do not reintroduce reference's wider minimum |
| Header | Approximately 56px high; current page title left, search field right; no top-right user avatar | Search is not implemented yet; source does not specify its complete result/keyboard contract |
| Main area | Uses available width with right tools absent, approximately 24px desktop content inset | Exact row/timeline rhythm must be checked after header correction |
| Task rows | Compact approximately 54–58px working range; aligned time/name/status/actions | Measure actual wrapped/long-text state, not only a short name |
| Controls | Consistent 32/36/40px roles, 6–8px radius by role | Do not inherit different arbitrary component variants without checking source |
| Colours | Warm near-white, charcoal type, olive action, sage selection, muted amber/peach states | Current primary #666a27 differs from entry action #607611; reconcile measured surfaces into shared tokens before another palette change |
| Borders/shadows | Quiet thin borders, restrained popover shadow | Generated raster texture is not a CSS gradient requirement |
| Copy | Title Case headings and short action labels; no explanatory implementation text | Keep meaningful errors/required input labels; never hide failure to make a screenshot cleaner |

The source has both a compact header title and a large content title. The user's later request removes unnecessary repeated headings: proposed implementation has **one visible page heading in the header**, not both. Document this intentional deviation in the comparison instead of claiming pixel identity. Standalone login retains its accepted content heading. Do not add a notification bell merely because the source has one until its required state/behaviour is specified.

Search contract must be bounded before implementation: decide which fixture results are supported, selected organisation/clinic scope, keyboard open/escape/selection, empty/no-match state and result navigation. A decorative unbound input is not a working global patient search. Do not pretend database search, actual patient permission filtering or backend indexing exists in the current fake UI. This is a design dependency, not permission to invent another page.

### Required self-audit and execution order

1. Freeze this source/override list; no other pages while the current shell is unresolved.
2. Make a small typography/icon proof at the same scale as the source, using the actual pinned font assets when selected. Record the chosen face/version/weights, glyph differences and icon optical settings. This is comparison work, not another design direction.
3. Implement only agreed shared typography/icon/header/branding corrections, centrally. Consolidate obsolete CSS overrides instead of appending more conflicting rules.
4. Capture source and actual rendered app at aligned CSS dimensions/density and the same scope/state. Put them in **one** comparison image; never label a generated concept as the implementation.
5. Inspect full view **and** enlarged header, sidebar, row/chips and account-menu crops. Check fonts, size/weight/line-height, icon symbol/stroke, alignment, wrapping, colours and assets. Record every remaining visible difference and whether it is a user override, source limitation, blocker or minor polish.
6. Exercise search, navigation, selector scope changes, keyboard focus, icon-rail menu and narrow layout. Verify one page heading per workspace screen and title consistency across browser/sidebar/header. No utility tools or user-default controls.
7. Only mark a bounded visual result passed when no actionable P0/P1/P2 remains. Unknown exact font prevents an exact-font-match claim. Build/lint/tests are independent checks and must not substitute for screenshots.
8. Show Jayant source-left / built-right before advancing to another screen. Preserve the latest accepted login; do not reset completed work or modify the database for visual corrections.

| Proof ID | Required evidence | Current state |
| --- | --- | --- |
| VIS01 | Original source + latest user overrides + actual screenshot, named correctly | Documented here; before capture available |
| VIS02 | Chosen font asset/version/weights + same-text visual proof | Open; Arial is not accepted as a match |
| VIS03 | Complete shell icon map + physical size/stroke + visual proof | Proposed above; not applied/verified |
| VIS04 | Header title/search and one-heading rule | Open; missing controls visible in before image |
| VIS05 | Title Case across central metadata / browser / sidebar / header | Open; no runtime text changed in this documentation increment |
| VIS06 | Sidebar/brand/row/colour/spacing full and focused comparison | Open; several differences remain |
| VIS07 | Keyboard, long text, narrow/zoom and current-scope behaviour | Re-run after corrections; previous proof is historical |
| VIS08 | Build/type/lint checks plus truthful visual report | Static document validation only in this increment; current visual result blocked |

**Stop point:** documentation prepared first as requested. No new font installation, icon change, header/search implementation or further UI correction is authorised by the existence of this document alone. Continue only within Jayant's actual next instruction and the documented order, without treating this plan as approval of every proposed numeric token.

## Goal and boundary

**Sign in → choose permitted clinic → find or register a patient → arrange an appointment or record a walk-in → check in → route to the appropriate queue → doctor starts consultation → manual note, with optional assistance → save → review and sign the exact note version.**

Supporting paths include appointment change/cancellation, attendance detail, unsigned draft recovery, signed detail and addendum. Billing, prescribing, ordering investigations, patient self-service, mobile and specialty-specific capture are not enabled by completing this slice. They retain their existing domain/page owners.

Prerequisites: commissioned operator and real local test identities, facility/site/service definitions, published option versions, applicable reception and clinical duties, actual clinical scope and a working session verifier. Setup admin is not automatically a doctor. Use isolated fictional fixtures later; no invented hosted Auth UUIDs. Follow the existing [bootstrap](../platform/access/initial-bootstrap-contract.md), [access](../platform/access/initial-enforcement-contract.md), [API](../architecture/execution/api-contract.md) and [SSO](../architecture/execution/sso-and-client-sessions.md) owners.

## Connected fictional case

This is an illustrative future local test, not observed activity. Date: **Tuesday 1 December 2026**, clinic timezone `Asia/Kolkata`; display `01 Dec 2026`, 12-hour time with zone context. Locale-sensitive numeric source dates remain source text until interpreted; civil dates do not become midnight instants.

| Time IST | Action | Record and handoff |
| --- | --- | --- |
| 09:00 | Ritu, with registration/scheduling duties for Jaipur Clinic, signs in and selects that permitted site | Verified identity/session → actor → current context; no patient data before successful scope resolution |
| 09:05 | Search by local name/public ID finds no confirmed existing match; register Asha Sharma | Local patient reference `SVR-PAT-00000041` is a fixture expectation only, not client-chosen. DOB unknown; reported age 34 years as of 01 Dec 2026. No government ID or phone is mandatory |
| 09:10 | Confirm consultation for 10:15 with Dr Neha Rao using the clinic's offered session | Appointment references the same patient/service/session. No charge, consultation or actual attendance created by booking |
| 10:08 | Asha arrives; Ritu records check-in and routes her to the consultation queue | Attendance actual start `2026-12-01T04:38:00Z`; appointment association retained. Entry to a queue is separately attributable |
| 10:12 | Dr Rao opens her authorised work and starts the actual consultation | Clinical contact references the same patient and attendance; actual clinician participation, facility/site and clinical scope checked |
| 10:16 | Doctor types presenting concern/history; examination, assessment and plan remain for the doctor to record | Unsigned note version; no invented findings or “none” from missing information |
| 10:23 | Doctor reviews the currently saved content and signs | Exact immutable note version plus local attestation and actual signer participation; no automatic report release, visit closure, billing handoff or patient message |

**Walk-in branch:** skip the appointment, find/register the same local patient as appropriate, then create an attendance and routing entry without a fake booking. New/returning and booked/walk-in are independent. Repeat arrival after a genuine departure is not automatically a duplicate. Missing phone, DOB or payer evidence does not impose a universal care block.

## Page composition and navigation

Retain the [finalised direction](web-design-coverage.md#finalised-direction-1-december-2026). One shared light shell, scoped organisation/site selectors in the sidebar, central metadata for page/path/title/breadcrumb/display-capability, right utility rail and contextual record links. No page owns another domain's facts merely because it displays a summary.

Unauthenticated login/MFA/recovery has **no** patient navigation, organisation grant list, global application search or account avatar. Context selection shows only actual permitted choices. Leaving a dirty page offers stay/discard before context switch; successful switch discards old selections, previews and scoped responses. Late old-context responses must not populate the new context.

Registered API keys and UX duties below are distinct namespaces. Existing `care.*` operation capabilities and the earlier descriptive `patient.registration.*`/`clinical.note.*` duty names use the explicit G10 crosswalk in the canonical manual contract; string similarity is not authorisation. No hardcoded production role names are selected.

## Exact page/API/record bindings

Use the existing proposed paths below; a sign-review dialog is part of `clinical.edit`, not a new route. Public references resolve server-side; never expose internal UUIDs. Every action still validates current actor/site/resource/fields/relationships/effects. Record names are developer traceability, not labels to show staff.

| Existing page key / route | Current query or action keys | Record owners | Binding status |
| --- | --- | --- | --- |
| `access.login`<br>`/login` | `auth.sign_in`<br>`auth.sign_out`<br>`auth.password_recovery.request`<br>`auth.callback`<br>`auth.password_recovery.finish`<br>`auth.mfa.challenge`<br>`auth.mfa.verify`<br>`auth.mfa.factors`<br>`auth.mfa.enrol` |  | G01 |
| `access.context`<br>`/context` | `auth.contexts`<br>`auth.context.select` |  | G01 |
| `patient.list`<br>`/patients` | `c05.search` | `patient.patient_records` | G02 |
| `patient.new`<br>`/patients/new` | `c05.search`<br>`c05.registration.create`<br>`c05.contact.record`<br>`c05.address.record` | `patient.patient_records`<br>`patient.patient_particulars`<br>`patient.patient_related_persons`<br>`patient.registration_revisions`<br>`identity.contact_points`<br>`identity.contact_uses`<br>`identity.address_sources`<br>`identity.address_uses` | G03 |
| `patient.detail`<br>`/patients/{patient}/detail` | `c05.detail` | `patient.patient_records` | G02 |
| `schedule.calendar`<br>`/appointments` | `c06.search`<br>`c06.availability` | `scheduling.appointments` | G04 |
| `schedule.new`<br>`/appointments/new` | `c06.search`<br>`c06.availability`<br>`c06.requests_search`<br>`c06.request_detail`<br>`c06.appointment.request`<br>`c06.appointment.confirm` | `scheduling.appointment_requests`<br>`scheduling.appointment_date_preferences`<br>`scheduling.appointments`<br>`scheduling.appointment_session_links` | G04, G07 |
| `schedule.detail`<br>`/appointments/{appointment}/detail` | `c06.detail` | `scheduling.appointments` | G04 |
| `schedule.change`<br>`/appointments/{appointment}/edit` | `c06.detail`<br>`c06.appointment.reschedule`<br>`c06.appointment.cancel` | `scheduling.appointments`<br>`scheduling.booking_changes` | G04, G07 |
| `schedule.arrivals`<br>`/arrivals` | `c07.search`<br>`c07.queue_search`<br>`c07.queue_detail`<br>`c07.attendance.register`<br>`c07.queue.enter`<br>`c07.queue.call`<br>`c07.queue.redirect` | `scheduling.attendances`<br>`scheduling.appointment_attendance_links`<br>`scheduling.queue_entries`<br>`scheduling.queue_events` | G05, G07 |
| `schedule.attendance`<br>`/attendances/{attendance}/detail` | `c07.detail`<br>`c07.queue_search`<br>`c07.attendance.register`<br>`c07.attendance.record_departure` | `scheduling.attendances` | G05 |
| `clinical.work`<br>`/clinical/consultations` | `c09.search`<br>`c07.queue_search`<br>`c09.consultation.start` | `clinical.clinical_contacts`<br>`clinical.clinical_participations` | G06, G07 |
| `clinical.edit`<br>`/clinical/consultations/{consultation}/edit` | `c09.detail`<br>`c09.note_detail`<br>`c09.note_history`<br>`c09.note.draft`<br>`c09.note.sign` | `clinical.clinical_contacts`<br>`clinical.note_versions`<br>`clinical.attestations`<br>`clinical.clinical_participations` | G06, G08 |
| `clinical.detail`<br>`/clinical/consultations/{consultation}/detail` | `c09.detail`<br>`c09.note_detail`<br>`c09.note_history` | `clinical.clinical_contacts`<br>`clinical.note_versions`<br>`clinical.attestations` | G06 |
| `clinical.amend`<br>`/clinical/consultations/{consultation}/addendum` | `c09.detail`<br>`c09.note_detail`<br>`c09.note_history`<br>`c09.note.addendum`<br>`c09.note.sign` | `clinical.note_versions`<br>`clinical.attestations` | G06, G08 |

The exact current HTTP method/path/capability for each registered action is in the [execution catalogue](../architecture/execution/catalogue.md) and [registry](../architecture/execution/registry.json). The table does not imply those HTTP routes are running. `schedule.attendance` is not permission to overwrite arrival: correction semantics require the domain-specific source/history contract, never a generic patch.

## 1. Entry and working context

| Control | Requirement and behaviour | Authority / result |
| --- | --- | --- |
| Email and password | Required only for the selected password protocol; normal labelled inputs, password reveal, no credentials in URL/logs. Protocol errors do not enumerate accounts | Existing `auth.sign_in`; recovery/MFA payloads are selected under G01; live session/provider proof remains |
| Recovery/MFA | Present only supported configured methods; expired/invalid/retry/cancel paths. Authenticator OTP is not a resend-SMS flow; no fake supported recovery capability | Supported provider protocol; no grants from metadata |
| Return destination | Server-owned registered/validated destination; never an arbitrary user-controlled URL | Re-evaluate target access after successful login |
| Organisation and site | Required for this local operational flow; choices come from current complete grant paths, not directory search or name matching. Single permitted option may be preselected visibly | Typed `auth.contexts` / `auth.context.select` boundary under G01; actual session proof pending |
| Working purpose | Show only when an actual permitted capacity choice is relevant; not a role impersonation menu | Context selection cannot extend grants |
| Continue / sign out | Continue resolves current context; deny safely if authority changed. Sign-out uses actual app/session semantics | No chart before context; no universal global logout claim |

Error paths: incorrect credential, expired challenge, failed verification, authenticated but no permitted scope, provider unavailable, safe re-login and denied direct return. Do not show another site's existence to explain a denial. Setup/recovery does not bootstrap clinical signing rights.

## 2. Find or register a patient

### Search and summary

Default first column **Patient ID**, then recorded name or identity description; use only the permitted current projection. The reconciled server query supports public ID/name and separately permitted exact contact lookup; reported age, last attendance and contact summaries use typed, field-restricted projections under G02. Client-side population joins are not allowed. Entering a search does not select or merge a person. Show no results separately from unavailable search; on failure do not claim “no patient exists.”

Proposed page-size default 25, choices 10/25/50 within the existing API cap; these are governed user/page preferences, not hardcoded permission or database state. Page reset on filter/context change; current list mode uses one registered sort direction and exact filtered count only when authorised and supported. No grouping is offered until its query/count semantics exist. Advanced filters/columns must hide unsupported or restricted fields, not pretend they work.

Patient summary opens only independently permitted identity, appointment, clinical and financial projections. Missing clinical/finance permission omits those sections without leaking names/counts. Full narrative is not granted by registration duties.

### Registration fields and save rules

R = required under the exact operation/child condition; C = conditional; O = optional. Fields omitted by authority are not returned as hidden placeholders or silently submitted. Detailed type/condition references are in the appendix and binding snapshot.

| Staff control | Exact wire/profile owner | UI requiredness and validation |
| --- | --- | --- |
| Issuing facility | `patient.patient_records.issuing_facility_ref` | R; derived from permitted working context and displayed. Client cannot switch to an ungranted facility |
| Recorded full name | `recorded_name` | C; required if known. Do not force given/family-name split or invent a name |
| Unknown identity description | `identity_description` | C when name unknown; deliberate descriptive context, not fabricated national/local identifier |
| DOB | `date_of_birth` | O in this flow; real calendar date if supplied. Unknown remains null; don't derive DOB from age |
| Reported age / unit | `reported_age_value`, `reported_age_unit_code` | O as a group; if value supplied, unit and as-of date or actual uncertainty/source statement are C. Nonnegative meaningful quantity; code from published family |
| Age as of / source | `age_as_of_date`, `age_source_text` | Require actual as-of date or source statement when age supplied. No age supplied means all may be null |
| Preferred name / language | `patient.patient_particulars.preferred_name`, `preferred_language_text` | O; preserve reported spelling; no automatic translation as a fact |
| Sex and gender source particulars | `source_sex_text`, `source_gender_text` | O and separate meanings; no default selection or mandatory male/female enum inferred from images |
| Communication assistance | `communication_assistance_note` | O, purpose-limited and restricted as appropriate |
| Phone/email and use | `identity.contact_points` and `identity.contact_uses` | O section; when a row is added, channel/value/use-purpose R. Shared contact does not establish identity, household access or messaging permission; patient-targeted writer `c05.contact.record` under G03 |
| Address | `identity.address_sources` and `identity.address_uses` | O section; accept actual partial/original text and uncertainty. Country/postcode do not auto-prove address. Row-use/subject association must be explicit; G03 |
| Related person | `patient.patient_related_persons` | O rows; known person reference or source label, purpose R, stated relationship/limits optional. Emergency contact/booker/guardian claim/payer not interchangeable; no automatic representation |
| Existing source reference | `local_reference` plus `reference_kind`; issuer context retained | O; use actual source value if supplied, not system `public_id`. Kind required with the value |
| Documents | Existing C42/file owner | O; upload/scan/link/review distinct. Never require national ID or a document just to register |

Creation may use a provisional local patient without a global `identity.persons` row. Creation returns the allocated public reference only after atomic patient/revision/context material succeeds. Six common columns, numbering and internal state are server-owned. Disputed identity goes to the existing review page; no auto-merge or downstream chart rewrite.

**Save behaviour:** until an explicit draft-patient command is defined, the registration page offers **Register patient** and **Cancel**, not a misleading server “Save draft” button. Unsaved local form state is not a created patient. An idempotency key belongs to one intended registration attempt; corrected input gets a newly valid attempt under the operation contract. A double click/retry after success reopens the same result. Do not deduplicate every same-name patient or collapse a later genuine registration into an earlier one.

On existing-match selection return to the caller with that exact permitted patient reference. On new registration open patient summary with **Arrange appointment** and **Record arrival** actions as allowed. If required side effects fail, do not show a successful registration with lost required child data; optional follow-on attachment failure is clearly recoverable.

## 3. Appointment or walk-in

| Control / decision | Canonical mapping | Selected UI behaviour |
| --- | --- | --- |
| Patient | `patient_record_ref`, local-linked subject | R for this inbuilt flow; chosen from permitted local patient lookup |
| Requested service/channel | Request `requested_service`, `request_channel_code`; preference children | R for request creation; requester name only if actually supplied; requested date is a preference, not a reservation |
| Requested dates | `appointment_date_preferences.preference_rank`, `preferred_date`, `preference_note` | Optional rows, rank/date R per row; reject duplicate ranks in one request. Don't require all three preferences |
| Agreed service / clinician | Appointment `scheduled_service_offer_ref`, `scheduled_person_ref`; session-link child | Service/session required for locally bookable confirmation; clinician only when actually agreed. Requested clinician differs from actual clinician |
| Confirmed timing | `scheduled_start_at`, optional end; local date/session alternatives | Exact locally arranged slot uses actual timezone/session date; end cannot precede start. Source-only/partial external timing remains supported in its separate source path, not a fabricated exact calendar slot |
| Session association | `appointment_session_links.service_session_ref`, `association_basis`, `intended_scope_note` | Parent ref fixed by transaction; R when session-link child created. Slot/capacity/service/site checked at confirm |
| Change/cancel | `booking_changes` and existing reschedule/cancel commands | Preserve original timing, actual change reason/source and revision. Reason required only under applicable actual rule; no arbitrary universal cancel period |

Primary buttons: **Save request** for preferences only, or **Confirm appointment** for an agreed local offering. No fake unpaid bill or consultation created on confirmation. A failed capacity/version check keeps entered values and offers current alternatives; no unreviewed automatic doctor/site/time substitution.

Rescheduling must write the change history and effective appointment timing consistently; recording only a `booking_changes` row while leaving the old live slot is insufficient (G04). Cancellation preserves the record/history and is distinct from not attended. Missing arrival is not proof of no-show; the actual closure/attendance evidence must support any such option.

Direct walk-in starts from **Record arrival**, bypasses booking creation entirely. Existing appointment route offers **Check in** only when no matching active attendance association exists; once checked in show **Open attendance**, not Check in again.

## 4. Check-in, routing and doctor worklist

| Control | Exact owner | Requiredness / result |
| --- | --- | --- |
| Actual patient/facility/site | Attendance patient/facility/site refs | Patient and facility R in this local slice; chosen active site retained. Known source-only records are a separate intake path |
| Actual arrival time | Event kind/start/zone, optional `check_in_at` | Actual known instant for counter action; distinguish staff check-in entry from earlier reported physical arrival. Default current time must be confirmed, not relabel an unknown historic time |
| Entry route | `entry_route_code` | R, published choice for actual booked/walk-in context; no magic free string |
| Appointment association | `appointment_attendance_links` refs/basis/result | C only when a real appointment is associated; never fabricate for walk-in |
| Destination queue | `queue_entries.queue_ref`, `attendance_ref` | R when queue entry is made, from permitted configured queues. Counter queue and clinical queue remain distinct |
| Token / routing note | `token_reference`, routing/event context | Optional known token, or allocated by the configured queue owner; do not use it as patient ID or infer clinical priority |
| Call / redirect | Existing queue commands and `queue_events` | Separately authorised events; preserve previous/destination queue and actual event time |

**Selected recovery model:** attendance creation and queue entry remain two explicit attributable commands. If arrival succeeds but routing fails, show **Checked in — routing needed**, keep the attendance reference and offer retry on that attendance. Do not call the whole check-in failed or create another attendance on retry. Queue setup/creation is never a reception side effect. The reconciled catalogue removes that child and requires the separate `c07.queue.configure` action (G05).

Doctor worklist shows only relevant permitted work, with actual attendance, appointment time where known, queue/destination, and source context. **Start consultation** checks current clinical work/scope and creates or returns the intended clinical contact plus participation. A concurrent second attempt receives the current result/conflict; no unconditional “one contact per patient per day” rule. A doctor covering a colleague is the actual participant, not a rewrite of the booked doctor.

## 5. Manual consultation, optional assistance and signing

### Editor contract

The normal editor is a complete manual note, with contextual patient history/documents only when permitted. **Dictate**, **Record conversation**, **Attach document** and **Assistance** are optional. Selecting none leaves save/sign fully usable. No Capture → AI review → Sign gate applies to the manual path.

The existing note input contains required `note_kind` and **`body_text`**. For this first slice, the editor uses visible headings **Presenting concern, History, Examination, Assessment, Plan** within one versioned text document. These are presentation sections, **not five invented database columns or a new generic clinical JSON structure**. Preserve user text/order; do not parse prose into diagnoses/findings/medicines automatically. Other structured clinical records retain their own owners.

| Value | Field/record | Rule |
| --- | --- | --- |
| Patient and contact | `patient_record_ref`, `contact_ref`, local-linked subject | Fixed from authorised opened consultation for local capture, not optional in this UI because the profile also supports outside-history cases |
| Actual clinician/author | `clinical_participations`; note physical `author_participation_id` | Resolve actual author/recorder/actor separately; server validates current assignment/scope. Not an editable signer-name box |
| Note kind | `note_kind` plus published version | Selected applicable note template/kind; fixed/prefilled only from a published version |
| Body | `body_text` | Meaningful nonempty content to persist; don't insert 'normal', 'none' or a diagnosis to satisfy requiredness |
| Authorship/event time | `authored_at` and clinical-contact event fields | Preserve actual time; source event and database entry times remain separate. Timezone explicit |
| Previous version | `previous_version_ref` and expected versions | Resolve exact revision; do not overwrite sealed/signed material |
| Attachments | Evidence/contact/assessment links as applicable | Exact source version and permitted purpose; upload receipt does not equal clinical review |

**Save draft:** explicit server save with expected version/idempotency. Show Saved only after confirmation; Saving/Error/Unsaved distinct. No promise of autosave until the exact debounce/conflict/retry contract is built. No patient data in URL, logs or ordinary browser local storage; safe draft recovery after re-login requires a reviewed scoped mechanism, not an assumed persistent browser cache.

**Sign review:** from current editor, save and review the exact resulting version before signing. Show patient, author, content/version and relevant missing-information indicators. No universally required exam/diagnosis/plan or complete allergy review is invented here; enforce an actually published applicable completion policy only. Staff cannot self-assert a medical privilege. Sign creates an attestation of that exact version with actual signer participation and current authority. Sign failure leaves the draft usable, no optimistic Signed label. Retry returns the original committed attestation result when appropriate.

Signed detail is read-only for that version. Correction creates an attributable addendum/revision linking the original, with actual source/time/reason as applicable; no unlock-and-edit of signed body. Signing does **not** mean billing-ready, submitted, discharged, claim filed, report released, attendance departed or message sent.

### Optional AI and file subflow

- User chooses exact permitted source(s), purpose and action. Recording requires the configured permission basis, an explicit start and visible pause/finish; session or patient switch cannot silently continue recording into another subject.
- Audio/file capture, upload, scan, transcription, generation, suggestion review, accepted text and signature are separate states. If a stage fails, preserve recoverable source and manual work; retry the failed stage without creating another note or silently running a billable external action twice.
- Suggested text stays outside saved note until selected. Show source passage/time/page and uncertainty; allow individual insert/edit/dismiss. When manual content or source version changes, mark stale and re-evaluate, not automatic replace.
- Accepting text does not confirm its truth or sign it. Speaker labels, translations and extraction interpretations remain reviewable; no numeric confidence threshold turns content into an approved clinical fact.
- The C50 generic automation/proposal contract does not yet fully specify audio/language/consent/model/source retention or the proposal-to-note edit. G09 must close before AI activation. Keep the manual first flow independently buildable.

## Semantic state and transition matrix

These are **selected staff-facing meanings**, not new hardcoded enums or direct state updates. The domain command derives state from underlying events/versions and maps it through published options; exact code/version bindings are selected in the canonical G07 contract; publication/runtime proof remains.

| Work | Staff-facing meaning | Allowed next action / evidence | What it does not imply |
| --- | --- | --- | --- |
| Registration | Saved / identity clarification needed | Open patient; separately request/decide administrative correction | Global identity verified, merged or represented |
| Appointment request | Requested / clarification needed | Arrange a real offering, decline or seek actual information | Confirmed booking |
| Appointment | Confirmed / changed / cancelled | Check in if actually arrived, reschedule/cancel under current state | Clinical completion or no-show from missing arrival |
| Attendance | Checked in / routing needed / routed | Enter/retry/redirect queue; record actual departure separately | Consultation started or money due |
| Queue | Waiting / called / redirected | Exact authorised queue event; clinician can start actual work | Clinical severity or treatment priority from a colour |
| Consultation | Started; note absent / unsigned draft / signed note available | Draft, save, sign, addendum as permitted | One global visit status or automatic clinical closure |
| Note | Unsaved / saving / saved draft / conflict / signed version | Save exact revision, compare conflict, sign exact saved version | Signed content mutable or shared externally |
| Optional AI | Not requested / processing / needs review / failed / stale / selected text applied | Retry, inspect source, select/dismiss proposals | Accepted clinical fact, completed review or signature |

On every transition, retain the actual actor, domain owner, source/version, reason when applicable and effect result in the existing action/history model. Do not add one universal queue, owner or status column merely to make the UI simpler.

## State specification by surface

All pages also inherit the [U/L/F/R/D/A/P/T/M/X obligations](web-design-coverage.md#state-profiles). The following is the selected response behaviour; it is not a witnessed browser pass.

| Situation | Selected UI response | Safe next step |
| --- | --- | --- |
| Initial load | Stable shell/skeleton without prior patient's content; postpone protected details until context resolves | Retry failure without stale fallback |
| Empty / no matches | Distinguish no records from no filtered matches; retain authorised filters | Register patient only if permitted; reset filters |
| Unsupported filter/column | Not offered as a working control; never fetch a whole population for client filtering | Close exact query projection gap first |
| Restricted direct record | Safe unavailable/not-found response without sensitive title/count/existence leak | Return to authorised work |
| Session expires | Reauthenticate with safe return; no signed result or successful mutation assumed | Reverify context/current authority before recovery |
| Dirty navigation/site switch | Stay/discard choice before context change; prevent late old-context responses | Preserve only through reviewed scoped draft mechanism |
| Form validation | Inline error associated with field plus summary; preserve entered values and focus first error | Correct without inventing unknown facts |
| Save timed out | Ambiguous result, not definite failure; query operation status and reuse intended idempotency identity | Reconcile before repeating creation/signature |
| Concurrent update | Preserve own draft; compare/reload current version; no silent overwrite | Explicit resubmission against current permitted version |
| Double click / retry | Disabled in-flight affordance plus server idempotency | Same intended committed result, not duplicates |
| Capacity/service changed | Keep request, show actual conflict and current permitted alternatives | Explicitly reconfirm choice; no silent substitution |
| Attendance saved, routing failed | Show recorded attendance and routing needed | Retry queue entry referencing that attendance |
| Missing/failed file or AI | Show failed stage/source and manual alternative; no fabricated extracted value | Retry applicable stage or continue manually |
| Signing denied or failed | Keep current note unsigned; show actionable safe reason without authority leakage | Seek correct scope or resolve draft/version, not fake signer |
| No note details in response | Do not render a blank editor over an unknown existing note | Resolve G06/query failure; keep source record intact |

Accessibility design obligations: semantic labels, visible focus, error association, keyboard table/calendar/modal/sheet flow, focus return after close, text zoom without action loss, screen-reader status announcements without clinical leakage, and colour-independent states. No compliance claim without implementation tests.

## Contract gaps before build

The table preserves the original findings and required resolutions. On 1 December the [canonical manual contract](../architecture/execution/manual-flow-contract.md) and registry resolved G01–G08 and G10 at documentation level; G09 remains deferred. “Current evidence” below is the original discovery snapshot, not the current registry. Typed projections, writers, options and capability mappings are now selected; index/query-plan, provider, policy and local acceptance proof remain before activation. No physical fields or migrations were added.

| Gap | Current evidence | Exact resolution to carry into canonical contracts | Gate |
| --- | --- | --- | --- |
| G01: entry/context/session | Sign-in/out adapters exist; no concrete recovery/MFA or current context-list/select DTO | Specify provider adapter protocol, permitted context list, session-bound select/refresh result and safe callbacks. Keep initial staff host-only session; do not imply suite SSO proved | All protected UI |
| G02: patient query coverage | `c05.search` supports name/public ID/created_at; summary omits age/contact/last attendance; detail lacks contact/particular summaries | First enabled lookup uses current keys only. Add separate field-restricted projections/filter descriptors for those columns if enabled, with bounded server joins, count and index proof; no client population dump | Extra list columns/phone search and rich summary |
| G03: registration contact/address writes | `c05.registration.create` writes patient children but not contact/address tables. Only `c01.party.record` currently owns their creation | Design an explicit bounded patient-context contact/address writer or reviewed registration aggregate extension using the existing profiles. Constrain subject to the just-created/current patient, purpose and allowed actor; reconcile sole writer ownership. Do not call organisation party creation from a patient form or lose typed data on save | Contact/address section save |
| G04: calendar/booking material | C06 search omits slot/date/status/service/clinician summaries; reschedule's primary owner is a booking-change record | Add exact calendar/list/detail projections and registered date/service/clinician filters; prove related-slot/version/material effects atomically. Select actual locally offered capacity rule rather than a universal no-overlap policy | Working calendar/confirmation/reschedule |
| G05: reception identity/atomicity | C07 reads are rooted in queue entries but detail URL appears to be attendance; queue-enter includes queue-definition child | Separate typed attendance detail from queue-entry detail/result. Return exact attendance and queue public refs plus routing-needed state. Remove reception's ability to create queue definitions through that command. Specify retry-safe two-step arrival/routing | Arrivals/detail/routing |
| G06: clinical query composition | C09 detail returns contact fields, not note body, versions, attestation, participant or attachment summaries | Add independently permitted latest-draft/exact-signed-note/source/history projections and explicit nested allowed actions. Never infer empty note from a missing projection; batch worklist patient/duty labels | Clinical editor/detail/sign review |
| G07: options/transitions/atomic side effects | Generic draft code families exist; action catalogue does not prove exact chosen transition values and all cross-record effects | Publish/pin the required service-specific option versions and transition preconditions; map the semantic table above without hardcoded client enums. Reconcile actual booking material and work/queue effects per operation | Appointment, queue, clinical actions |
| G08: author/signing target | Physical locally authored note requires `author_participation_id`, absent as a user-editable note profile relationship | Keep it server resolved through actual participant/actor/scope. Specify exact note target/version and attestation signer binding, delegated authorship limits and signing policy; include both no-content and stale-version rejection | Draft/sign/addendum |
| G09: optional AI/audio | C42 file and C50 automation/proposal owners exist, but no complete task-specific audio/AI adapter contract | Define explicit source/purpose/language/recording basis/custody/retention, stage result/retry and suggestion edit acceptance. Review provider capabilities and evaluation separately. No new AI service chosen here | AI only; manual path independent |
| G10: action vocabulary crosswalk | Earlier access guide uses descriptive `patient.registration.*`/`clinical.note.*`; actual execution registry uses `care.registration.*`/`care.note.*` | Define one finite documented semantic capability-to-command mapping under existing versioned policy. No string-prefix equivalence or duplicating a permission tree for the UI | Permission-aware actions and direct APIs |

Implementation readiness requires G01 and G10 plus every applicable manual-path gap; AI-specific G09 may remain disabled. Do not mark the whole slice complete on the basis of a specification or image. Actual customer clinical/approval/independence policy remains an activation condition, not invented content for fields.

## Acceptance cases for the connected flow

All **planned**, not executed. Link future proof to each case with exact fictional record refs, page/action, source version, scope and result; no real patient data in traces.

| ID | Scenario | Expected result |
| --- | --- | --- |
| FLOW-01 | Sign in, select only permitted Jaipur Clinic | No protected facts before verification; direct Annex reference denied safely |
| FLOW-02 | Name unknown, DOB/phone absent | Registration accepts actual identity description and permitted unknowns; no fake DOB/name/ID |
| FLOW-03 | Known name, reported age without DOB | Age with real unit/as-of or source uncertainty retained; no inferred DOB |
| FLOW-04 | Similar name/shared phone | Potential match is reviewable; no merge or representative access from shared value |
| FLOW-05 | Retry registration after lost response | Same intended result; no duplicate patient/revision/number shown as another success |
| FLOW-06 | New/returning × booked/walk-in | Four paths work independently; walk-in creates no fake appointment |
| FLOW-07 | Request preferences then confirmed offering | Original request and agreed timing retained; exact slot conflict explicit |
| FLOW-08 | Reschedule/cancel | Actual booking material and history consistent; no inferred no-show or historical attendance rewrite |
| FLOW-09 | Arrival succeeds, routing fails/retries | One attendance; routing-needed visible; later one intended queue entry |
| FLOW-10 | Double check-in versus genuine return | Retry reopens associated active attendance; later genuine attendance not universally suppressed |
| FLOW-11 | Covering doctor starts care | Actual clinician/author participation checked; booked doctor not rewritten as performer |
| FLOW-12 | Manual-only consultation save/sign | No audio, documents or AI required; exact permitted note version attested |
| FLOW-13 | Missing section/allergy history | No false normal/none. Signing applies real completion policy, not image-required headings |
| FLOW-14 | Unsaved edit then patient/site switch | Clear stay/discard boundary; no late result or draft contamination |
| FLOW-15 | Concurrent note change/sign attempt | Own draft preserved; stale version rejected; no optimistic signature or overwrite |
| FLOW-16 | Signed note corrected | Original remains intact; addendum linked with actual author/time/reason context |
| FLOW-17 | Optional extraction/transcription fails | Manual path remains available; no duplicate file/AI/note effect on retry |
| FLOW-18 | Insert one AI suggestion, edit manually, source later changes | Original manual text remains; selected source/version recorded; stale suggestions marked, no auto rewrite |
| FLOW-19 | Session/grant revoked during action | Current operation denied under existing revocation contract; safe draft/re-login path |
| FLOW-20 | Role-hidden column/search/count/file/export | Same scope/field checks everywhere; direct endpoint does not bypass hidden UI |
| FLOW-21 | Signed note exists but attendance has no departure | Show signed note separately; no automatic visit closure, billing-ready or release milestone |
| FLOW-22 | Keyboard/zoom/error and all request states | Correct labels/focus/status, readable table/form/modal/sheet and protected no-store responses |

## Exact field-profile reference appendix

The following tables are copied from the current execution registry to make exact field names, types and conditional requiredness reviewable. They are a **source snapshot**, not new field decisions or a universal form exposing all fields. Common audit/scope/internal states remain server-owned; physical non-null is not automatically a user-required input. A reference is a public ref; option selection carries its published version. Domain-specific parent/current-subject/author conditions can make a source-oriented optional reference required for this local path.

Contact/address profiles use separate patient-targeted commands under G03; the registration writer itself does not accept them. State/code meanings and server-derived values are not copied into the form as editable attributes. Recheck source hashes if the registry changes.

### `patient.patient_records`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `local_reference` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `reference_kind` | `PublishedCodeSelection<patient_patient_records_reference_kind>` | C | Supply exact permitted value and option version public ref; expected family is server fixed. Required with local_reference; UHID/IP/CR are not interchangeable. |
| `recorded_name` | `text` | C | Required if known; otherwise identity_description. |
| `identity_description` | `text` | C | Required when no recorded name known. |
| `date_of_birth` | `iso_date` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_value` | `decimal_string` | C | No additional requiredness condition; preserve actual source meaning. |
| `reported_age_unit_code` | `PublishedCodeSelection<age_unit>` | C | Supply exact permitted value and option version public ref; expected family is server fixed. Required with reported_age_value. |
| `age_as_of_date` | `iso_date` | C | With reported_age_value require this date or age_source_text explicitly retaining the missing/uncertain age-reference date. If no age/value/statement is supplied, age fields can all be null. |
| `age_source_text` | `text` | C | Required only when a reported age value exists but age_as_of_date is absent, or to retain an actual supplied age statement. No age supplied means this field is optional/null; do not fabricate age content. |
| `issuing_facility_ref` | Public reference → `organisation.facilities` | R | No additional requiredness condition; preserve actual source meaning. |
| `person_ref` | Public reference → `identity.persons` | C | Optional: do not require a global person for provisional care. |

### `patient.patient_particulars`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `preferred_name` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_sex_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_gender_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `preferred_language_text` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `communication_assistance_note` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `recorded_as_of_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `patient_record_ref` | Public reference → `patient.patient_records` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `supersedes_particulars_ref` | Public reference → `patient.patient_particulars` | C | No extra condition; preserve actual source/uncertainty and record rule below. |

### `patient.patient_related_persons`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `source_person_label` | `text` | C | Required if no related_person_id; no fake person. |
| `relationship_purpose_code` | `PublishedCodeSelection<patient_relationship_purpose>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `stated_relationship` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_from_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_until_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `association_limits` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `patient_record_ref` | Public reference → `patient.patient_records` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `related_person_ref` | Public reference → `identity.persons` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `contact_use_ref` | Public reference → `identity.contact_uses` | C | No extra condition; preserve actual source/uncertainty and record rule below. |

### `identity.contact_points`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `channel_code` | `PublishedCodeSelection<contact_channel>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `contact_value` | `text` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `normalised_value` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `checked_at` | `rfc3339_instant` | C | Required only for locally claimed completed check. |
| `contactability_evidence` | `text` | C | Required for a locally completed contactability claim: actual method/source and checked value context. Do not record OTP/password/token secrets. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |

### `identity.contact_uses`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `use_purpose_code` | `PublishedCodeSelection<contact_use_purpose>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `stated_relationship` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `message_preference_code` | `PublishedCodeSelection<communication_preference>` | C | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_from_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_until_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `person_ref` | Public reference → `identity.persons` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `party_ref` | Public reference → `organisation.parties` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `facility_ref` | Public reference → `organisation.facilities` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `site_ref` | Public reference → `organisation.sites` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `contact_point_ref` | Public reference → `identity.contact_points` | R | No extra condition; preserve actual source/uncertainty and record rule below. |
| `contact_person_ref` | Public reference → `identity.persons` | C | No extra condition; preserve actual source/uncertainty and record rule below. |

### `identity.address_sources`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `address_line_1` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `address_line_2` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `locality` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `district` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `state_region` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `postal_code` | `PublishedCodeSelection<identity_address_sources_postal_code>` | C | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `country_context` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `original_address_text` | `text` | C | At least one meaningful structured component or original description; do not invent absent components. |
| `address_uncertainty_note` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |

### `identity.address_uses`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `use_purpose_code` | `PublishedCodeSelection<address_use_purpose>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_from_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `effective_until_on` | `iso_date` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `use_source_note` | `text` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `person_ref` | Public reference → `identity.persons` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `party_ref` | Public reference → `organisation.parties` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `facility_ref` | Public reference → `organisation.facilities` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `site_ref` | Public reference → `organisation.sites` | C | No extra condition; preserve actual source/uncertainty and record rule below. |
| `address_source_ref` | Public reference → `identity.address_sources` | R | No extra condition; preserve actual source/uncertainty and record rule below. |

### `scheduling.appointment_requests`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `subject_basis_code` | `PublishedCodeSelection<subject_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `requested_service` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `requester_name` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `request_channel_code` | `PublishedCodeSelection<request_channel>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No additional requiredness condition; preserve actual source meaning. |
| `requested_at` | `rfc3339_instant` | C | No additional requiredness condition; preserve actual source meaning. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_evidence_version_ref` | Public reference → `records.evidence_versions` | C | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `requested_facility_ref` | Public reference → `organisation.facilities` | C | No additional requiredness condition; preserve actual source meaning. |
| `requested_person_ref` | Public reference → `identity.persons` | C | No additional requiredness condition; preserve actual source meaning. |
| `requester_person_ref` | Public reference → `identity.persons` | C | No additional requiredness condition; preserve actual source meaning. |

### `scheduling.appointment_date_preferences`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `preference_rank` | `integer` | R | Positive rank; 1 is the logical preferred_date |
| `preferred_date` | `iso_date` | R | Actual requested civil date; no UTC midnight conversion |
| `preference_note` | `text` | C | Actual preference qualifiers |
| `appointment_request_ref` | Public reference → `scheduling.appointment_requests` | R | Owning request |

### `scheduling.appointments`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `subject_basis_code` | `PublishedCodeSelection<subject_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `scheduled_start_at` | `rfc3339_instant` | C | Required only for a source arrangement actually specifying an exact start; confirmed source can instead have actual date/session timing or original source_timing_text. Do not manufacture an instant. |
| `scheduled_end_at` | `rfc3339_instant` | C | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_local_date` | `iso_date` | C | Required for a confirmed date-only arrangement only when its actual date is supplied and no exact start is recorded. Confirmed source with only supported session timing or source_timing_text does not require a fabricated date. |
| `change_reason` | `text` | C | Required for changed/cancelled where actually known; original source uncertainty retained. |
| `confirmation_evidence` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `intended_service_description` | `text` | C | For confirmed source require supported service-session scope, this source description or source_arrangement_note explicitly preserving what is known/unknown. |
| `intended_site_description` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_arrangement_note` | `text` | C | Required when a confirmed source has no supported service-session or meaningful intended-service description; must preserve actual source uncertainty, not fabricate missing service/site. |
| `source_timing_text` | `text` | C | Required for source-confirmed arrangement without an actual exact start/date or supported session timing. A source-confirmed label does not establish an exact locally bookable slot. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_evidence_version_ref` | Public reference → `records.evidence_versions` | C | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `appointment_request_ref` | Public reference → `scheduling.appointment_requests` | C | No additional requiredness condition; preserve actual source meaning. |
| `prior_appointment_ref` | Public reference → `scheduling.appointments` | C | No additional requiredness condition; preserve actual source meaning. |
| `scheduled_person_ref` | Public reference → `identity.persons` | C | Arranged clinician when actually known; not the requested doctor or actual performer |
| `scheduled_service_offer_ref` | Public reference → `organisation.service_offers` | C | Known agreed service offer; source-only arrangements can retain text |

### `scheduling.appointment_session_links`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `association_basis` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `intended_scope_note` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `appointment_ref` | Public reference → `scheduling.appointments` | R | No additional requiredness condition; preserve actual source meaning. |
| `service_session_ref` | Public reference → `scheduling.service_sessions` | R | No additional requiredness condition; preserve actual source meaning. |

### `scheduling.booking_changes`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `change_kind` | `PublishedCodeSelection<scheduling_booking_changes_change_kind>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `original_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revised_timing_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_code` | `PublishedCodeSelection<scheduling_booking_changes_reason_code>` | C | Supply exact permitted value and option version public ref; expected family is server fixed. Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `rfc3339_instant` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | O | Exact supplied source; absence does not create a fake document. |
| `appointment_ref` | Public reference → `scheduling.appointments` | R | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_ref` | Public reference → `records.evidence_versions` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |

### `scheduling.attendances`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `subject_basis_code` | `PublishedCodeSelection<subject_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `PublishedCodeSelection<event_time_kind>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `rfc3339_instant` | C | Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `rfc3339_instant` | C | If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `iso_date` | C | Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | C | UTC instant and original local date remain distinct; no India/US assumption. Guard: a supplied value resolves in pg_timezone_names; source unknown stays null. |
| `reported_event_text` | `text` | C | Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Required for unknown; audit timestamps do not fill this gap. |
| `check_in_at` | `rfc3339_instant` | C | No additional requiredness condition; preserve actual source meaning. |
| `entry_route_code` | `PublishedCodeSelection<entry_route>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No additional requiredness condition; preserve actual source meaning. |
| `routing_description` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `departure_without_care_note` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_evidence_version_ref` | Public reference → `records.evidence_versions` | C | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `facility_ref` | Public reference → `organisation.facilities` | C | Required for locally entered attendance; outside source records may lack a resolved local facility but retain provenance and actual source context. |
| `site_ref` | Public reference → `organisation.sites` | C | No additional requiredness condition; preserve actual source meaning. |

### `scheduling.appointment_attendance_links`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `association_basis` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `association_result_code` | `PublishedCodeSelection<appointment_attendance_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `appointment_ref` | Public reference → `scheduling.appointments` | R | No additional requiredness condition; preserve actual source meaning. |
| `attendance_ref` | Public reference → `scheduling.attendances` | R | No additional requiredness condition; preserve actual source meaning. |

### `scheduling.queue_entries`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `token_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `requested_priority_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | O | Exact supplied source; absence does not create a fake document. |
| `queue_ref` | Public reference → `scheduling.queue_definitions` | R | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `attendance_ref` | Public reference → `scheduling.attendances` | R | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |

### `scheduling.queue_events`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `event_kind` | `PublishedCodeSelection<scheduling_queue_events_event_kind>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `rfc3339_instant` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | O | Exact supplied source; absence does not create a fake document. |
| `entry_ref` | Public reference → `scheduling.queue_entries` | R | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `next_entry_ref` | Public reference → `scheduling.queue_entries` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |

### `clinical.clinical_contacts`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `subject_basis_code` | `PublishedCodeSelection<subject_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `PublishedCodeSelection<event_time_kind>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `rfc3339_instant` | C | Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `rfc3339_instant` | C | If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `iso_date` | C | Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | C | UTC instant and original local date remain distinct; no India/US assumption. Guard: a supplied value resolves in pg_timezone_names; source unknown stays null. |
| `reported_event_text` | `text` | C | Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Required for unknown; audit timestamps do not fill this gap. |
| `care_setting_code` | `PublishedCodeSelection<care_setting>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No additional requiredness condition; preserve actual source meaning. |
| `contact_purpose` | `text` | R | No additional requiredness condition; preserve actual source meaning. |
| `recorded_summary` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_evidence_version_ref` | Public reference → `records.evidence_versions` | C | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `primary_attendance_ref` | Public reference → `scheduling.attendances` | C | No additional requiredness condition; preserve actual source meaning. |
| `primary_stay_ref` | Public reference → `clinical.inpatient_stays` | C | No additional requiredness condition; preserve actual source meaning. |
| `facility_ref` | Public reference → `organisation.facilities` | C | No additional requiredness condition; preserve actual source meaning. |
| `site_ref` | Public reference → `organisation.sites` | C | No additional requiredness condition; preserve actual source meaning. |

### `clinical.clinical_participations`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | C | Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | C | Preserve exact attribution/uncertainty; not created_by. |
| `source_person_label` | `text` | C | Require person_id, source_person_label or explicit contributor_unknown_reason. |
| `contributor_unknown_reason` | `text` | C | Required when both person_id and source_person_label are absent; describes actual source uncertainty, not a fake named actor. |
| `participation_role_code` | `PublishedCodeSelection<clinical_participation_role>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. No additional requiredness condition; preserve actual source meaning. |
| `participation_started_at` | `rfc3339_instant` | C | No additional requiredness condition; preserve actual source meaning. |
| `participation_ended_at` | `rfc3339_instant` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_issuer_party_ref` | Public reference → `organisation.parties` | C | No additional requiredness condition; preserve actual source meaning. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | C | May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `clinical_contact_ref` | Public reference → `clinical.clinical_contacts` | R | No additional requiredness condition; preserve actual source meaning. |
| `person_ref` | Public reference → `identity.persons` | C | No additional requiredness condition; preserve actual source meaning. |
| `work_assignment_ref` | Public reference → `organisation.work_assignments` | C | Actual applicable local work assignment |
| `individual_clinical_scope_ref` | Public reference → `iam.individual_clinical_scopes` | C | Actual clinical scope used for local action |

### `clinical.note_versions`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `note_kind` | `PublishedCodeSelection<clinical_note_versions_note_kind>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `body_text` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authored_at` | `rfc3339_instant` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amendment_reason` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `subject_basis_code` | `PublishedCodeSelection<subject_basis>` | R | Supply exact permitted value and option version public ref; expected family is server fixed. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `source_author_label` | `text` | C | Outside/source-described author when no local contributor is known; not the audit writer. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | O | Exact supplied source; absence does not create a fake document. |
| `contact_ref` | Public reference → `clinical.clinical_contacts` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `previous_version_ref` | Public reference → `clinical.note_versions` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_ref` | Public reference → `records.evidence_versions` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `patient_record_ref` | Public reference → `patient.patient_records` | C | Required for local_linked subject; source-only/pending/unidentified retains source and uncertainty, not a fabricated local patient. |
| `subject_evidence_version_ref` | Public reference → `records.evidence_versions` | C | For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |

### `clinical.attestations`

| Exact wire name | Input type / relationship target | R/C/O | Canonical condition |
| --- | --- | --- | --- |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `attestation_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recorded_signer_name` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_signature_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |
| `source_evidence_version_ref` | Public reference → `records.evidence_versions` | O | Exact supplied source; absence does not create a fake document. |
| `note_version_ref` | Public reference → `clinical.note_versions` | R | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `signer_participation_ref` | Public reference → `clinical.clinical_participations` | O | Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |

## Completion status and next work

Completed here: connected fictional manual flow, 15 exact existing page bindings, field/control requiredness and canonical profile references, semantic transitions, function/action separation, optional AI behaviour, exception responses, ten concrete contract gaps and 22 planned acceptance cases. No new production page key/route or physical field is introduced.

Canonical execution/access reconciliation is now documented for nine manual gaps; see the resolution owner above. Still open: optional AI G09, full-size visual/state review, actual published option/policy configuration, implementation and all local proof. The 15 page rows in the broad catalogue remain unchecked as fully design-ready. This specification is the current refinement owner for W1–W4's bounded first flow, not a competing clinical dictionary or source of unrestricted CRUD.

[Applications](README.md) · [Visual coverage](web-design-coverage.md) · [Finalised direction](web-design-coverage.md#finalised-direction-1-december-2026) · [Active checklist](../product/implementation-checklist.md)

## Saved-image and page-state review 1 December 2026

Owner: Codex. This is a **static review of eight existing saved images**, explicitly referenced by the approved visual direction, plus the current manual contract. It is not a live product audit. No app exists to capture, and no new images, schema, implementation or migrations are created. Original assets are unchanged; SHA-256 evidence and the 15 page packets are recorded in the [binding snapshot](first-flow-ui-bindings.json).

The original bitmaps were opened at native resolution. Six are multi-panel boards; the two consultation screens are single-page concepts (eight files total: entry/setup, patient access, summary board, booking board, attendance/clinical board, manual consultation, assisted consultation, shared states). Multi-panel detail is useful for spotting contradictions but does not establish a full-size, responsive page. **All 15 pages still need corrected full-size state images and eventual runtime proof.**

### Review verdict and retained strengths

Retain the warm ivory/charcoal/olive direction, sidebar operating-context selectors, Patient ID first, clear manual note headings, record-context links and the right utility rail. The manual consultation is the strongest full-page reference: manual content and Save draft remain visible, blank findings are not replaced with normal values, and proposed assistance has a distinct review affordance. The entry refinement correctly removes patient navigation before login. These are visible strengths, not usability/accessibility certification.

The main risks are semantic controls that imply unsupported actions, requiredness and grants, and an incomplete set of exception images. Correct the concrete findings below before translating those pixels into components. Do not infer every state from a shared exception board.

### Image-specific findings and exact corrections

Priority is relative to this first-flow design, not clinical/legal incident severity. “Documented correction” does not mean the bitmap was edited.

| Finding | Priority / visible evidence | Observed issue | Selected correction |
| --- | --- | --- | --- |
| V01 | High; `access.login`; entry-and-setup-refined, top right | “Use a recovery code” is pictured although app-user recovery codes are not selected. | Remove it. Use only configured TOTP and the governed lost-factor support path. Password reset does not reset MFA or grant access. |
| V02 | High; `access.context`; entry-and-setup-refined, bottom left | Context names are shown without explicitly distinguishing facility from site. | Render permitted organisation and facility/site context together; no directory browsing. Where labels coincide, add actual distinguishing location text. Never let a site selector change the issuing facility by name matching. |
| V03 | High; `patient.new`; patient-access, bottom left | Name, gender and mobile carry stars; DOB and calculated age are populated; an Aadhaar attachment is shown. | Use known name OR meaningful identity description. DOB, phone, sex/gender and government documents are not universal requirements. Fixture uses reported age 34 years as of 01 Dec 2026 with DOB unknown. Do not infer DOB. |
| V04 | High; `patient.new`; patient-access, bottom left | “Last saved draft” suggests persistence before Create patient, and contacts appear part of one aggregate save. | Do not promise pre-registration autosave. Create patient commits registration, then optional patient-targeted contact/address commands. Show Patient registered — contact details pending on child failure; retry only that child. |
| V05 | Medium; `patient.list`; patient-access, top right; remaining-38, top left | List concepts contain different public-ID formats, age-range/visit-reason filters and generic registration states not selected for this slice. | Use canonical public references and typed patient query. Offer name/public-ID and independently allowed exact contact lookup. Remove unsupported age-range, visit-reason, grouping and registration-state filters. Use permitted columns/sort and 10/25/50 page sizes, default 25 unless saved preference. |
| V06 | High; `patient.detail`; remaining-03, bottom right | Clinical, financial and last-visit cards appear together; the image does not demonstrate independent restrictions or differing freshness. | Request independently allowed summaries; omit inaccessible facts/counts. Distinguish unavailable, not recorded and no activity. Scope and freshness accompany permitted summaries; registration access is not chart or account access. |
| V07 | High; `schedule.new / schedule.change`; remaining-07, top left and bottom left | A room is labelled Session link (optional), no end time is visible, and estimated fee appears beside booking. | Local confirm/change requires actual clinician calendar/session/service/site and exact interval. Display end/duration and site timezone; a room is not a calendar or service session. Hide unsupported fee estimate; booking neither bills nor reserves money. Partial source arrangements use their separate source context. |
| V08 | High; `schedule.detail`; remaining-07, top right | Communication history asserts a confirmation email was sent. | Display only actual communication evidence, separately from booking. For the fixture no message is stipulated; omit the sent assertion. Requested time, confirmed time, booking source and history retain their meanings. |
| V09 | High; `schedule.arrivals`; remaining-07, bottom right | Attendance/token/service states share one table and Save arrival appears to include routing atomically. | Separate attendance reference from queue-entry reference and counter token from service token. Explicitly show Checked in — routing needed after partial failure. Use one attendance and retry only the intended routing command. |
| V10 | High; `schedule.attendance`; remaining-08, top left | Generic correction controls imply arbitrary arrival, routing and departure editing. | Use registered queue actions and actual departure command only. Hide unsupported arrival-correction/save-update controls. A later authorised correction needs its own material and permission contract; do not route it through departure or queue entry. |
| V11 | High; `clinical.work`; remaining-08, top right | All work / Pending capture / Completed today mix attendance, consultation and note states, with a single count. | Use Waiting (queue query) and Started (clinical query), separately counted only when supported. Show actual clinician independently from booked clinician. Signed note is not Completed attendance. No fabricated combined total or bulk start. |
| V12 | High; `clinical.detail / clinical.amend / clinical.edit`; remaining-08, bottom left/right; remaining-38, top right | Signed detail still offers Capture consultation, addendum has an editable Attribution doctor selector, conflict screen says Sign and release. | Signed body is read-only. Use Add addendum and exact version history. Derive actual author/signer on server, show read-only attribution. Save draft → review exact version → Sign note; no release, departure or billing side effect. |
| V13 | Medium; `clinical.edit`; consultation-manual; consultation-assistance | Audio/assistance controls are prominent although G09 is deferred; summary and open assistance create competing right-hand regions. | Keep manual editor complete. In the initial slice hide unactivated audio/AI actions. Use one utility rail and one active contextual panel; assistance replaces that panel rather than adding another. Typed body remains independent from optional source proposals. |
| V14 | High; `shared states`; remaining-38, top right and bottom right | Conflict screen includes signing; expired-session illustration retains operational shell/context and asserts inactivity as cause. | Resolve conflict before signing; compare current version without overwrite. Expiry clears protected page/preview content; show generic reauthentication unless the reason is actually known. Return path contains no patient content and rechecks current access. |
| V15 | Medium; `shared shell`; patient-access; remaining-07; remaining-08; consultation-manual | Titles repeat, sidebar groups differ across boards and a global Search Rikuj field appears without a selected global query. | One page heading, concise breadcrumb; sidebar organisation/site and central route metadata remain stable. Use Reception for appointment/arrival links, Clinical for consultation links and Patients for registration. Hide global search until a bounded cross-domain search is specified; no decorative working controls. |
| V16 | Medium; `accessibility / tables`; entry-and-setup-refined; patient-access; remaining-38 | Login labels appear inside controls; OTP uses six boxes; tiny icon-only rail/actions and muted text cannot prove accessible interaction. | Persistent labels, grouped paste-friendly OTP, visible focus, named icon controls/tooltips, text plus colour, error summary and associated inline errors. Verify actual focus order, contrast, zoom and target size later; do not certify these from bitmaps. |

### Fifteen page packets

Each page below has a visible normal concept (with corrections) but **unshown per-page exception images**. The seven rows specify selected behaviour, not witnessed behaviour. Shared images illustrate conflict/media/access patterns only; they do not close loading, empty, no-match, validation, retry, context-switch or permission cases for every page. “Not applicable” is used narrowly in the text, never as a shortcut for unreviewed behaviour. All direct endpoints still apply the canonical record/field/current-context checks.

#### Review packet: access.login

Route: `/login`. Evidence: entry-and-setup-refined, top left/right. Findings: V01 V14 V16. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Password form; conditional TOTP; password recovery stays inside entry flow. No protected shell. |
| empty or partial | No empty-account search. Recovery uses a generic acknowledgement; unsupported factor methods are absent. |
| validation | Persistent email/password labels; clear invalid input. Expired/invalid challenge allows a new current authenticator code, not SMS resend. |
| failure and retry | Provider failure preserves safe fields only; no password, OTP or reset token persisted. Callback failure returns safely to entry. |
| concurrency and change | Disable duplicate submission; reconcile session response. Expired/used recovery links cannot change credentials. |
| access | No organisation names, patient menus or avatar before verified session; validated return is reauthorised. |
| keyboard and layout | Tab through labelled controls; reveal password named; one logical pasteable OTP field/group; error announced without account enumeration. |

#### Review packet: access.context

Route: `/context`. Evidence: entry-and-setup-refined, bottom left. Findings: V02 V14. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Show only current permitted complete context paths; Continue obtains current context result. |
| empty or partial | No permitted context: safe support/sign-out route, not empty dashboard or new-site creation. |
| validation | Choose a complete permitted context; display selected facility/site distinctly when necessary. |
| failure and retry | Load/select failure retains no protected chart; retry reads current contexts. |
| concurrency and change | If grant changes before Continue, refresh safe choices; no optimistic context or role impersonation. |
| access | Cross-site direct references remain independently checked; one visible site is not a grant to another. |
| keyboard and layout | Radio/list labels name actual context; keyboard selection and visible focus; Continue progress announced. |

#### Review packet: patient.list

Route: `/patients`. Evidence: patient-access, top right; remaining-38, top left. Findings: V05 V15 V16. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Patient ID first, name/description next; optional age/contact/last-attendance columns only when allowed. |
| empty or partial | No local records versus no filtered matches are distinct; reset filters or register if allowed. |
| validation | Reject unsupported filters; exact permitted contact mode separate from literal name/public-ID search. |
| failure and retry | Search failure is not zero patients. Retain applied filters; retry without stale old-context results. |
| concurrency and change | New filter/site resets page and selection. Late query response cannot replace newer results. |
| access | Field restrictions apply to result, filter, sort and count; shared phone is not identity or authority. |
| keyboard and layout | Sheet focus/return; accessible sortable headers with direction; page controls labelled; no bulk checkboxes without an enabled action. |

#### Review packet: patient.new

Route: `/patients/new`. Evidence: patient-access, bottom left. Findings: V03 V04 V16. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Optional patient data sections; explicit Create patient, then recoverable contact/address follow-ons. |
| empty or partial | No DOB/phone/name known: meaningful identity description permitted. No age statement means no invented age source. |
| validation | Show exact conditional errors: known name or description; supplied age requires unit and date/source context; empty address rejected only if added. |
| failure and retry | Registration uncertain: reconcile original intent. Contact error after success: keep patient reference, retry contact only. |
| concurrency and change | Similar name/shared phone prompts deliberate review, never automatic merge. Lost response must not allocate a second patient. |
| access | Issuing facility fixed from context; related-person purpose is not blanket consent. No raw author/audit/internal ID inputs. |
| keyboard and layout | Section headings and logical order; focus summary/first error; dirty-leave choice; no hidden required controls or mandatory document. |

#### Review packet: patient.detail

Route: `/patients/{patient}/detail`. Evidence: remaining-03, bottom right. Findings: V06 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Minimum patient identity plus separately permitted appointment/clinical/financial summaries and contextual links. |
| empty or partial | Not recorded, no activity, withheld and failed load have distinct safe renderings; restricted facts not shown as zero. |
| validation | No edit by generic summary save; use actual authorised destination. |
| failure and retry | Failed section leaves other permitted sections usable; no false empty clinical history. |
| concurrency and change | Refresh current permitted snapshot on changed particulars; never rewrite historical source records. |
| access | Direct clinical/account/document link rechecks access; no hidden card counts. |
| keyboard and layout | Single patient heading/ID; semantic sections, named links, narrow/zoom stacking without losing patient identity. |

#### Review packet: schedule.calendar

Route: `/appointments`. Evidence: patient-access, bottom right. Findings: V07 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Day/list views from appointment query with explicit local timezone and clinician/service filters; availability separate. |
| empty or partial | No bookings is not available capacity; empty offered-session range has no selectable fake slot. |
| validation | Bound date range; choose permitted clinician/service/site; do not submit room labels as sessions. |
| failure and retry | Read failure shows unavailable calendar, not free slots. |
| concurrency and change | Advisory availability can change; current confirm guard decides. Stale events refresh without duplicate booking. |
| access | Scope applies to each booking and count; clinic switch clears previous patient/event selection. |
| keyboard and layout | Provide keyboard/list alternative to grid; labelled previous/next/date, event time interval in text. |

#### Review packet: schedule.new

Route: `/appointments/new`. Evidence: remaining-07, top left. Findings: V07 V08. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Request mode stores preference; local arrange mode selects actual eligible session/calendar and exact start/end. |
| empty or partial | No offering: keep request or change allowed date/service. No invented clinician or interval. |
| validation | Confirm requires actual interval and match; booker optional and purpose-specific; no invented estimated fee. |
| failure and retry | Uncertain confirm reconciles intent before retry; request can remain saved without a booking. |
| concurrency and change | Capacity conflict retains user request and shows refreshed permitted alternatives; never silently substitute. |
| access | Patient and session refs are independently permitted; no grant from a source-confirmed arrangement. |
| keyboard and layout | Clearly labelled mutually exclusive modes; conditional errors/focus; keyboard date/time selection with readable zone. |

#### Review packet: schedule.detail

Route: `/appointments/{appointment}/detail`. Evidence: remaining-07, top right. Findings: V08 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Show actual request versus confirmed interval/service/site/clinician; change/cancel only when permitted. |
| empty or partial | No communication recorded is not confirmation failed; unknown external timing retains source text. |
| validation | No generic state picker; action has current preconditions. |
| failure and retry | Detail load failure offers retry; no edit from stale unseen material. |
| concurrency and change | Changed appointment refreshes current version; historical request and attendance remain visible only when permitted. |
| access | Hide unrelated chart and communication details; record URL alone gives no access. |
| keyboard and layout | Meaningful heading and interval; history reading order, labelled edit/action menu and focus return. |

#### Review packet: schedule.change

Route: `/appointments/{appointment}/edit`. Evidence: remaining-07, bottom left. Findings: V07 V08. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Show current interval and proposed interval side by side; Reschedule or Cancel exact appointment. |
| empty or partial | No alternative capacity: retain current booking; cancel is separate explicit choice. |
| validation | Require real desired interval/session/calendar for local reschedule; reason only where applicable. |
| failure and retry | Timeout reconciles operation; failure cannot show changed slot while old reservation remains. |
| concurrency and change | Version/capacity conflict preserves proposed input, refreshes current material; all history/reservation effects atomic. |
| access | Only own authorised target/reservation effects; cannot edit actual attendance through booking. |
| keyboard and layout | Explicit action labels and cancel confirmation; keyboard compare, error focus; returning to detail preserves actual state. |

#### Review packet: schedule.arrivals

Route: `/arrivals`. Evidence: remaining-07, bottom right. Findings: V09 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Find patient; actual booked/walk-in arrival creates attendance, then optional queue entry with distinct refs. |
| empty or partial | No arrivals today versus filtered none; walk-in does not need a fake appointment. |
| validation | Actual arrival/context required as applicable; token may be absent, never patient identifier. |
| failure and retry | Attendance succeeds / routing fails: Checked in — routing needed with retry on same attendance. |
| concurrency and change | Same intended retry gives same attendance/queue result; genuine later return is not automatically suppressed. |
| access | Only permitted destination queues; no queue setup side effect or sensitive clinical reason columns by default. |
| keyboard and layout | Named Check in/Route actions; safe status announcement; table/list controls and drawer focus return. |

#### Review packet: schedule.attendance

Route: `/attendances/{attendance}/detail`. Evidence: remaining-08, top left. Findings: V09 V10. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Show actual attendance, linked appointment if any, separate queue history and actual departure. |
| empty or partial | No routing yet and no departure are meaningful open facts; not failed attendance. |
| validation | Actual departure is its own command; remove unsupported generic correction/editor controls. |
| failure and retry | Load/route/departure failure retains known committed attendance; uncertain response reconciles intent. |
| concurrency and change | Concurrent route/departure rechecks current version; no optimistic overwritten arrival. |
| access | Attendance ref never resolves a queue entry; related clinical contact separately checked. |
| keyboard and layout | Semantic event chronology and actual time labels; named actions, errors associated, no colour-only routing state. |

#### Review packet: clinical.work

Route: `/clinical/consultations`. Evidence: remaining-08, top right. Findings: V11 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Waiting uses queue query; Started uses clinical query; actual clinician independent of scheduled clinician. |
| empty or partial | No waiting versus no started work; separate permitted counts or no count if unsupported. |
| validation | Start actual consultation only from authorised current patient/attendance context. |
| failure and retry | Worklist failure not empty. Failed start offers reconcile/retry on original intent. |
| concurrency and change | Another clinician starts or scope changes: refresh actual work, no duplicated contact from double-click. |
| access | Booked clinician is not signing privilege; current clinical scope checked on direct action. |
| keyboard and layout | Tabs have explicit labels/selected state; row action named for patient; no bulk-start checkbox or fabricated combined total. |

#### Review packet: clinical.edit

Route: `/clinical/consultations/{consultation}/edit`. Evidence: consultation-manual; remaining-38, top right. Findings: V12 V13 V14 V16. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Manual one-version body with five visible headings; explicit Save draft then review exact saved version and Sign note. |
| empty or partial | Empty sections remain unknown/not recorded; no generated normal findings. No accessible note response is not a blank editable note. |
| validation | Nonempty meaningful body plus actual published completion policy; read-only actual author/subject; no arbitrary signature input. |
| failure and retry | Unsaved/Saving/Saved/Error distinct; uncertain save/sign reconciled; no optimistic Signed. Manual path works with AI disabled. |
| concurrency and change | Own draft vs current version comparison; explicit discard/reapply on fresh version. Resolve conflict before sign; no silent merge. |
| access | Current author/clinical authority and exact version rechecked server-side; side panel does not grant source access. |
| keyboard and layout | Editor labels/toolbar names; predictable heading navigation, sticky actions never cover focused text; close utility panel returns focus. |

#### Review packet: clinical.detail

Route: `/clinical/consultations/{consultation}/detail`. Evidence: remaining-08, bottom left. Findings: V12 V15. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Exact signed version read-only with actual author, signer, time and permitted sources/history. |
| empty or partial | No signed version is distinct from unavailable/restricted note; no invented attestation. |
| validation | No Capture consultation over signed material. Offer Add addendum only with current authority. |
| failure and retry | Failed exact-version load shows unavailable; never silently substitute latest draft as signed. |
| concurrency and change | New unsigned addendum coexists with original signed version; show both without relabelling whole consultation Signed/Completed. |
| access | Sign is not record-sharing, actual departure or billing-ready authority; separate source links recheck permissions. |
| keyboard and layout | Version selector/links named; readable long content and provenance; keyboard history order and scroll focus stable. |

#### Review packet: clinical.amend

Route: `/clinical/consultations/{consultation}/addendum`. Evidence: remaining-08, bottom right. Findings: V12 V14. Normal concept inspected; **corrected full-size normal/exception images and runtime checks remain open**. Existing page/API bindings above remain canonical.

| State / review dimension | Selected response / acceptance condition |
| --- | --- |
| normal | Read-only original version context with attributable new addendum draft; Save → review exact addendum → Sign note. |
| empty or partial | No signed base or base unavailable: do not fabricate an original; safe return to permitted record. |
| validation | Meaningful new text/reason where applicable; actual author read-only. Source receipt is not clinical review. |
| failure and retry | Failure preserves manual text in current session only; no false Add to record success or automatic release. |
| concurrency and change | Original remains unchanged; stale base/changed draft triggers comparison, no unlock-and-overwrite. |
| access | Actual actor/author/signing scope, exact source version and restricted evidence checked independently. |
| keyboard and layout | Compare original/addendum without forced narrow columns; labelled controls, no editable doctor impersonation; focus restored on close. |

### Common composition decisions after review

- Central page metadata owns title, route, breadcrumb and display capability. Use one heading per page; no repeated explanatory subtitles where controls already say what they do. Keep organisation and site selectors in the sidebar. Facility/site labels distinguish their actual role when needed.
- Keep the warm palette. Status label, allowlisted chip token and order come from published options. Text/icon supplements colour; no colour is a clinical priority algorithm. No new global visit state is introduced.
- One right utility rail opens one contextual panel. When assistance later becomes available, it replaces the active side panel instead of forming a second sidebar. Closing it must preserve manual text and return focus. No utility note is silently treated as a signed clinical note.
- Initial lists use supported columns, registered sort direction, filter sheet, clear/reset, bounded pagination and user/page page-size preferences. Do not show grouping, cross-page selection, bulk actions, saved-view mutation or global search as working controls without their exact active contract. The broader platform may add them later.
- Use the selected shared component-library contracts at implementation time; generated dropdown appearance is not permission to use inconsistent native selectors or build new table primitives. No dependencies/components are installed here.
- Remove unactivated AI/audio buttons from the initial runtime design; manual work is complete. A future AI refinement must separately close G09, source/proposal acceptance and recording/failure states. The saved images remain the future visual reference, not active feature promises.
- Canonical fictional walkthrough uses Jaipur Clinic, Tuesday 01 Dec 2026, `SVR-PAT-00000041`, reported age 34 as of that date, DOB unknown, Ritu reception and Dr Neha Rao actual clinician. Old board IDs/names/dates and derived age are illustrative and must not become fixtures or allocator tests. No external confirmation message is assumed.

### Accessibility and layout checks that remain unwitnessed

The bitmaps do not expose DOM semantics, real contrast tokens, focus order, announcements, pointer targets or reflow. A later implemented pass must test labelled controls and accessible names; keyboard menus/sheets/OTP/editor; focus after validation or closing utility tools; conflict comparison without overwrite; non-colour states; text zoom and narrow desktop layouts; long/unidentified names; partial addresses and multilingual user-entered text without transliteration; and safe session/context transitions. No WCAG compliance claim is made.

For the next visual pass, show each page individually at a stated desktop viewport, plus narrow/zoom variants for the shell, table, registration and editor. Keep action bars visible without covering content. Long forms can scroll; time/session/context labels must remain understandable without hover-only access. These are review requirements, not a selected mobile application or untested CSS implementation.

### Next work and stopping boundary

The document/state review is complete for these 15 pages. The remaining work is **visual correction and proof**, not another schema brainstorm: first entry/recovery/context, then patient lookup/registration/summary, booking/change/arrival, and manual note/sign/addendum. Generate corrected individual screens and the named high-risk states against these packets; inspect them before declaring any page design-ready. Existing 22 FLOW cases remain planned. Runtime flow, keyboard/accessibility, live session, query-plan and concurrency proof follow only after implementation is authorised. No first-flow page is marked fully design-ready by this review.
