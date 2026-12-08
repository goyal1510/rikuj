# Staff web page and state design coverage

## Current Local Runtime Review — 8 December 2026

The earlier design checkpoint below is historical. The user has since authorised local staff-web implementation with fictional data and fake entry; database/API integration, migrations, real authentication, further hosting and live actions remain deferred. The [active delivery checklist](../product/implementation-checklist.md) and dated engineering evidence govern current work.

[Catalogue/runtime review187](../engineering/evidence/ui-rebuild/catalogue-review-187/README.md) accounts for all190original destinations:161staff/conditional destinations (149direct,7explicit runtime renames,5embedded flows) and29deferred other-audience destinations. All161have an enabled mounted route/host; the expansion 187 registry and mounted App Router inventory each contained 658 patterns including parameter/history/legacy pages. This is a structural trace, not161completed workflows or a percentage of product completion. Existing Partial Local cells keep their narrower action/policy limits.

The new regression gate checks every catalogue binding and the full registry/mount correspondence. Remaining UI verification and deferred source/authority questions are separated in the review so that an outdated key or source-only financial fact does not turn into another screen or invented policy. The earlier default build and bounded Webpack comparison were interrupted under different resource conditions. Expansion 188 subsequently passed the guarded explicit Webpack build and optimized source-flow smoke; later increments retain their own validation scope. Default Turbopack was not re-run.


Status: design-planning checkpoint, 30 November 2026. Owner: Codex for page/state traceability and refinement; Jayant for product direction and material operating decisions. Jayant likes and is aligned with the warm visual direction and authorised this checklist. This does not approve every field, permission, status or generated pixel. **No implementation or migrations. Mobile is deferred.**

Purpose: connect the liked designs to the existing catalogue, records and access owners, then finish the screens in workflow order. This is the visual coverage owner, not another page/route registry, dictionary or access matrix. Existing [page keys and paths](navigation-and-page-catalogue.md), [record/action/authority mappings](page-record-mapping.md), [action/function legend](page-action-contracts.md), [access enforcement](../platform/access/initial-enforcement-contract.md) and [execution contracts](../architecture/execution/README.md) retain their stated authority and proposal limits.

<a id="finalised-direction-1-december-2026"></a>

## Finalised direction — 1 December 2026

Jayant asked to save the decisions reached in the design discussion. The following is the retained direction for future refinement and implementation:

- **Product and scope:** Rikuj staff web first, covering clinic, hospital and enabled connected-business functions through one configurable application. Mobile is set aside for now; patient/helper, partner, company and public audience surfaces remain separately bounded and deferred.
- **Visual language:** retain the liked warm neutral/ivory surfaces, charcoal typography, olive primary actions and sage selection. Use the generated designs as references for hierarchy and layout, with the corrections below taking precedence over inconsistent pixels.
- **Navigation and context:** organised permission-aware sidebar, organisation and facility/site selection in the sidebar, one central page/title/breadcrumb owner and contextual record navigation. Right-side Notes, Files and Assistance tools are deferred; omit the utility panel for now. Keep UI copy minimal without decorative subtitles or redundant headings. Normal login opens the user’s primary organisation/clinic directly. Switching temporarily does not change the primary; user-editable primary/default controls are deferred. The account menu belongs in the bottom-left sidebar footer, not the top-right bar. Context choice is a fallback when the default is unavailable, not a mandatory page on every login. Current implementation uses browser-local fixture preferences; real access/preferences remain server/database-owned.
- **Manual plus AI:** manual forms, clinical notes, uploads and operational actions must work fully without AI. Optional dictation, conversation recording, transcription, source-linked draft suggestions, document extraction and summaries sit beside the work. Users can selectively accept, edit or dismiss suggestions; manual content is preserved. AI cannot silently sign, release, grant access, dispense or move money.
- **Page patterns:** use a suitable layout for the actual task—directory/worklist, calendar, record workspace, form, bed board, document comparison, financial transaction or report. Reuse the selected component libraries rather than inventing replacements for ordinary controls.
- **Basic controls:** include appropriate search, filter sheets, column visibility, sort direction, supported grouping, saved views, rows per page and pagination. Distinguish empty, loading, error, restricted, unsaved/conflicting and processing/retry states. Navigation and UI preferences do not grant authority.
- **Evidence and decisions:** preserve original source documents/audio, source versions, uncertainty, authorship and review history. Draft/accepted/signed, uploaded/reviewed/released, planned/performed and proposed/executed money or stock remain separate facts.
- **Delivery boundary:** retain this as documentation and images. No application implementation, migrations, hosting, live submission or financial action is authorised by saving the design direction. Next is full-size W1 refinement and the connected patient/reception/consultation flow under the existing checklist.

This confirms the shared design direction, not every generated field, status, permission, sample value or specialist workflow. The 46 image assets are preserved locally in the repository; the [gallery](web-design-gallery.md), [progress manifest](web-design-generation-progress.json), existing catalogue/record mappings and open correction list remain linked below. Design-ready and runtime-verified statuses are unchanged.

## Actual coverage

All **190 existing destinations** retain a row below and their exact canonical page/record/authority links. The first checkpoint pictured 17 destinations. This continuation adds concepts for the **144 remaining staff-web and conditional-service destinations**, bringing visual coverage to **161 of 190**. The other **29** are patient/helper, partner, company and public-facing audience destinations, deliberately deferred from the current staff-web scope; mobile remains deferred.

This continuation saved **38 four-panel boards** (144 catalogue pages plus eight shared-state frames) and one entry/setup refinement board. The [remaining-design gallery](web-design-gallery.md) links every board and its exact page keys; the [progress manifest](web-design-generation-progress.json) records assets, keys, dimensions and checksums. There are 46 preserved PNG assets including the earlier seven.

**Pictured is not design-ready.** Every visual-review checkbox remains open. The later local UI rebuild has bounded runtime proof for selected pages; the dated Local UI column below distinguishes this from historical concept coverage. Specialist concepts are structural only, not finished clinical systems; additional specialist fields, subflows and corrections remain open. Generated images do not settle requiredness, status vocabularies, grants, clinical content or monetary policy.

## Saved references

These are AI-generated design concepts from this conversation, copied without alteration; originals are retained outside the repository. Board numbers are presentation labels, not page keys. Open full-size; these images do not decide requiredness, grants, vocabulary or clinical/financial policy.

| Reference | Coverage |
| --- | --- |
| [patient-access.png](assets/web-design/patient-access.png) | 01–04: My day, patient directory, registration, appointments |
| [clinical-and-hospital.png](assets/web-design/clinical-and-hospital.png) | 05–08: consultation, admissions, wards/beds, nursing/discharge |
| [diagnostics-pharmacy-finance-operations.png](assets/web-design/diagnostics-pharmacy-finance-operations.png) | 09–12: diagnostics, dispensing, billing/receipts, goods receipt |
| [management-and-administration.png](assets/web-design/management-and-administration.png) | 13–16: dashboard, reports, directories, access |
| [consultation-manual.png](assets/web-design/consultation-manual.png) | Full-size manual consultation |
| [consultation-assistance.png](assets/web-design/consultation-assistance.png) | Optional source-linked suggestions beside the same editable note |
| [document-manual-and-extraction.png](assets/web-design/document-manual-and-extraction.png) | Manual document details and optional extraction |

[All remaining staff-web concepts and shared-state boards](web-design-gallery.md) · [Entry/setup refinement](assets/web-design/entry-and-setup-refined.png). Earlier entry panels are retained for history; use the refinement for current login/MFA/context composition.

## Common design contract

- Retain warm neutral surfaces, charcoal text, restrained olive actions and sage selection. Statuses have words/icons as well as colour. Contrast, zoom, focus and keyboard checks remain unexecuted.
- Sidebar holds organisation and facility/site selectors, relevant service groups and current location. A clinic does not get every hospital function. Record detail uses contextual navigation rather than endless sidebar nesting.
- Keep one title/breadcrumb owner, persistent relevant patient/stay/order identity. Notes/Files/Assistance right utilities remain deferred under the later confirmed direction; do not restore them from an older image.
- Use the selected shadcn/Radix/form/table/chart direction; no bespoke replacements for ordinary components. An image does not prove a library is implemented.
- Tables need registered search/filter/sort keys, filter sheet, permitted columns, direction, applicable grouping, saved views, page size, pagination and count/selection scope. No default row numbers. Preferences and server-query performance remain separate implementation obligations.
- Manual entry, upload, care and finance workflows must be complete without AI. Dictation/recording/extraction/summarisation are optional, source-linked and selectively applied; preserve manual entries. Accepted AI text is not signed clinical work.
- Preserve source receipt, review, approval, execution, release and recipient receipt as separate facts. A screenshot does not select production state options.
- Check actual record/field/action/site/relationship authority on list, count, preview, detail, search, file, export and mutation paths. Sidebar visibility or role labels never grant access.

## Known image corrections before implementation

1. Generated registration stars/defaults and national-ID attachments are illustrative. Requiredness must follow the selected input/dictionary contract; do not mandate national ID, full DOB, gender or mobile from an image.
2. Reconcile names/public IDs, times, totals, occupancy, ordering and pagination in one fictional walkthrough. Board data is not a coherent seed or public-ID allocator proof.
3. Tighten repeated titles/subtitles and oversized panes. The extraction example must preserve the ambiguous original date text, not rewrite it to an uncertain interpretation.
4. Draft summaries, clinical decisions, actual departure and bed readiness are distinct. No paid-before-care/departure rule or universal approval prerequisite is selected.
5. Access checkboxes are not the full RBAC/ABAC/relationship or field-access model. No AI permission-grant action is introduced. Scope selectors cannot grant another site.
6. The reports board is a daily-collections example, not all KPIs. Each metric needs its denominator, freshness, period comparability and permitted drill-down reconciled with the existing reporting owner.

## State profiles

Each applicable obligation must be marked **shown**, **not applicable with reason**, or **open** in the eventual page packet. A row closes only after its packet and canonical field/action/authority mapping are reconciled. These are UX obligations, not database statuses.

| Profile | Design obligations |
| --- | --- |
| U: universal | Loading; empty; no matches; missing/partial source; failed load/retry; safe restricted/not-found; expired session; context switch without stale data; keyboard/focus/zoom/readability |
| L: lists | Filter sheet/apply/reset; URL/back navigation; allowed columns; ascending/descending sort; grouping if supported; saved views; page size/pagination; exact count and cross-page selection; stale refresh |
| F: forms | Known/unknown/estimated facts; conditional requiredness; validation; saved/dirty/unsaved; cancel/leave warning; submit progress/error; retry/idempotency; concurrent edits; success/return path |
| R: records | Source/current facts; versions/addenda/corrections; separately restricted links; history; signed/locked treatment; stale version refresh |
| D: documents/media | Manual entry/upload; progress/interruption/failure; scan/processing/retry; wrong subject/source; version; unavailable content; safe preview/download/release/retention restrictions |
| A: optional AI | Not requested/disabled/unavailable; permission and recording controls if applicable; processing/failure/retry; uncertain/conflicting/outdated proposals; source evidence; selective insert/dismiss; manual work preserved |
| P: approval/effect | Request/decision/execution duties; insufficient delegation; pending/declined/rework; changed evidence; exact target and history/retry; no invented universal second approver |
| T: schedule/movement | Requested/confirmed/arrived distinct; walk-ins; reschedule/cancel; partial source timing; responsibility/actual movement/receipt; administrative action does not prove clinical completion |
| M: money/stock | Control totals; partial quantities/allocation; reversal/correction; unmatched/wrong reference; authority; duplicate/concurrent effect; proposed versus executed movement |
| X: sharing/export/print | Exact recipient/purpose/authority/projection; requested/approved/produced/delivered distinctions; pending/failure/expiry; print layout; a link does not grant access |

Every page inherits U; other profiles apply to its actual actions, not by blanket assignment. AI is not required on every page. Per-page V/C/A/X duties remain in the exact linked mapping; shorthand function codes are not installed permissions.

## Ordered design packets

These are design dependencies, not a customer target or instruction to ship every destination. Basic setup is designed in W1 even when its directory/admin owner appears in W8. Existing auth/database/toolchain/execution proof gates still apply before runtime work.

| Wave | Work and dependencies | Design completion evidence |
| --- | --- | --- |
| W1 | Shared shell; login/context/recovery; first-run organisation/facility/services/people setup using existing auth/bootstrap/SSO owners | Full-size entry/setup path and failure/restriction states; no self-signup-to-admin |
| W2 | Lookup → registration → summary → permitted edits/contacts/documents; depends W1 | One fictional patient, uncertain-match/unknown-data/validation and manual/extraction branches |
| W3 | Requests/booking → booked/walk-in arrival → waiting → clinical start; depends W2 | Calendar/list/create/change/detail share records; no inferred no-show |
| W4 | Manual/assisted consultation → requests/prescription/document/referral → sign/addendum; depends W2/W3 | Optional assistance, source preservation and clear clinical/release authority |
| W5 | Admission/stay/nursing/medicines/movement/discharge/readiness; depends W4 | Separate actual events, responsibilities, incomplete work and departure |
| W6 | Lab/imaging, dispensing, stock and purchasing; depends actual request/source owners | Specimen/report/order/supply/stock, failure, return and amendment states |
| W7 | Charges/estimates/bills/funding/claims/collections/refunds/reconciliation/close | Trace source authority and actual money; partial/reversal/approval/duplicate cases |
| W8 | Management/workforce/support/directories/configuration/audit; setup subset already W1 | Scoped drill-down, accountable changes and operational exceptions |
| C1 | Home services when enabled | Accepted service, staff assignment, actual work and onward responsibility |
| C2 | Conditional specialist services | Dedicated specialty review before activating emergency/OT/ICU/maternity/blood/dialysis/death features |
| D1/D2 | Patient/helper, partner/company/public audiences | Deferred from current staff-web design; mobile deferred separately |

**Current review:** the [15-page saved-image/state review](first-flow-ui-specification.md#saved-image-and-page-state-review-1-december-2026) now records 16 concrete visual corrections and seven state requirements per page. This is a concept/specification review, not live browser or corrected-image proof. **Next visual correction packet is W1**, then W2 and W3. The broad representative image pass now spans the staff/conditional catalogue; the next pass is full-size normal/error/access review, not more undifferentiated boards. No broad UI scaffolding or hosted setup is authorised by this design checklist.

## First-flow refinement specification

[Login to signed consultation](first-flow-ui-specification.md) now specifies 15 existing page bindings, exact field/profile references, manual/optional AI paths, state responses and 22 planned acceptance cases. Ten concrete API/access/option gaps were identified; [nine manual gaps are now design-resolved](../architecture/execution/manual-flow-contract.md), with optional AI G09 deferred and runtime proof pending. This is specification work, not a completed full-size visual/state review; corresponding checkboxes stay open.

## Page-by-page checklist

Paths below remain the original proposals; the Local UI column and runtime overlay identify mounted routes, aliases and embedded slices. Record shorthand below comes from the canonical mapping, not an unrestricted read bundle or API DTO. Each row remains open until a full-size normal flow, applicable state packet, exact field/actions/authority and connected walkthrough are reviewed. Representative visuals alone do not close a row.

### Access and personal work

[Canonical pages](pages/access-and-personal-work.md) · Wave W1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `access.login` — Sign in<br>`/login` | Public gateway; own IAM session result | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/entry-and-setup-refined.png); full-size/state review open | Connected Local: `access.login` |
| [ ] | `access.context` — Choose working context<br>`/context` | IAM permitted scopes and own active context | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/entry-and-setup-refined.png); full-size/state review open | Partial Embedded: Sidebar Context; Primary On Entry |
| [ ] | `start.day` — My day<br>`/my-day` | BOOK/NEXT/STAY/HOMECARE work summaries appropriate to duty | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open | Connected Local: `start.day` |
| [ ] | `start.work` — My work<br>`/my-work` | NEXT and domain-assignment projection | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-02.png); full-size/state review open | Partial Local: clinical/follow-up work, personal home-service allocations/handovers and assigned request tabs; wider module allocation pending |
| [ ] | `start.team` — Team work<br>`/team-work` | NEXT/team allocation and narrow workload facts | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-02.png); full-size/state review open | Partial Local: lead workload view using canonical work-read/team-backlog preset, readable follow-up/request sources, owner/type/state sheet, exact source links and live owner updates. Follow-up handover proposals, acceptance/decline and stale-root protection now have local unit/browser proof; separate Home Services tab adds readable allocations/handovers without changing coordination reports; other work types and temporary cover remain open. [Queue proof](../engineering/evidence/ui-rebuild/team-work-182/README.md), [handover proof](../engineering/evidence/ui-rebuild/handover-183/README.md) |
| [ ] | `personal.inbox` — Notifications<br>`/notifications` | PERSONAL own notifications and safe source pointers | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open | Partial Local — scoped conversation and involved-participant handover updates, own read/unread state, bell and exact source links; no external delivery |
| [ ] | `personal.preferences` — My preferences<br>`/preferences` | PERSONAL own settings | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open | Partial Local — per-user table defaults, independent saved page views and reset; broader preferences deferred |
| [ ] | `personal.help` — Help and support<br>`/help` | Public guidance and own support request | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open | Partial Local — searchable role-filtered guidance, own request capture/history/notes, reasoned withdrawal/reopening and scoped related-page links. Shared queue controls include state/type filters; external support service and real access remain deferred |

### Patients and contextual patient pages

[Canonical pages](pages/patients-and-contextual-patient-pages.md) · Wave W2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `patient.list` — Patients<br>`/patients` | IDENT minimum local search/result fields | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open | Connected Local: `patient.list` |
| [ ] | `patient.new` — Register patient<br>`/patients/new` | IDENT permitted possible-match subset | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open | Connected Local: `patient.new` |
| [ ] | `patient.detail` — Patient summary<br>`/patients/{patient}/detail` | IDENT and separately permitted CARE/BOOK/STAY/MONEY summaries | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open | Connected Local: `patient.detail` |
| [ ] | `patient.edit` — Edit particulars<br>`/patients/{patient}/edit` | IDENT original particulars and correction evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open | Connected Local: `patient.edit` |
| [ ] | `patient.people` — Related people and contacts<br>`/patients/{patient}/people` | IDENT contact/relationship purpose; IAM authority outcome only if needed | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open | Connected Local: Existing Purpose-Specific Contacts; Canonical Registration Correction |
| [ ] | `patient.references` — Identifiers and source references<br>`/patients/{patient}/identifiers` | IDENT issuer/ref/source evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open | Connected Local: Issuer-Scoped Supplied References And Review Flags; No Automatic Identity Match |
| [ ] | `patient.appointments` — Patient appointments<br>`/patients/{patient}/appointments` | IDENT minimum; BOOK patient scoped | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open | Connected Local: Same Appointment Records And Shared Table Preferences |
| [ ] | `patient.care` — Clinical history<br>`/patients/{patient}/clinical-records` | IDENT; CARE/WORK/EVID/PLAN permitted history | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open | Connected Local: Scoped Consultation History, Signed Note/Addendum Links; Wider Clinical History Deferred |
| [ ] | `patient.plans` — Treatment plans<br>`/patients/{patient}/plans` | PLAN/DECIDE/WORK permitted versions | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open | Partial Local: Author-Owned Drafts, Immutable Revisions, Stable/Replacement Intent And Actual-Work Links; Decision/Consent Policy Deferred |
| [ ] | `patient.documents` — Patient documents<br>`/patients/{patient}/documents` | EVID metadata/permitted content; RELEASE | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open | Connected Local: Dedicated Context Page And Existing Local Attachment Flow |
| [ ] | `patient.funding` — Funding arrangements<br>`/patients/{patient}/funding` | FUND and permitted evidence; minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open | Partial Local: Multiple Supplied Arrangements, Exact Source Links And Immutable Revisions; Verification/Approval Deferred |
| [ ] | `patient.account` — Patient financial view<br>`/patients/{patient}/account` | MONEY/FUND authorised statement projection | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open | Partial Local: Estimate/Charge/Bill Review Drafts, Reported Collections And Supplied Hospital Financial Summaries; No Inferred Ledger Posting |
| [ ] | `patient.requests` — Patient requests and coordination<br>`/patients/{patient}/requests` | NEXT/RELEASE/EXCHANGE in patient-specific purpose | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open | Connected Local: Scoped Conversation, Recipient And Exact Patient/Stay/Consultation/Document Context |
| [ ] | `patient.uncertainty` — Registration review<br>`/patients/registration-review` | IDENT disputed source/particulars and evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open | Partial Local: Source-Bound Review Notes And Canonical Correction Links; No Merge/Resolution Policy |

### Appointments and arrival

[Canonical pages](pages/appointments-and-arrival.md) · Wave W3 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `schedule.calendar` — Appointments<br>`/appointments` | BOOK minimal patient/service and site | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open | Connected Local: `schedule.calendar` |
| [ ] | `schedule.requests` — Appointment requests<br>`/appointments/requests` | BOOK preference/recipient context | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open | Partial Local — request intake/detail, clarification/withdrawal history and same-source arranged appointment; no outbound messaging |
| [ ] | `schedule.new` — Request or arrange appointment<br>`/appointments/new` | IDENT minimum; service_session and offered service | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open | Connected Local: `schedule.new` |
| [ ] | `schedule.detail` — Appointment detail<br>`/appointments/{appointment}/detail` | BOOK request/arrangement/change and communication projection | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open | Connected Local: `schedule.detail` |
| [ ] | `schedule.change` — Change appointment<br>`/appointments/{appointment}/edit` | BOOK original/current arrangement; recipient context | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open | Partial Embedded: Appointment Detail — Reschedule Sheet |
| [ ] | `schedule.arrivals` — Arrivals and waiting work<br>`/arrivals` | BOOK attendance/queues minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open | Connected Local: `schedule.arrivals` |
| [ ] | `schedule.attendance` — Attendance detail<br>`/attendances/{attendance}/detail` | attendance and appointment_attendance_link; routing source | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open | Partial Embedded: Arrivals — Separate Routing |

### Clinical care and specialist context

[Canonical pages](pages/clinical-care-and-specialist-context.md) · Wave W4 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `clinical.work` — Consultation work<br>`/clinical/consultations` | CARE/BOOK assigned or accepted relevant work; minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open | Connected Local: `clinical.work` |
| [ ] | `clinical.detail` — Consultation record<br>`/clinical/consultations/{consultation}/detail` | CARE/PLAN/WORK/DECIDE/EVID relevant clinical context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open | Connected Local: `clinical.detail` |
| [ ] | `clinical.edit` — Clinical capture<br>`/clinical/consultations/{consultation}/edit` | CARE source context; permitted PLAN/EVID | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open | Connected Local: `clinical.edit` |
| [ ] | `clinical.amend` — Correction or addendum<br>`/clinical/consultations/{consultation}/addendum` | Original CARE and evidence version; amendment basis | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open | Partial Embedded: Consultation Editor — Addendum; independent observation correction preserves prior source versions without rewriting signed notes |
| [ ] | `clinical.plan` — Plan detail<br>`/clinical/plans/{plan}/detail` | PLAN/DECIDE/WORK and allowed assessment source | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open | Partial Local: Exact Plan Versions And Separately Recorded Actual Work; Drafts Only |
| [ ] | `clinical.planedit` — Plan revision<br>`/clinical/plans/{plan}/edit` | PLAN original intent/version; DECIDE scope | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open | Connected Local: Immutable Draft Revisions, Explicit Future-Intent Replacement And Revision Reason |
| [ ] | `clinical.workrecord` — Performed-work detail<br>`/clinical/performed-work/{work}/detail` | WORK/PLAN source and CARE/EVID context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open | Partial Local: Actual/Partial/Nonperformed Source Accounts, Corrections And Exact Plan Associations; Wider Specialty Detail Pending |
| [ ] | `clinical.prescription` — Prescription detail<br>`/clinical/prescriptions/{prescription}/detail` | PLAN instruction/version and relevant CARE | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open | Partial Local: Manual Draft/Review/Issue And Preserved Instruction Versions; No Dispensing Or Clinical Safety Certification |
| [ ] | `clinical.investigations` — Investigation requests<br>`/clinical/investigations` | PLAN requested items, LABREC/IMAGE return state and EVID | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open | Partial Local: Patient/Consultation And Hospital Investigation Capture, Item Cancellation And Source Report Receipt; Explicit Native Laboratory/Imaging Receipt And Independent Review |
| [ ] | `clinical.request` — Investigation request detail<br>`/clinical/investigations/{request}` | PLAN request/items and accepted receiver/exchange context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open | Partial Local: Patient/Consultation Or Hospital Request Context, Item Cancellation, Source Report Receipt And History; Explicit Native Laboratory/Imaging Receipt And Independent Review |
| [ ] | `clinical.results` — Results awaiting review<br>`/clinical/results-review` | EVID latest relevant versions and clinical_review links | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open | Partial Local: Exact Received Report Versions Without Review; Broader Diagnostic Sources Pending |
| [ ] | `clinical.review` — Result review detail<br>`/clinical/result-reviews/{review}/detail` | EVID exact version plus clinical context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open | Partial Local: Exact Report-Version Review At Explicit Request/Item/Version Route; No Fabricated Review ID |
| [ ] | `clinical.followup` — Follow-up work<br>`/clinical/follow-up` | follow_up_item/plan links/handoff_record and limited source | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open | Partial Local: Exact-Source Proposal, Named Receiver Acceptance, Progress/Resolution Evidence And Preserved History; Real Delegation Deferred |

### Records coordination and document work

[Canonical pages](pages/records-coordination-and-document-work.md) · Wave W4 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `records.documents` — Document work<br>`/records/documents` | EVID metadata/source versions and linked purpose; RELEASE | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open | Partial Local: Received Document Queue; Wider Indexing/Version/Release Work Deferred |
| [ ] | `records.document` — Document detail<br>`/records/documents/{document}` (legacy `/detail` redirects) | Exact EVID content/version and provenance; RELEASE decisions | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/document-manual-and-extraction.png); states open | Partial Local: Exact Received File Metadata And Integrity-Checked Download; Release Policy Deferred |
| [ ] | `records.referrals` — Referrals and transfers<br>`/coordination/referrals` | NEXT/EXCHANGE referral/transfer request and minimal CARE selection | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open | Partial Local — source request, exact document selection, independent receiving response/departure/arrival/responsibility evidence and history; no outbound sharing or admission |
| [ ] | `records.referral` — Referral/transfer detail<br>`/coordination/referrals/{referral}` (legacy `/detail` redirects) | NEXT/EXCHANGE/EVID exact packet and sender/receiver facts | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open | Partial Local — source request, exact document selection, independent receiving response/departure/arrival/responsibility evidence and history; no outbound sharing or admission |
| [ ] | `records.requests` — Information requests<br>`/coordination/requests` | NEXT/EXCHANGE purpose/context and permitted conversation metadata | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open | Connected Local: Participant Queue At Existing `/operations/requests` URL |
| [ ] | `records.request` — Request conversation<br>`/coordination/requests/{request}` (legacy `/detail` redirects) | Scoped conversation/messages/EVID and anchor facts | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open | Connected Local: Replies, Scoped Attachments, Explicit Closure/Reopening And Preserved History |
| [ ] | `records.release` — Record-sharing requests<br>`/records/sharing` | RELEASE requests/claimed authority and selection state | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open | Partial — scoped local request queue/capture with shared selection-account toolbar; participant review only; no actual release or server enforcement |
| [ ] | `records.releasedetail` — Sharing request detail<br>`/records/sharing/{request}` (legacy `/detail` redirects) | RELEASE verified basis, exact EVID selection/recipient/version | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open | Partial — versioned exact metadata selection, reviewer checks/approval and separately linked release/receipt accounts; real files and authority policy deferred |
| [ ] | `records.corrections` — Record correction requests<br>`/records/corrections` | RELEASE/IDENT/source correction request and evidence | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open | Partial — Local scoped correction queue with linked-result/response toolbar, patient/document-context capture, exact source revision/hash basis, source-owner responses and later compatible result links; no universal source overwrite. Broader sources, delegated policy and files remain |

### Hospital care

[Canonical pages](pages/hospital-care.md) · Wave W5 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `hospital.admissions` — Admission work<br>`/hospital/admissions` | STAY recommendation/administrative context; minimum IDENT/FUND subset | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open | Connected Local: `hospital.admissions` |
| [ ] | `hospital.new` — Record admission<br>`/hospital/admissions/new` | IDENT/STAY recommendation/source; relevant service/location | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open | Partial Local — source recommendation intake for scoped hospital patient; actual admission remains separate |
| [ ] | `hospital.stay` — Stay detail<br>`/hospital/stays/{stay}` | inpatient_stay, permitted STAY/CARE/PLAN/MONEY summaries | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open | Connected Local: `hospital.detail` |
| [ ] | `hospital.wards` — Wards and beds<br>`/hospital/wards` | STAY location/allocation/occupancy/readiness; minimal IDENT | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open | Partial Local — same-source bed board, allocation versus occupancy and ward links |
| [ ] | `hospital.ward` — Ward work<br>`/hospital/wards/{ward}/detail` | STAY assignment/pending care and required instruction projection | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open | Partial Local — scoped ward-label bed view; staff allocation and full ward work remain |
| [ ] | `hospital.nursing` — Nursing work<br>`/hospital/nursing` | STAY/MEDADMIN/NEXT assigned nursing work | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open | Partial Local — active stays, current occupancy and current-bed nursing receipt; individual duty assignment remains |
| [ ] | `hospital.care` — Stay care record<br>`/hospital/stays/{stay}/care` | CARE/WORK/EVID/DECIDE in stay context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open | Partial Local — dedicated same-stay investigation page; wider nursing/clinical capture remains |
| [ ] | `hospital.medicines` — Stay medicine record<br>`/hospital/stays/{stay}/medicines` | MEDADMIN current order and supply/version evidence | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open | Partial Local — dedicated original medicine order/supply/administration panel; broader medicine records remain |
| [ ] | `hospital.movement` — Stay movement<br>`/hospital/stays/{stay}/movements` | STAY sender/receiver/location/care context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open | Partial Embedded: Stay Detail — Allocation/Actual Movement |
| [ ] | `hospital.dischargework` — Discharge work<br>`/hospital/discharges` | STAY pending decision/summary/onward work; finance indicator only as allowed | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open | Connected Local: `hospital.discharges` |
| [ ] | `hospital.discharge` — Discharge record<br>`/hospital/stays/{stay}/discharge` | STAY summary source, CARE/PLAN/EVID and NEXT | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open | Partial Local — dedicated decision, versioned summary and departure controls using original owner |
| [ ] | `hospital.readiness` — Bed turnover and readiness<br>`/hospital/bed-readiness` | STAY vacancy and SUPPORTREC work/resource context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open | Partial Local — dedicated vacancy/cleaning/ready-check history and scoped capacity view; wider support readiness remains |

### Laboratory and imaging

[Canonical pages](pages/laboratory-and-imaging.md) · Wave W6 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `lab.requests` — Laboratory requests<br>`/diagnostics/laboratory/requests` | LABREC source/accepted request/item and minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open | Connected Local: scoped intake queue with source-only or local patient context and independent item decisions |
| [ ] | `lab.new` — Laboratory intake<br>`/diagnostics/laboratory/requests/new` | IDENT local minimum and source request evidence | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open | Connected Local: manual source request with multiple items and separate testing/reporting organisations |
| [ ] | `lab.request` — Laboratory request detail<br>`/diagnostics/laboratory/requests/{request}` | LABREC items/specimen/report status; relevant EVID | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open | Connected Local: request/item decisions, specimens, source work and report history |
| [ ] | `lab.collection` — Collection work<br>`/diagnostics/laboratory/collections` | LABREC requested item, specimen/container/assignment | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open | Connected Local: accepted-item queue; recorded/rejected specimens remain independent |
| [ ] | `lab.specimen` — Specimen detail<br>`/diagnostics/laboratory/specimens/{specimen}` | specimen/custody/lineage/work links and source item | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open | Partial Local: collection, separate receipt/rejection and explicit recollection; transport/custody lineage remain |
| [ ] | `lab.processing` — Laboratory work<br>`/diagnostics/laboratory/work` | LABREC accepted analytical items and relevant EVID | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open | Partial Local: accepted-item work queue and source outcome capture; source suitability basis required for performed work; own analytical/QC systems remain |
| [ ] | `lab.reportedit` — Report preparation<br>`/diagnostics/laboratory/reports/{report}/edit` | LABREC source result and EVID version | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open | Partial Local: immutable source report versions bound to exact source work; amendment reason/stale/retry guards |
| [ ] | `lab.releasework` — Report review and release<br>`/diagnostics/laboratory/report-release` | EVID report version, analytical review evidence and permitted recipient | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open | Partial Local: source verification/issue queue; clinical signatory privileges and actual delivery remain deferred |
| [ ] | `lab.report` — Laboratory report detail<br>`/diagnostics/laboratory/reports/{report}` | Released/superseded EVID and source report evidence | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open | Partial Local: exact historical content and source verification/issue events; version selection uses exact URLs |
| [ ] | `lab.referral` — Referral laboratory work<br>`/diagnostics/laboratory/referrals` | LABREC outgoing items/custody, received external report and exchange | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open | Partial — accepted-item outside-work queue/capture, separate dispatch/receipt, source report/amendment and query/reply history; no local testing or clinical review inference |
| [ ] | `imaging.requests` — Imaging requests<br>`/diagnostics/imaging/requests` | IMAGE request/schedule/minimum patient/service context | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open | Connected Local: scoped source intake queue and request event history; requested imaging remains separate from studies |
| [ ] | `imaging.study` — Imaging study detail<br>`/diagnostics/imaging/studies/{study}` | IMAGE actual study and EVID image/archive references | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open | Partial Local: source acquisition/outcome, actual target/side/performer uncertainty, issuer/reference and correction history; PACS/protocol integration remains |
| [ ] | `imaging.reports` — Imaging reporting work<br>`/diagnostics/imaging/reporting` | IMAGE/EVID draft/version and relevant clinical source | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open | Partial Local: recorded-study queue and supplied report artifact links; own reporting/signatory/delivery workflow remains |
| [ ] | `imaging.report` — Imaging report detail<br>`/diagnostics/imaging/reports/{report}` | Released EVID report and allowed study links | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open | Partial Local: immutable supplied report, explicit amendment predecessor/successor and same-patient source document link; no clinical review inferred |

### Pharmacy and stock purchasing

[Canonical pages](pages/pharmacy-and-stock-purchasing.md) · Wave W6 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `pharmacy.work` — Dispensing work<br>`/pharmacy/dispensing` | SUPPLY current prescription/source and remaining actual supply | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open | Partial Local: exact issued-instruction and recorded-supply queues, same-version/unit handover quantities; no automatic remaining entitlement |
| [ ] | `pharmacy.new` — New supply or sale<br>`/pharmacy/supplies/new` | SUPPLY prescription context as applicable; STOCK eligible item/batch; price | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open | Partial Local: preparation linked to an exact issued prescription line and optional stock holding; external sale/prescription and operational pharmacist approval remain |
| [ ] | `pharmacy.detail` — Supply detail<br>`/pharmacy/supplies/{supply}/detail` | SUPPLY actual items/batches/version; MONEY appropriate receipt | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open | Partial Local: preparation, exact instruction, separate evidenced source handover and existing stock movement links; pricing/billing/clinical supply authority remain |
| [ ] | `pharmacy.returns` — Pharmacy returns<br>`/pharmacy/returns` | SUPPLY original transaction and STOCK/MONEY relevant facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open | Partial Local: scoped return requests and distinct source receipts, linked original handover; no automatic restock, refund or return entitlement |
| [ ] | `pharmacy.fulfilment` — Fulfilment work<br>`/pharmacy/fulfilment` | Accepted SUPPLY request/delivery and minimal recipient contact | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open | Partial — supply-linked collection/delivery requests, source handoff/receipt/return accounts, exact-unit evidence review and preserved corrections; no stock, refund or clinical action |
| [ ] | `stock.balance` — Stock<br>`/stock` | STOCK item/batch/location projection | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open | Partial Local: scoped source holding/balance queue, exact same-unit quantities and latest recorded availability; certified warehouse balance remains |
| [ ] | `stock.batch` — Batch detail<br>`/stock/batches/{batch}/detail` | STOCK batch source/movements and product description | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open | Partial Local: opening context, source movements/reversals and availability history in guarded tabs; no inferred supplier or patient transaction |
| [ ] | `stock.expiry` — Stock exceptions<br>`/stock/exceptions` | STOCK exceptions and source counts/condition | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open | Partial Local: source hold/unknown-availability and negative-balance exceptions; configured expiry/recall/quality policies remain |
| [ ] | `purchase.requests` — Purchase requests<br>`/purchasing/requests` | PURCHASE indent/service need and relevant stock | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open | Partial Local: scoped purchase requests with independently identified items, catalogue optional, requested purpose/quantity/unit and bidirectional order context; approvals and wider fulfilment remain |
| [ ] | `purchase.orders` — Purchase orders<br>`/purchasing/orders` | PURCHASE approved/proposed orders | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open | Partial Local: scoped order queue with latest version/source-issue context and shared table controls; own approval/issuance/vendor commitment remains |
| [ ] | `purchase.new` — Prepare purchase order<br>`/purchasing/orders/new` | PURCHASE supplier terms plus STOCK product need | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open | Partial Local: versioned order draft with exact requested-item associations, separate unit price/currency/basis and reasoned revision; no send, stock or payable side effects |
| [ ] | `purchase.order` — Purchase order detail<br>`/purchasing/orders/{order}/detail` | PURCHASE order/version/receipts and remaining obligation | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open | Partial Local: immutable exact-version routes, documentary source issue, prior-version history and linked deliveries; actual approval/contract and remaining-obligation calculations remain |
| [ ] | `purchase.receipts` — Goods receipts<br>`/purchasing/receipts` | PURCHASE expected delivery; STOCK delivered facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open | Partial Local: delivered item/quantity/unit/custody/source, exact issued order version and separately evidenced accepted/rejected/held portions; unmatched delivery, corrections/inspection authority, stock receipt and supplier finance remain |
| [ ] | `stock.movements` — Issues and transfers<br>`/stock/movements` | STOCK source/destination item/quantity | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open | Partial Local: scoped source movement/reversal queue with exact numeric sorting/grouping; paired transfers/receipts/reservations remain |
| [ ] | `stock.counts` — Stock counts<br>`/stock/counts` | STOCK recorded and counted quantity/source | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open | Partial Local: scoped source physical counts with captured opening/movement comparison basis, exact same-unit difference and linked source corrections; no automatic stock adjustment or quality change |
| [ ] | `purchase.returns` — Supplier returns<br>`/purchasing/returns` | PURCHASE delivery/return and supplier credit facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open | Partial Local: exact goods-receipt link, return request, independent source handover and supplier receipt evidence; no automatic restock, outflow, supplier acceptance/credit, entitlement or refund |

### Billing funding and accounts

[Canonical pages](pages/billing-funding-and-accounts.md) · Wave W7 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `finance.estimates` — Estimates<br>`/billing/estimates` | MONEY estimate/rate version and allowed PLAN item description | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open | Partial Local: scoped patient-linked estimate queue with version and unpriced-item context; own quotation issue/acceptance and wider estimates remain |
| [ ] | `finance.estimate` — Estimate detail<br>`/billing/estimates/{estimate}/detail` | estimate_version/item links, SETUP rate and source scope | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open | Partial Local: exact planned-item/version links, explicit pricing assumptions and stated amounts, unknowns retained, independent stated total versus known line sum and immutable revisions; no completion, bill or posting inferred |
| [ ] | `finance.charges` — Charges for review<br>`/billing/charges` | charge_item/work links and minimum service evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open | Partial Local: service-charge drafts from current complete/partial clinical work; explicit scope/pricing, exact work version, revisions and missing-price/newer-source/overlap review context; other charge types and approval/filing remain |
| [ ] | `finance.bills` — Bills<br>`/billing/bills` | bill/bill_item and permissible financial identifiers | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open | Partial Local: patient-scoped bill review drafts with selected-charge totals and draft/frozen context; actual issued bills, interim/consolidated/tax/numbering/authority and balance projections remain |
| [ ] | `finance.bill` — Bill detail<br>`/billing/bills/{bill}/detail` | bill/items/charge links, relevant allocations and correction evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open | Partial Local: exact charge/work snapshots, immutable versions and local freeze-for-review with price/currency/source/duplicate holds; freeze creates no invoice issue, payer liability, collection, allocation or posting |
| [ ] | `finance.funding` — Funding work<br>`/billing/funding` | FUND relevant arrangement/member/service and query state | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open | Partial Local — scoped source funding work, exact optional arrangement version, independent queries/responses/decisions and review context; no live payer work |
| [ ] | `finance.fundingcase` — Funding case detail<br>`/billing/funding/{case}/detail` | FUND exact source/outcome/evidence and minimal care selection | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open | Partial Local — original source scope, immutable arrangement snapshot, attributed activity/window/amount context and patient links; no entitlement, submission, posting or liability inference |
| [ ] | `finance.claims` — Claims and payer queries<br>`/billing/claims` | FUND packet/query/decision with MONEY claim responsibility | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open | Partial Local — supplied claim queue/intake with issuer-scoped reference, payer/claimant/recipient, optional funding context and source activity; no own outgoing submission |
| [ ] | `finance.claim` — Claim detail<br>`/billing/claims/{claim}/detail` | FUND exact packet/version and outside receipt/decision; MONEY reference | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open | Partial Local — immutable reported claim, captured funding context and independent source receipt/query/decision/payout evidence with patient links; no invoice, posting, live filing or final status policy |
| [ ] | `finance.collections` — Collections and advances<br>`/billing/collections` | collection/source/mode/payer and application state | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open | Partial Local: patient-linked/unmatched reported payment/advance queue, separately evidenced receipt and exception context, issuer-scoped reference warnings and patient-account links; no automatic collection posting or bill allocation |
| [ ] | `finance.collection` — Collection detail<br>`/billing/collections/{collection}/detail` | collection, payment_allocation and permitted receipt/source evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open | Partial Local: original payment report, actual receipt/exception evidence, amount/currency differences and append-only clarification/reversal history; one collection is not summed again for each evidence record; receipt production, allocation, refund and settlement authority remain |
| [ ] | `finance.applications` — Allocation work<br>`/billing/allocations` | collection/payment_allocation/bill relevant open amounts | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open | Partial Local UI: scoped supplied-summary review, source controls and actual patient-account links; unknown dates/balances remain unknown. No posting or collection authority. |
| [ ] | `finance.receivables` — Receivables<br>`/accounts/receivables` | MONEY supported balance and FUND responsibility/source | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open | Partial Local UI: scoped supplied-summary review, source controls and actual patient-account links; unknown dates/balances remain unknown. No posting or collection authority. |
| [ ] | `finance.payables` — Supplier and partner obligations<br>`/accounts/payables` | PURCHASE accepted invoice/credit and MONEY external obligation | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open | Partial Local UI: supplied obligation intake/detail, exact order and receipt snapshots, separate acceptance/dispute/credit/payment evidence and history; no inferred balance, posting or actual payment. |
| [ ] | `finance.refunds` — Credits and refunds<br>`/billing/refunds` | refund_request/decision/payout and linked source collection | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open | Partial Local — scoped credit/refund source request queue/intake, optional patient/collection association and independent source progress; no live approval or payout |
| [ ] | `finance.refund` — Refund detail<br>`/billing/refunds/{refund}/detail` | refund_request/source links, decision and confirmed payout evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open | Partial Local — original request and exact collection evidence at capture, supplied decision/internal credit/reported payout/recipient evidence history and patient/collection links; no money posting |
| [ ] | `finance.settlement` — Collection settlement<br>`/accounts/settlements` | MONEY collections, custody batches and provider/bank source | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open | Partial Local UI: scoped settlement-source intake, original collection snapshots, independent bank/custody evidence, exact numeric comparisons and attributable review/history; no posting, inferred match or period close. |
| [ ] | `finance.reconciliation` — Reconciliation<br>`/accounts/reconciliation` | MONEY/PURCHASE/FUND opening/movement/closing support | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open | Partial Local UI: scoped settlement-source intake, original collection snapshots, independent bank/custody evidence, exact numeric comparisons and attributable review/history; no posting, inferred match or period close. |
| [ ] | `finance.period` — Period review<br>`/accounts/periods/{period}/detail` | MONEY supported period position and unresolved items | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open | Partial — scoped signed-position snapshots, exact source comparison, settlement evidence and version-bound review/close/reopen accounts; no ledger posting, lock or accounting approval |

### People support and management

[Canonical pages](pages/people-support-and-management.md) · Wave W8 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `people.staff` — Staff<br>`/people/staff` | PEOPLE operational directory; contact/assignment subset | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open | Partial Local UI: administrative staff/person views reuse scoped professional-directory records and canonical fields; formal engagement, responsibility, credentials, attendance and restricted pay remain separate pending work. |
| [ ] | `people.person` — Staff detail<br>`/people/staff/{person}/detail` | PEOPLE engagement/assignment/credential verification; pay fields separately restricted | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open | Partial Local UI: administrative staff/person views reuse scoped professional-directory records and canonical fields; formal engagement, responsibility, credentials, attendance and restricted pay remain separate pending work. |
| [ ] | `people.assignments` — Assignments and cover<br>`/people/assignments` | PEOPLE site/service responsibility and cover; minimal competence outcome | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open | Partial Local: independent clinic responsibilities and cover source context; exact engagement basis, immutable revisions; no roster or grants |
| [ ] | `people.attendance` — Staff attendance work<br>`/people/attendance` | PEOPLE own/required attendance and discrepancy source | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open | Partial Local: source-attributed attendance, declaration and duty-plan records with corrections; exact responsibility links; no roster, hours or payroll certification |
| [ ] | `people.payroll` — Payroll interface work<br>`/people/payroll` | PEOPLE approved inputs and restricted external payroll result | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open | Partial — restricted exact-engagement pay-input versions and separate external result/instruction/debit/credit/return source accounts; late evidence stays on its original input; no calculation or payment |
| [ ] | `support.equipment` — Equipment<br>`/support/equipment` | DEVICE unit/service history and SUPPORTREC work | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open | Partial Local: physical-unit identity, optional catalogue snapshot, service/check/custody/availability source history; later activity review; no technical or clinical certification |
| [ ] | `support.facilities` — Facilities work<br>`/support/facilities` | SUPPORTREC affected site/space/utilities and work | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open | Partial Local: fault/request, responsibility acceptance, repair/check/closure and recurring-problem evidence; no safety or resource-readiness certification |
| [ ] | `support.services` — Support service work<br>`/support/services` | SUPPORTREC diet/linen/waste/transport/CSSD request/custody | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open | Partial Local: linen and waste custody, source comparisons, plus versioned sterile-set definitions, physical packs, processing evidence, source dispositions and separate handoff/use/return accounts; dietary requests/instruction changes/meal-source handoffs included; patient-transport request/journey-source pages linked; verified technical decisions, dietary clinical/contractor and real transport controls unfinished |
| [ ] | `support.incidents` — Incidents<br>`/support/incidents` | Restricted SUPPORTREC event/evidence and required care context | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open | Partial — reporter/receiver-scoped report queue/capture/detail, restricted investigation/action/effectiveness accounts and exact source links; no clinical or statutory decision |
| [ ] | `support.grievances` — Grievances<br>`/support/grievances` | Restricted SUPPORTREC complaint/source/contact/action | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open | Partial — separate grievance queue/capture/detail, owner-only versus shared accounts, linked questions/replies and response/receipt history; real field/access enforcement deferred |
| [ ] | `management.overview` — Management overview<br>`/reports/overview` | ANALYTICS approved scoped aggregate definitions/results/freshness | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open | Partial Local: `management.overview` now mounts at `/reports/overview` with existing scoped flow/work/stock/financial definitions and related report links; broader trends, metrics and exports remain open. |
| [ ] | `management.flow` — Patient-flow reports<br>`/reports/patient-flow` | BOOK/STAY/CARE scoped derived measures and quality counts | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open | Partial Local UI: bounded date-range snapshots with explicit cohort definitions, site-timezone date bases, current latest-note distinctions and same-record drill-downs; not a historical funnel or complete hospital flow report. |
| [ ] | `management.finance` — Financial reports<br>`/reports/finance` | MONEY/FUND/PURCHASE authorised aggregates and exceptions | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open | Partial Local UI: scoped financial-source snapshot, separate supported patient/employer summary balances and unsummed source-report index with original-record links; revenue, aging, cashflow and period close remain open. |
| [ ] | `management.resources` — Resource reports<br>`/reports/resources` | STOCK/DEVICE/PEOPLE authorised operational aggregates | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open | Partial Local UI: scoped immutable report snapshots, explicit stock or follow-up/conversation cohort definitions, source refresh signalling and same-record drill-downs; wider resource/exception reporting remains. |
| [ ] | `management.work` — Work and exception reports<br>`/reports/work` | NEXT/EXCHANGE/support scoped workload/response/insight evidence | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open | Partial Local UI: scoped immutable report snapshots, explicit stock or follow-up/conversation cohort definitions, source refresh signalling and same-record drill-downs; wider resource/exception reporting remains. |
| [ ] | `management.saved` — Saved reports and exports<br>`/reports/saved` | ANALYTICS own/explicitly shared report selections/export runs | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open | Partial Local UI: actor/clinic-owned saved date/cohort selections, validated normal-report URLs, rename/archive/restore and version history; results, sharing and exports remain separate and open. |

### Directories configuration and administration

[Canonical pages](pages/directories-configuration-and-administration.md) · Wave W8 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `directory.organisations` — Organisations and facilities<br>`/directories/facilities` | SETUP approved party/facility/site directory projection | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open | Connected Local: `directory.facilities` |
| [ ] | `directory.doctors` — Doctors and professionals<br>`/directories/professionals` | PEOPLE approved professional directory/credential outcome | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open | Connected Local: `directory.professionals` |
| [ ] | `directory.services` — Services and procedures<br>`/directories/services` | SETUP offered service/version and delivery scope | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open | Connected Local: `directory.services` |
| [ ] | `directory.tests` — Tests and panels<br>`/directories/tests` | SETUP/LABREC catalogue panels/specimen descriptions | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open | Connected Local: `directory.tests` |
| [ ] | `directory.products` — Medicines products and devices<br>`/directories/products` | product_definition and applicable supply catalogue | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open | Connected Local: `directory.products` |
| [ ] | `directory.payers` — Payers schemes and employers<br>`/directories/funding-parties` | FUND/SETUP approved payer/scheme/employer identifiers and aliases | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open | Connected Local: `directory.payers` |
| [ ] | `directory.partners` — Partner businesses<br>`/directories/partners` | SETUP/PURCHASE/EXCHANGE permitted partner service/contact | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open | Connected Local: `directory.partners` |
| [ ] | `directory.codes` — Classifications and terminology<br>`/directories/classifications` | SETUP approved classification/version/licence metadata | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open | Connected Local: `directory.codes` |
| [ ] | `directory.detail` — Directory entry detail<br>`/directories/{kind}/{entry}/detail` | Exact permitted directory kind/entry/source projection | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open | Connected Local: `directory.detail` |
| [ ] | `admin.facility` — Organisation and service setup<br>`/administration/facility` | SETUP approved operating/site/department/service version and authority evidence | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open | Partial Local: Facility Context And Service Offerings |
| [ ] | `admin.schedules` — Schedules and calendars<br>`/administration/schedules` | service_session and service/site capacity context | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open | Connected Local: Dated Sessions, Linked Booking Capacity, Close/Reopen; Earlier Unlinked Bookings Explicit |
| [ ] | `admin.rates` — Rates and funding configuration<br>`/administration/rates` | SETUP rate/package/funding terms/version/policy | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open | Partial Local: Supplied Version And Immutable Decimal-Preserving Draft Revisions; Publication/Funding Policies Deferred |
| [ ] | `admin.users` — Users and access<br>`/administration/access` | IAM current grants/delegation/subject-purpose links and requests | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open | Partial Local: Scoped Fictional Account/Page Visibility; No Real Grant Changes |
| [ ] | `admin.templates` — Templates and options<br>`/administration/templates` | SETUP approved form/code/template versions and source bindings | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open | Partial — versioned plain-text message and option-set definitions, allowlisted previews, semantic chip tones and exact-version approval accounts; no active workflow binding or dispatch |
| [ ] | `admin.integrations` — Connections and delivery exceptions<br>`/administration/connections` | EXCHANGE connection status/configuration metadata and permitted exceptions | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open | Partial — versioned connection metadata and source delivery-exception queue/history, exact captured version, uncertainty/retry-review accounts; no credentials, probes or provider sends |
| [ ] | `admin.audit` — Access and change audit<br>`/administration/audit` | IAM/action/change/export audit projection with redacted payload | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open | Partial Local: Scoped Directory/Calendar/Tariff/Appointment Changes; Access/Export Audit Deferred |
| [ ] | `admin.stewardship` — Data stewardship<br>`/administration/data-stewardship` | RELEASE hold/retention/export/recovery and system source evidence | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open | Partial: local preservation/retention/export/recovery review queue, capture and source history; exact document metadata and linked evidence gaps tested. No actual holds, exports, destruction or restores. |

### Home services

[Canonical pages](pages/home-services.md) · Wave C1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `home.intake` — Home-service enquiries and requests<br>`/home-services/requests` | HOMECARE minimal request/source and IDENT purpose | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open | Partial — Local scoped queue/capture, optional patient and source context; query/reply and bounded acceptance browser-proven. Real routing/assessment/files remain |
| [ ] | `home.request` — Home-service request detail<br>`/home-services/requests/{request}` (legacy `/detail` redirects) | HOMECARE request/assessment/accepted scope; source EVID | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open | Partial — Local detail/history/activity, independent decision accounts and exact earlier-account links; no automatic booking, assignment, clinical or financial action |
| [ ] | `home.agreements` — Service arrangements<br>`/home-services/arrangements` | HOMECARE agreed scope/schedule/payer and source version | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open | Partial — Local scoped arrangement queue/capture, readable links and source account/version context; real commercial execution and scheduling remain |
| [ ] | `home.arrangement` — Service arrangement detail<br>`/home-services/arrangements/{arrangement}` (legacy `/detail` redirects) | HOMECARE arrangement/version and relevant PLAN/FUND | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open | Partial — Versioned source scope, exact request acceptance snapshot, explained revisions and newer-request notices; actual authority, files and billing remain |
| [ ] | `home.schedule` — Service schedule<br>`/home-services/schedule` | HOMECARE accepted work/availability and PEOPLE competence projection | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open | Partial — Local scoped allocation list/capture/revise, exact arrangement version and explicit local date range; real capacity/competence and operational booking controls remain |
| [ ] | `home.field` — My field work<br>`/home-services/my-work` | Own HOMECARE assignment, minimal location/contact and current instruction | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open | Partial — Current assignee-only field queue, separate own acceptance/contribution accounts and readable links; real field access, offline and location functions remain |
| [ ] | `home.service` — Service occurrence detail<br>`/home-services/services/{service}` (legacy `/detail` redirects) | HOMECARE occurrence; relevant CARE/PLAN/WORK/DECIDE/EVID | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open | Partial — Allocation/source-version history, independent acceptance/arrival/work/interruption/departure and cancellation accounts, stale guards; full clinical documentation/files and handover acceptance remain |
| [ ] | `home.pending` — Pending handovers and cover<br>`/home-services/handovers` | NEXT/HOMECARE unresolved item and assignment | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open | Partial — Local pending/all-handovers queue, service-version context, sender request, named-receiver acceptance/decline/progress/completion and retained source history. Actual cover assignment, general files and real access remain |
| [ ] | `home.equipment` — Equipment supply and custody<br>`/home-services/equipment` | DEVICE custody/use and relevant rental obligation | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open | Partial — Local supply/custody queue, optional exact service/unit snapshots and independent delivery/receipt/use/return/check accounts. Linked receipt-gap checks retain source history; actual device-use/technical decisions, rental finance and files remain |

### Conditional specialist destinations

[Canonical pages](pages/conditional-specialist-destinations.md) · Wave C2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `specialty.emergency` — Emergency/casualty work<br>`/care/emergency` | Restricted IDENT/CARE/STAY/WORK relevant emergency context | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open | Partial: hospital source-context queue/capture/detail; independent entrance/team/packet/work handoffs and patient-record navigation tested. No triage, clinical decision or automatic admission. |
| [ ] | `specialty.ot` — Operation theatre work<br>`/care/operation-theatre` | PLAN/WORK/DECIDE/STAY/support relevant procedure context | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open | Partial: local procedure-coordination queue/capture/detail, exact plan/work-version snapshots, schedule changes and linked recovery-source accounts. No operative/anaesthesia or readiness/consent decisions. |
| [ ] | `specialty.critical` — Critical-care work<br>`/care/critical-care` | CARE/STAY/PLAN/MEDADMIN/NEXT relevant assigned care | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open | Partial: exact stay-basis source-context queue/capture/detail, independent team/task/transfer accounts and existing care/medicine links. No ICU admission, clinical monitoring/escalation or automatic movement. |
| [ ] | `specialty.maternity` — Maternity and newborn work<br>`/care/maternity-newborn` | Separately scoped maternal/newborn IDENT/CARE/PLAN/WORK | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open | Partial: maternal/child source-context queue/capture/detail; separate provisional registration, explicit child associations, retained clarification history and independent patient availability. Full clinical/civil workflows remain open. |
| [ ] | `specialty.blood` — Blood-centre work<br>`/care/blood-centre` | C blood component/request/custody; relevant WORK/DECIDE | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open | Partial: local request capture, supplier-scoped component references, exact linked issue/ward receipt, unused-return and notification accounts with preserved history. Shared contextual shell; no compatibility, clinical issue approval, donor access or stock/transfusion engine. |
| [ ] | `specialty.dialysis` — Dialysis service work<br>`/care/dialysis` | PLAN/WORK/DEVICE/NEXT relevant sessions and custody | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open | Partial: outpatient-capable source session queue/capture/detail, exact plan/work snapshots, interruptions/end and independent duration evidence. No treatment, completed-course count, machine readiness or automatic charges. |
| [ ] | `specialty.death` — Death and mortuary records<br>`/care/death-mortuary` | Restricted C death/custody/civil source; STAY relevant fact | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open | Partial: local request/declaration-reference capture, separately linked forwarding/decision/custody/hold/handover/civil accounts and preserved history. Shared contextual shell; no declaration, release permission or civil/legal certification. |

### Patient and authorised helper surface

[Canonical pages](pages/patient-and-authorised-helper-surface.md) · Wave D1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `portal.login` — Patient sign in<br>`/login` | Public patient gateway; own IAM session outcome | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.context` — Choose patient context<br>`/people` | IAM own accepted patient/representative contexts, minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.home` — Home<br>`/home` | Explicit permitted BOOK/EVID/MONEY/NEXT patient projection | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.appointments` — My appointments<br>`/appointments` | BOOK own permitted request/arrangement subset | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.book` — Request appointment<br>`/appointments/new` | SETUP public/allowed service; minimum own patient context | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.appointment` — Appointment detail<br>`/appointments/{appointment}/detail` | BOOK permitted arrangement/communication | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.records` — My released records<br>`/records` | Explicit released permitted EVID index/version | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.document` — Released record detail<br>`/records/{document}/detail` | Exact permitted released EVID/version and amendment notice | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.money` — Bills and payments<br>`/payments` | Permitted MONEY bills/receipts/responsibility summary | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.bill` — Bill detail<br>`/bills/{bill}/detail` | Own permitted bill/receipt details and responsibility | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.requests` — My requests<br>`/requests` | Own permitted NEXT/RELEASE request index | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.request` — Request detail<br>`/requests/{request}/detail` | Own request/recipient-visible messages and EVID | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.services` — Home collection and home services<br>`/services` | HOMECARE/LABREC own accepted/requested service projection | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `portal.profile` — My account and sharing<br>`/account` | SELF account contact and accepted IAM relationship scope | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience | Deferred Audience |

### Conditional partner company and public surfaces

[Canonical pages](pages/conditional-partner-company-and-public-surfaces.md) · Wave D2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage | Current Local UI — Scope In Cell |
| --- | --- | --- | --- | --- | --- |
| [ ] | `partner.login` — Partner sign in<br>`/login` | Public partner gateway; own IAM session | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `partner.work` — Shared requests<br>`/requests` | EXCHANGE/NEXT permitted bilateral request projection | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `partner.detail` — Shared request detail<br>`/requests/{request}/detail` | Exact EXCHANGE/EVID selection and own accepted work | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `partner.documents` — Shared documents<br>`/documents` | Permitted received/released EVID/version/delivery | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `partner.finance` — Partner statements<br>`/statements` | Bilateral MONEY/source statement selection | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.login` — Company operations sign in<br>`/login` | Public company gateway; own IAM session | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.customers` — Customers and service scope<br>`/customers` | COMPANY service/customer metadata and aggregate status | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.customer` — Customer service detail<br>`/customers/{customer}/detail` | COMPANY service scope/onboarding/config requests; redacted usage | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.support` — Support requests<br>`/support` | COMPANY scoped ticket/minimal source evidence | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.health` — Service health and delivery<br>`/service-health` | COMPANY/EXCHANGE aggregate health/failure/usage metadata | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `company.access` — Support access requests<br>`/access-requests` | IAM/COMPANY purpose/customer/time/data/action access request | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `public.home` — Facility home<br>`/` | PUBLIC approved facility/service content | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `public.services` — Public services<br>`/services` | PUBLIC approved service descriptions and request entry | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `public.locations` — Public locations and contacts<br>`/locations` | PUBLIC approved location/contact data | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |
| [ ] | `public.enquiry` — Enquiry or booking request<br>`/enquiries/new` | PUBLIC relevant service info and own submitted receipt only | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience | Deferred Audience |

## Subflows and gaps not yet separate catalogue destinations

Do not invent routes/page keys just to fill these gaps; first refine their existing owner.

- Login recovery, MFA enrolment/challenge/recovery, expired session, SSO handoff/return/denial, sign-out scope and changed-account/context behaviour. Provider-hosted versus application-screen ownership remains explicit.
- First-run commissioned identity → organisation/facility/site → offered services → staff/assignments → review/resume. It is not public self-signup to administrator; reuse existing setup/directory/access owners and bootstrap restrictions.
- Filter/column/sort/group/saved-view sheets; contextual record preview; notifications; tasks/conversation with attachments; upload/scan/retry; draft conflicts; signing/addendum; source comparison; print/export/disclosure.
- Specialty detail: dental anatomy/plan changes, eye/device work, rehabilitation course/session, specimen material lineage and other researched extensions are not designed by the generic boards.
- Failed feeds, unmatched source records, uncertain external sends and retry/reconciliation need the actual integration/operation owner. No external connection is enabled by a design.

## Definition of design-ready

1. Read the canonical page, domain records, action mapping and enabled operating context.
2. Show its complete manual normal path full-size; add optional source-linked assistance without removing manual work.
3. Resolve applicable state profiles with exact fields, navigation, permitted actions and success/error/return paths. Record reasons for non-applicability.
4. Walk into its upstream/downstream pages using consistent fictional identities, versions, time, money and quantities; preserve owner and unresolved work.
5. Record visual review and open policy choices, then check the row only when the page/state packet is complete. Runtime implementation and browser/API/access/DB/file verification are later, separate statuses.

## Checkpoint limits

190 distinct catalogue keys reconcile one-to-one with 190 existing record/action mappings and all appear once above. 161 keys now have representative visuals; 46 image assets are saved. The 29 separate-audience keys remain deferred. No row is fully reviewed. This increment changes no record definitions, physical schemas, input profiles, access rules, runtime routes, package pins or database objects. Static navigation checks do not certify visual accessibility or healthcare/financial correctness.

[Application index](README.md) · [Active checklist](../product/implementation-checklist.md) · [SSO/session contract](../architecture/execution/sso-and-client-sessions.md) · [Bootstrap](../platform/access/initial-bootstrap-contract.md)

## Continuation: findings still open before design-ready

- Entry panels in remaining-01/02 included protected application chrome and site choices too early. The dedicated entry/setup refinement supersedes those compositions. Authentication mechanism, recovery, session and provider capabilities still follow the existing SSO contract, not image controls.
- Earlier generic boards include inconsistent sample IDs/names, entry/event times, status labels and page-count controls. Rebuild a single fictional scenario before using any image as an implementation fixture.
- Some clinical images invented sample assessments, medicine names/strengths or instructions. Those examples are not selected clinical data, care recommendations or defaults; replace them with authorised fictional source facts or unfilled fields during refinement.
- Finance images can contain misleading balance labels, overpayment examples and mixed totals. Reconcile every amount against the actual ledger/collection/allocation owners; no refund entitlement or accounting rule follows from an illustration.
- Some reports plot full-day future hours despite a morning freshness label. Distinguish actual-to-date, forecasts if explicitly supported, and complete prior periods; do not ship that inconsistency.
- Sharing/signing controls in some images conflate decision with execution or signing with release. Split the actions under the actual authority mapping, preserving source version and recipient/purpose.
- The final shared-state board illustrates filters, conflicts, media failure and access/session failure. It does not complete all U/L/F/R/D/A/P/T/M/X states on every page. Restricted and session-expired are separate routes through the flow, not simultaneous panels in the real product.
- No screenshot proves keyboard flow, contrast, component semantics, destructive confirmation, API pagination correctness, actual permission isolation or working manual/AI retries. All runtime gates remain open.

## First-flow image and state review — 1 December 2026

Eight original saved images were inspected against the reconciled manual contracts. The [review and page packets](first-flow-ui-specification.md#saved-image-and-page-state-review-1-december-2026) record 16 findings and 105 state/dimension requirements across 15 pages. Exact asset hashes, page keys and findings are in the [binding snapshot](first-flow-ui-bindings.json). No original images were modified.

Remove unsupported recovery codes, mandatory demographics/ID assumptions, unbound calendar/session fields, editable author attribution, combined attendance/clinical states and Sign and release. Preserve warm colours, manual capture and the utility rail. Corrected full-size normal/error/access images are still needed; all design-ready boxes remain unchecked. No runtime UI exists and no keyboard/contrast/reflow/access test was executed.


## Local Runtime And Integration Readiness — 2 December 2026

Historical foundation snapshot: the table in this subsection records the initial 2 December state and is superseded by the subsequent expansion evidence and active implementation checklist; its Coming Soon/unbuilt statements are not current status.

This dated overlay reconciles all190catalogue destinations, including29deferred audience destinations, without turning them into190sidebar entries. Visual checkboxes above are not runtime completion markers. The [implementation checklist](../product/implementation-checklist.md) is still the only delivery queue. Current normal staff web runs fictional, browser-local records; no real Auth, API, database, hosting or external service is connected.

The runtime registry is `apps/care/web/src/config/navigation.ts`. Dynamic paths use `[parameter]`; catalogue `{parameter}` notation is equivalent documentation. Runtime `hospital.detail` maps to catalogue `hospital.stay`; `hospital.discharges` maps to `hospital.dischargework`; `directory.facilities`/`directory.professionals` map to `directory.organisations`/`directory.doctors`; `administration.access` maps to `admin.users`. `/reports` currently occupies the coming-soon overview slot rather than proposed `/reports/overview`; `/operations/requests` currently occupies the coming-soon coordination slot rather than `/coordination/requests`. Preserve those actual URLs until a deliberate route decision, not a silent document rewrite. Runtime `clinical.signreview` is the added exact-note-version review/signing step; catalogue `clinical.review` remains result review and is only partially represented by the hospital investigation panel. Context selection is embedded in the sidebar; reschedule and addendum are embedded workflows, not duplicate records or dedicated implemented catalogue routes.

A Connected Local entry means only its bounded enabled controls work with fictional local data. Partial Embedded means the named part is usable inside another page, with the remaining catalogue actions open. Coming Soon means a mounted title/state with no business actions. Not Built means no route. Deferred Audience is outside this staff-web goal. None means production-ready.

| Owning app feature / patterns | Prerequisites and records | Enabled local work / fixture | Remaining integration and page work |
| --- | --- | --- | --- |
| `access`, `workspace`; entry/shell | Known fictional profile, primary facility, declared modules and capabilities | Primary entry, scope switching, resize/collapse/nesting, page search, sign-out | Real session/SSO/MFA/recovery, current server grants, support/partner boundaries; page search is not patient search |
| `start`; dashboard/work cards | Scoped local patient, appointment, attendance and note projections | My Day with one date, derived counts and Today's Tasks for reception/doctor | Named metric definitions below; personal/team work allocation, notifications delivery and reports remain open |
| `patients`; directory/form/detail | Issuer-local patient, uncertainty, purpose-specific contacts/people, revisions | Find/register before booking, edit/history, unknownDOB/age context, same-patient fixtureMira | Server search/filter/sort/paging and counts; exact field profiles/options, corrections, identity/reference review, related-person authority and no automatic merge |
| `scheduling`; table/form/Sheet/worklist | Patient, offering, agreed local date/time/zone, appointment/change, attendance and queue context | Confirm/reschedule/cancel; booked check-in, walk-in without booking, separate route; sameMira attendance | Availability/capacity/session checks, requests/preferences, redirect/call/leave/no-show evidence, reported arrival versus staff entry, actual queue policies |
| `clinical`; worklist/editor/version review | Routed attendance, actual doctor, contact/participation, note/version/attestation | Manual save→review exact version→sign→reasoned addendum; no billing/departure side effect | Actual actor/clinical scope, ETags/idempotency, all field/option versions, structured plan/work/findings/allergies/medicines and specialist pages; AI remains optional/deferred |
| `hospital`; queue/detail/tabs/summary | Hospital patient, recommendation, actual stay, allocation, movement, nursing receipt, summary/departure | OneSanjay stay with two beds, one move, separate nursing and discharge actions | Real assignment/acceptance, care observations/handover, transfers/ICU/OT/daycare/maternity, summary handover/correction and resource policies; no universal cleaning policy inferred |
| `diagnostics`; embedded item panel | Request/item and sourced report versions | Cancel onlyB, receiveAafterdeparture, exact-version review, amended version needs new review | Separate laboratory/imaging queues remain Coming Soon; accession/specimen/custody/testing/verification/release/PACS/partner contracts are not implemented |
| `pharmacy`; embedded source panel | Supplied order text, separately recorded supply and administration | Source order/supply/nurse administration remain independent | Dispensing/stock queues Coming Soon; actual medicines/dose/unit/batch/scheduled administration/exceptions/returns and pharmacist authority not implemented |
| `finance`; bounded read-model | Assumed issued bill, responsibility split, collection/application/refund facts | ₹12kcontrol example; ₹8kemployerreceivable remains after departure | Bills/collections queues Coming Soon; actual charges/rates/payer rules, approvals/postings/receipts/refunds/bank/close and financial authority not implemented |
| `documents`; shared patient/contact panel | Patient, optional consultation, original file metadata/hash/purpose and binary | Local5MBupload, received metadata, reload/download exact contents | No scan/release/sharing/review implied; metadata/actual object consistency, encrypted storage, signed access, retention and upload broker are U7work |
| `records`, coordination; future queue/detail | Exact document versions, sender/receiver/purpose and action-specific authority | Only document panel above; standalone Records queue Coming Soon | Requests/conversations/referral/accepted transfer/release/recipient delivery, correction and custody remain unbuilt |
| `people`, support, home services; future directory/worklist | Engagement/assignment, independent business acceptance, physical resources and attributed work | Staff, engagements, site responsibility, attendance-source and facilities-work slices enabled locally; source observations do not grant access | Recruitment, roster, certified hours/payroll, verified credentials, equipment, linen/diet/waste/CSSD/transport and home-care slices remain incomplete |
| Reports/Insights; future report/dashboard | Published metric definition/version, data access scope, time window and freshness | Only local My Day counts below | No operational report export, financial KPI or AI insight is implemented; missing data never becomes zero across unbuilt domains |
| Directories/configuration/admin; future list/detail/form | Party/facility/site/service, people, codes/options and scoped approval/access contracts | Coming Soon titles; fixtures are not administrative edit screens | Onboarding/credential checks, schedules, tariff/version/code management, actual IAM/ABAC, audit, integrations and stewardship remain unbuilt |
| Patient/helper, partner/company/public/native | Separate audience ownership, authority, disclosures and operating agreements | Deferred; no enabled actions or fixture app | Build only when explicitly activated; no global patient master or blanket phone/family access |

### My Day Metric Definitions

All calculations run only over the current fixture organisation/facility, with profile display rules. Freshness is the latest browser-store snapshot, not a live operational SLA. Reference workday is the explicitly fixed2December2026fictional scenario, not a conversion of the operator's computer date.

| Card/task | Numerator / source / time basis | Drill-through and limit |
| --- | --- | --- |
| Appointments Today | Confirmed/noncancelled appointments whose localDate is the reference workday; a count, no denominator | Schedule rows open the exact appointment; no fake completion rate |
| Waiting To Be Seen | Scoped recorded attendances without a linked started consultation | Local walkthrough population, not measured clinical priority or wait-time SLA; U7must add explicit departure/return/date selection |
| Patients | Scoped local registrations, including explicitly permitted shared-site examples | Directory; not unique people across all businesses |
| Unsigned Notes | Scoped consultations with at least one note whose latest version is unsigned | Exact note editor for allowed doctor; not an unsigned clinical report count |
| Routing Needed / tasks | Recorded attendance with no routing event; unsigned notes; routed waiting work appropriate to duty | Source page/contact links; no generated assignment, accepted handover, due date or completion from click |

### First Integration Slice And Hard Boundaries

U7starts with the already selected first-flow command/query contracts, not a new mobile API. Reuse [exact bindings](first-flow-ui-bindings.json), [manual projections, field profiles and options](../architecture/execution/manual-flow-contract.md), [transaction/retry contracts](../architecture/execution/transaction-contract.md), [file broker](../architecture/execution/file-contract.md) and [SSO/client boundaries](../architecture/execution/sso-and-client-sessions.md). They remain design contracts until actual runtime proof.

1. Real session/context bootstrap and actor binding; no credentials or profile IDs accepted as authority from these browser fixtures. Replace browser storage before admitting any real record. Server derives business/site scope; hidden columns/navigation are not enforcement.
2. Patient search/read/register/correct with purpose-specific contact/address/related-person children and opaque expected-version/retry envelopes. Current flat UI names are projections; they are not columns or a new API. `recordedName`, identity description, DOB and reported age map to `patient.patient_records`; supplied sex/gender/language to `patient.patient_particulars`; phone/email and purposes to contact-point/use children; raw address to address-source/use; related people to their person/purpose/limits owner. Optional `givenName`/`familyName` metadata has no rendered first-slice control and must not create a global person automatically.
3. Offering/session availability→confirmation/change/cancellation→actual check-in→separate routing. Browser local date/time/zone must map through the selected server time contract, never the browser timezone; current fixtures only useAsia/Kolkata. Local doctor/service text must resolve to permitted public references and published option versions, not guessed labels.
4. Current actual doctor/participation→manual note body/version→exact saved review/signature→addendum. `bodyText`, previous version, author and attestation map to their existing physical owners; local numeric revision becomes an opaque material/context/projection ETag. A signed note does not release billing or close care.
5. File prepare/upload/scan/finalise/link/download through the actual file broker; exact patient/contact/version/purpose binding and failure recovery. Receipt is not review or authority to share. Native file constraints are only convenience checks, not server content validation.
6. Then hospital, investigation, supply/administration and financial domain integrations independently. Current bounded finance summary is not a posting command. Do not migrate fixed fixture items, textual labels, local counters or broad duty simulations into database policy.

The API first-flow page-size contract is10/25/50(default25when no preference); the UI explicitly requests its selected valid size and now uses the same allowed set. Old prototype20-row preferences fall back to10rather than sending an unsupported size.

Server query keys must include actor/authority version, business/facility/site, field profile, page/filter/sort/group and time basis. Cancel or reject stale old-context responses; keep safe view preferences separate from records and row selection. Server filtering/counts/paging/group totals and bounded file access are mandatory before real data. Late save responses, revoked access, concurrent tabs/users, uncertain sends, backing storage failures, partial batch results and all secure export paths remain real-integration tests, not passed by synchronous local callbacks.

No business/schema migration is requested by this overlay. Remaining representational/authority work is listed above and in existing canonical owners; the local rebuild does not approve every role, specialty, financial policy or generated image.


## Continuous UI Expansion — 2 December 2026

Jayant clarified that the foundation checkpoint is not the stopping point. Remaining staff-web pages now continue under the active [UI expansion queue](../product/implementation-checklist.md#remaining-staff-ui--continuous-execution), using fictional local records. The earlierU2–U6proof is an intermediate snapshot. Database/API integration, realAuth, hosting and external actions remain deferred.

Directory pages now implemented locally: clinics/hospitals, doctors/staff, services/procedures, tests/panels, products/devices, payers/schemes/employers, partners and classifications. A finite `directory.detail` route handles only these known kinds. Shared add/edit fields remain explicitly typed by kind; no arbitrary table/schema browser or generic clinicalJSONstore exists. Appropriate columns differ by type. Personal table preferences reuse the same scoped hook as Patient Directory. Local creation is available for non-facility entries; actual organisation/facility onboarding is still the next setup work, rather than creating a selectable clinic from an unverified directory label.

Catalogue edits retain revision snapshots, changed-field history and actor/time. Facility display-name changes flow into the sidebar, while stable IDs, selected scope, configured modules and login/clinical grants stay separate. A professional registration reference needs its supplied source; noVerifiedlabel or medical privilege is derived from it. Clinical/product/classification entries are fictional local descriptions, with no licensed externalcodeimport. Lookup-only capabilities used by the fake UI do not finalise future domain-specific API field/access policy.

`admin.facility` is partially implemented: current facility context and bookable service offerings. Catalogue definition and offering are separate. The offering explicitly links service, current clinic, assigned fictional doctor and effective date. A newly added catalogue service is absent from booking until offered. Booking saves the offered reference plus the agreed service description; later catalogue renames/deactivation do not rewrite or cancel prior bookings. An inactive/not-yet-effective offering is unavailable to a new confirmation. Retry of an already committed confirmation resolves before reevaluating changed catalogue availability. Dated sessions and linked booking capacity now have local UI checks below; credential/privilege and real server enforcement remain deferred.

Observed chain: add Extended Review Consultation in North→configure its DrNandiniRao offering effective2December→book Mira on that offering at14:00→deactivate offering→same appointment remainsConfirmed→new booking excludes the offering→reactivate. [Screenshots and limits](../engineering/evidence/ui-rebuild/README.md#continuous-ui-expansion--directories-and-offerings). Organisation/site/department onboarding and real access/publication/stewardship remain open. Calendars, supplied rate versions, account visibility and a bounded change feed now have the subsequent local proof below. Work continues across milestones.


Subsequent local increments now include dated session/capacity/closure, exact decimal tariff revisions, patient contextual pages and identifiers/registration review. Supplied funding intake retains multiple arrangements and versions without claiming eligibility; financial account reuses the original hospital source summary. Document work uses the same attachment metadata/bytes as patient uploads; exact download integrity is checked without implying clinical review or disclosure authority. Participant requests connect patient context, named recipient, My Work and one canonical conversation; explicit reply/close/reopen history does not change clinical or financial facts. Current coverage-row classifications are intentionally partial where the full catalogue workflow is not yet implemented. See [continued evidence](../engineering/evidence/ui-rebuild/README.md#continuous-ui-expansion--documents-funding-and-coordination).

Staff engagement extension: `/people/engagements`, person-linked `/people/staff/[person]/engagements/new`, and `/people/engagements/[engagement]/detail` and `/edit` have local capture, source pairing, immutable revisions and multi-clinic snapshots. These supplement the existing staff/assignment destinations; credentials, attendance, payroll and real authority are not implied.


## Records Contextual Navigation — 4 December 2026

Referrals, received documents and correction requests now reuse the same configured record-sidebar/header pattern. Their canonical overview URLs omit `/detail`; old links redirect. Referral source-history and evidence-capture pages keep sending requests, reported receiving decisions and actual movement/responsibility distinct. Document Related Records links the exact available consultation and only readable document-correction requests. Correction Overview, Response History and participant-only response capture retain source snapshots and append-only local accounts. Shared metadata defines route, section, parent directory and display capability. This expands local interaction proof rather than marking the representative concepts or whole platform complete. Real authority, external disclosure, file services, API/database integration and hosting remain deferred. [Walkthrough and proof](../engineering/evidence/ui-rebuild/README.md#records-and-coordination-navigation--expansion-66-4-december-2026).


Record-sharing contextual continuation (4 December): shared Overview/Current Selection/Review History/Selection History navigation retains participant-level local readability and reviewer-only selection commands. Requesters can read their own request but cannot resolve selection-edit context. Existing exact-version verification/approval/release/receipt controls remain; the new route structure does not authorise sharing. [Evidence](../engineering/evidence/ui-rebuild/README.md#record-sharing-navigation--expansion-67-4-december-2026).


Transport and coordination requests now follow the same contextual Overview/history/action pattern. Unlinked transport is not forced into patient registration. Request Conversation keeps participant-sensitive readability and independent reply/closure/reopening history, with original attachment/source references preserved internally. [Evidence](../engineering/evidence/ui-rebuild/README.md#transport-and-request-navigation--expansion-68-4-december-2026). Whole-platform coverage remains partial.


Home-service intake/arrangement contextual navigation now separates request history, original decision basis and arrangement versions. Existing acceptance/revision/stale-source rules remain in their original owners. Canonical overview and legacy redirects are central metadata rather than page-local title/route copies. [Local proof](../engineering/evidence/ui-rebuild/README.md#home-service-intake-and-arrangement-navigation--expansion-69-4-december-2026). Coverage remains partial for real operations and integration.


Home Service now has contextual Overview/Service History/Allocation History with coordinator/assignee-specific authorized directory fallback. This changes navigation and action placement while retaining existing attributed/versioned service controls. [Walkthrough](../engineering/evidence/ui-rebuild/README.md#home-service-allocation-navigation--expansion-70-4-december-2026).


Home-service pending handovers and equipment custody now use contextual Overview/history/action routes. Snapshot evidence and independent receiving/movement accounts keep their original owner rules and access constraints. [Local walkthrough](../engineering/evidence/ui-rebuild/README.md#home-service-handover-and-equipment-navigation--expansion-71-4-december-2026). Coverage remains partial for actual operations/integration.


Hospital stays now use a contextual record sidebar with independent Stay History and capability-filtered Account sections. Allocation and actual arrival are separately visible; missing actor facts are not inferred. [Local proof](../engineering/evidence/ui-rebuild/README.md#hospital-stay-context-and-history--expansion-72-4-december-2026). Real operational coverage remains partial.


Hospital operating queues now share patient-first searchable/groupable tables and derived administrative counts; routine internal references are not displayed. Missing nursing receipt, decision, summary and departure stay independent. [Local proof](../engineering/evidence/ui-rebuild/README.md#hospital-operating-queues--expansion-73-4-december-2026). These remain partial local workflows, not clinical/financial readiness engines.


Investigation requests now have configured Overview/Report History and version-review context, with exact Stay Care Record links. Source references remain visible while routine generated IDs are omitted. [Local version/replay walkthrough](../engineering/evidence/ui-rebuild/README.md#investigation-request-and-report-context--expansion-74-4-december-2026). Hospital-only capture remains partial; broader clinical ordering is still open.


Laboratory requests now separate Overview/Requested Tests/Specimens/Recorded Work/Reports and collection capture in configured contextual navigation. Outside source identity remains independent of local registration, and collection does not imply receipt/testing/reporting. [Local proof](../engineering/evidence/ui-rebuild/README.md#laboratory-request-sections--expansion-75-4-december-2026). Actual clinical/service authority remains partial.


Specimens now have configured Overview/Receipt History and independent receiving capture. The same request/subject/material context survives navigation; receipt is not a suitability or completion claim. [Local proof](../engineering/evidence/ui-rebuild/README.md#specimen-context-and-receiving-history--expansion-76-4-december-2026). Actual custody/clinical operations remain partial.


Laboratory reports now have configured Overview/Version History and exact-version source-account actions. The same Meera request/work/report flow preserves an issued old version beside an unverified draft without implying delivery/review. [Local proof](../engineering/evidence/ui-rebuild/README.md#laboratory-report-versions-and-source-accounts--expansion-77-4-december-2026). Actual signatory authority and delivery remain deferred.


Laboratory collection/processing/release queues now use readable specimen/source labels, personal table controls and derived item/latest-source-state cards. Shared specimens and historical issue facts are not conflated with counts or current readiness. [Local proof](../engineering/evidence/ui-rebuild/README.md#laboratory-queue-controls-and-readable-material--expansion-78-4-december-2026). Real operating/clinical authority remains partial.


Outside laboratory referral work now uses contextual Overview/history/action routes, with original source snapshots, separate account links and source-change warnings intact. [Local dispatch/receipt proof](../engineering/evidence/ui-rebuild/README.md#outside-laboratory-work-context--expansion-79-4-december-2026). Outside file storage and actual clinical/service authority remain open.


Imaging requests now separate Overview/Recorded Studies/Request History/event capture, preserving source-only identity and requested anatomy/side. Arrangement/arrival do not create actual source studies. [Local proof](../engineering/evidence/ui-rebuild/README.md#imaging-request-context-and-events--expansion-80-4-december-2026). Acquisition, image archives and real clinical authority remain partial/deferred.


Imaging source studies and supplied artifacts now have configured contextual overview/reports/correction/related views. Requested versus actual anatomy remains distinct; corrections and report replacements preserve their original records. Both source-work forms require explicit outcome selection. [Local proof](../engineering/evidence/ui-rebuild/README.md#imaging-studies-supplied-reports-and-corrections--expansion-81-4-december-2026). Actual clinical/image/archive integrations remain deferred.


Imaging Reporting now shows separate original/correction source-study rows and exact supplied artifacts, with shared table controls and source-account cards. Outcome presentation has one shared owner and does not invent completion for missing data. [Local proof](../engineering/evidence/ui-rebuild/README.md#imaging-reporting-queue-controls--expansion-82-4-december-2026). Actual clinical/report/image integrations remain deferred.


Pharmacy supply refinement (4 December): supply sections and capture parents now use the shared record shell, compact global actions, scoped human labels and legacy redirects. Independent preparation/handover and empty stock/return/delivery contexts were browser-tested; see the [UI evidence](../engineering/evidence/ui-rebuild/README.md#pharmacy-supply-context-and-handover--expansion-83-4-december-2026). This is local UI proof, not live pharmacy integration.


Pharmacy returns refinement (4 December): configured Request/Receipt sections, scoped original-supply relationships and source-receipt fields are locally verified. See [return evidence](../engineering/evidence/ui-rebuild/README.md#pharmacy-return-request-and-receipt--expansion-84-4-december-2026). Recording receipt does not decide reuse, restocking or refund.


Collection/delivery refinement (4 December): contextual Request/Handoff History and separate capture now share configured routes/actions. Patient-name search/grouping and exact linked documentary correspondence were locally verified; [delivery evidence](../engineering/evidence/ui-rebuild/README.md#collection-and-delivery-context-and-history--expansion-85-4-december-2026). This does not certify actual delivery or post stock/money.


Stock holding refinement (4 December): shared contextual sections, separate source capture and scoped movement/availability/count links now have local proof. [Stock evidence](../engineering/evidence/ui-rebuild/README.md#stock-holding-context-and-independent-source-facts--expansion-86-4-december-2026). Documentary reversal does not prove physical return or patient receipt.


Stock count refinement (4 December): shared Count/Evidence History, scoped correction/source links and readable captured movement context are locally verified. [Count evidence](../engineering/evidence/ui-rebuild/README.md#stock-count-evidence-and-captured-comparison--expansion-87-4-december-2026). Count correction does not adjust stock or release a hold.


Stock queue refinement (4 December): scoped projections now own readable count/movement relationships, cards, source grouping and numeric count sorting. [Queue evidence](../engineering/evidence/ui-rebuild/README.md#stock-queue-projections-and-controls--expansion-88-4-december-2026). Account counts are not summed quantities, physical receipt or financial postings.


Dispensing/return queue refinement (4 December): scoped human rows, exact instruction handover matching, partial return quantities and account cards now have local proof. [Pharmacy queue evidence](../engineering/evidence/ui-rebuild/README.md#dispensing-and-return-queue-projections--expansion-89-4-december-2026). These views neither infer remaining clinical work nor post stock or money.


Purchasing request refinement (4 December): shared sections, exact order-version associations and source item context have local proof. [Purchasing request evidence](../engineering/evidence/ui-rebuild/README.md#purchasing-request-context-and-exact-order-associations--expansion-90-4-december-2026). Optional needed-date capture was separately verified with native keyboard entry.


Purchase-order version refinement (4 December): exact version sidebars/headings, independent source issue, readable request links and shared version history are locally verified. [Order-version evidence](../engineering/evidence/ui-rebuild/README.md#purchase-order-current-and-historical-version-context--expansion-91-4-december-2026). A later draft does not rewrite earlier supplier/evidence or create a delivery.


Goods receipt refinement (4 December): shared receipt sections, separate acceptance capture and exact version relationships have local proof. [Goods receipt evidence](../engineering/evidence/ui-rebuild/README.md#goods-receipt-delivery-and-source-acceptance--expansion-92-4-december-2026). Source acceptance quantities do not post stock or supplier credit.


Supplier return refinement (4 December): shared sections, inherited capture and independent source histories have local proof. [Return evidence](../engineering/evidence/ui-rebuild/README.md#supplier-return-source-evidence--expansion-93-4-december-2026). A supplier acknowledgement does not close a credit, refund or stock movement.


Purchasing queue refinement (4 December): readable source/version/item links, scoped fallbacks and shared queue controls have local proof. [Queue evidence](../engineering/evidence/ui-rebuild/README.md#purchasing-queue-projections--expansion-94-4-december-2026). Account counts do not imply quantity fulfilment or financial closure.


Supplier obligation refinement (4 December): canonical source/purchasing/history sections retain the original gross invoice beside independent credit evidence. [Obligation evidence](../engineering/evidence/ui-rebuild/README.md#supplier-obligation-context-and-evidence--expansion-95-4-december-2026). Source reports do not establish a payable balance or bank realisation.


Settlement refinement (4 December): shared source context, attributed review history and independent bank/custody evidence have local proof. [Settlement evidence](../engineering/evidence/ui-rebuild/README.md#settlement-source-and-review-context--expansion-96-4-december-2026). Numeric equality does not establish financial closure or a second collection.


Period review refinement (4 December): canonical snapshot/account/history navigation and separate attributed capture have local proof. [Period evidence](../engineering/evidence/ui-rebuild/README.md#period-snapshot-and-source-account-context--expansion-97-4-december-2026). A matching source-position equation does not imply zero funds or ledger closure.


Finance queue refinement (4 December): shared controls/cards and exact currency-aware sorting now have local proof. [Queue evidence](../engineering/evidence/ui-rebuild/README.md#finance-queue-controls--expansion-98-4-december-2026). Current snapshot state remains distinct from historical reviews and reported amounts from postings.


Refund refinement (4 December): canonical request/collection/history sections and scoped patient/source-only context have local proof. [Refund evidence](../engineering/evidence/ui-rebuild/README.md#credit-and-refund-request-context--expansion-99-4-december-2026). A reported decision does not overwrite the requested amount or execute a payout.


Funding context refinement (4 December): canonical scope/arrangement/claims/history navigation and separate query capture have local proof. [Funding evidence](../engineering/evidence/ui-rebuild/README.md#funding-work-source-context--expansion-100-4-december-2026). Receipt of a query/document does not establish approval, covered service dates or payment.


Claim context refinement (4 December): canonical source/funding/history navigation and permission-filtered source activity have local proof. [Claim evidence](../engineering/evidence/ui-rebuild/README.md#claim-source-and-payer-query-context--expansion-101-4-december-2026). Packet acknowledgement, payer query, decision and money receipt remain separate facts.


Collection context refinement (4 December): canonical report/evidence/refund navigation and scoped capture have local proof. [Collection evidence](../engineering/evidence/ui-rebuild/README.md#collection-report-and-receipt-evidence-context--expansion-102-4-december-2026). Reported money, source receipt and unexplained differences remain independent.


Patient-linked finance queue refinement (4 December): shared patient scope and source amount semantics, account cards and currency-aware sorting have local proof. [Patient finance queue evidence](../engineering/evidence/ui-rebuild/README.md#patient-linked-finance-queue-scope-and-controls--expansion-103-4-december-2026). UI scope checks do not replace actual record/field authorisation.


Estimate refinement (4 December): canonical current/historical sections and strict version parameters have local proof. [Estimate evidence](../engineering/evidence/ui-rebuild/README.md#estimate-current-and-historical-context--expansion-104-4-december-2026). Stated estimate lines do not imply actual work, charges, bill issue or collections.


Charge refinement (4 December): shared contextual sections and exact-version bill links preserve source work and pricing uncertainty. [Charge evidence](../engineering/evidence/ui-rebuild/README.md#charge-source-and-exact-version-context--expansion-105-4-december-2026). No bill issue or posting inferred.


Bill draft refinement (4 December): shared record sections, exact charge/work snapshots and separate frozen history have local proof. [Bill evidence](../engineering/evidence/ui-rebuild/README.md#bill-draft-current-and-frozen-version-context--expansion-106-4-december-2026). Freezing a review draft does not issue an invoice.


Billing preparation queue refinement (4 December): scoped cards, shared table controls and exact historical work labels are locally verified. [Queue evidence](../engineering/evidence/ui-rebuild/README.md#billing-preparation-queue-scope-and-controls--expansion-107-4-december-2026). Known currency does not establish an unknown total.


Staff navigation refinement (4 December): scoped person metadata and shared sidebar sections have local proof. [Staff evidence](../engineering/evidence/ui-rebuild/README.md#staff-contextual-navigation--expansion-108-4-december-2026). Directory presence does not establish an engagement or attendance.


Engagement refinement (4 December): scoped historical versions and current relationship navigation are locally verified. [Engagement evidence](../engineering/evidence/ui-rebuild/README.md#engagement-exact-versions-and-site-scope--expansion-109-4-december-2026). Site association does not establish actual attendance or clinical authority.


Site responsibility refinement (4 December): contextual capture and exact engagement-source/history pages are locally verified. [Responsibility evidence](../engineering/evidence/ui-rebuild/README.md#site-responsibility-context-and-capture--expansion-110-4-december-2026). Assignment is separate from actual attendance and clinical authority.


Attendance source refinement (4 December): contextual staff capture and exact historical evidence/source pages are locally verified. [Attendance evidence](../engineering/evidence/ui-rebuild/README.md#attendance-source-context-and-corrections--expansion-111-4-december-2026). A declaration does not prove presence, accepted handover or performed care.


Payroll source refinement (4 December): contextual input history and exact-input source accounts are locally verified. [Payroll evidence](../engineering/evidence/ui-rebuild/README.md#payroll-input-and-source-account-context--expansion-112-4-december-2026). Source approval/debit accounts are not operational authority or worker receipt.


Workforce queue refinement (4 December): scoped cards, human source labels and payroll evidence grouping are locally verified. [Workforce queue evidence](../engineering/evidence/ui-rebuild/README.md#workforce-queue-scope-and-controls--expansion-113-4-december-2026). Earlier review gaps remain visible beside later inputs.


Facilities work refinement (4 December): contextual original/current/history pages and shared source accounts are locally verified. [Facilities evidence](../engineering/evidence/ui-rebuild/README.md#facilities-work-request-and-source-history--expansion-114-4-december-2026). Reported closure does not prove verified restoration or readiness.


Equipment refinement (4 December): contextual unit/source/history and queue controls are locally verified. [Equipment evidence](../engineering/evidence/ui-rebuild/README.md#equipment-unit-and-service-evidence-context--expansion-115-4-december-2026). Source availability does not certify clinical readiness.


Shared breadcrumb refinement (4 December): form/list/patient regression checks verify one h1 and top-bar-only workspace breadcrumbs. [Header evidence](../engineering/evidence/ui-rebuild/README.md#shared-workspace-breadcrumb-placement--expansion-116-4-december-2026). Standalone component defaults are preserved.


Linen refinement (4 December): scoped source comparisons, current receipt portions and full correction history are locally verified. [Linen evidence](../engineering/evidence/ui-rebuild/README.md#linen-movement-and-corrected-receipt-context--expansion-117-4-december-2026). Source units are not automatically converted or quality-certified.


Waste handover refinement (4 December): contextual original/quantity/custody pages are locally verified. [Waste evidence](../engineering/evidence/ui-rebuild/README.md#waste-handover-quantity-and-custody-evidence--expansion-118-4-december-2026). A destination count or general operator account does not establish this handover’s mass, treatment or disposal.


Dietary refinement (4 December): scoped request/instruction/history pages retain exact acknowledgement and dispatch basis independently. [Dietary evidence](../engineering/evidence/ui-rebuild/README.md#dietary-request-instructions-and-service-evidence--expansion-119-4-december-2026). No clinical diet or receipt/intake is inferred.


Sterile set refinement (4 December): saved contents versions and exact pack-to-definition links are locally verified. [Set evidence](../engineering/evidence/ui-rebuild/README.md#sterile-set-contents-and-exact-version-context--expansion-120-4-december-2026). A definition is separate from assembly, processing and release.


Physical pack refinement (4 December): source processing/disposition/custody have distinct contextual sections. [Pack evidence](../engineering/evidence/ui-rebuild/README.md#physical-pack-processing-and-custody-context--expansion-121-4-december-2026). Legacy standalone handoff details remain to refine.


Cycle/source-account refinement (4 December): exact cycle evidence and actual-pack contextual navigation are locally verified. [Cycle evidence](../engineering/evidence/ui-rebuild/README.md#processing-cycle-versions-and-pack-source-account-navigation--expansion-122-4-december-2026). Later evidence does not rewrite an earlier disposition basis.


Restricted report refinement (4 December): original report, visible accounts and separate capture are locally verified for reporter/receiver/unrelated accounts. [Restricted-case evidence](../engineering/evidence/ui-rebuild/README.md#restricted-incident-and-grievance-record-context--expansion-123-4-december-2026). UI simulation does not establish backend authorisation.


Service overview refinement (4 December): scoped counts and existing-record drill-through are locally verified. [Overview evidence](../engineering/evidence/ui-rebuild/README.md#connected-support-service-overviews--expansion-124-4-december-2026). Record counts do not imply completed service, safety or quantities.


Tariff refinement (4 December): scoped original/current price versions and separate revision capture are locally verified. [Tariff evidence](../engineering/evidence/ui-rebuild/README.md#tariff-context-and-exact-price-versions--expansion-125-4-december-2026). Saved tariff rates are not applied charges or publication approval.


Session refinement (4 December): scoped session facts, linked appointment drill-through and corrected open/close history are locally verified. [Session evidence](../engineering/evidence/ui-rebuild/README.md#service-session-linked-appointments-and-change-history--expansion-126-4-december-2026). Session closure does not cancel linked appointments.


Connection refinement (4 December): scoped metadata history/exact-version exception links are locally verified. [Connection evidence](../engineering/evidence/ui-rebuild/README.md#connection-metadata-and-captured-version-context--expansion-127-4-december-2026). Saved metadata does not activate a provider or grant live access.


Delivery exception refinement (4 December): captured metadata and distinct source review/confirmation/history are locally verified. [Exception evidence](../engineering/evidence/ui-rebuild/README.md#delivery-exception-original-basis-and-source-accounts--expansion-128-4-december-2026). A review request does not execute replay.


Stewardship refinement (4 December): exact selected copies and linked custodian accounts are locally verified. [Stewardship evidence](../engineering/evidence/ui-rebuild/README.md#stewardship-selection-documents-and-custodian-accounts--expansion-129-4-december-2026). Source reports do not execute retention/deletion/export/recovery.


Template refinement (4 December): exact definition/version-specific source approval and local preview are locally verified. [Template evidence](../engineering/evidence/ui-rebuild/README.md#template-and-presentation-definition-version-context--expansion-130-4-december-2026). Source approval is separate from activation/publication/delivery.


Saved-view refinement (4 December): personal filter/name/archive revisions and exact-selection drill-through are locally verified. [Saved-view evidence](../engineering/evidence/ui-rebuild/README.md#personal-saved-report-selection-and-version-history--expansion-131-4-december-2026). Saved filters are separate from report-result snapshots or sharing.


Account refinement (4 December): contextual clinic associations and readable filtered page visibility are locally verified. [Account evidence](../engineering/evidence/ui-rebuild/README.md#read-only-account-context-and-page-visibility--expansion-132-4-december-2026). Inspecting another configured account does not impersonate it or grant access.


Service offering refinement (4 December): contextual offering/session links, creation and activation independence are locally verified, including committed effective-date correction. [Offering evidence](../engineering/evidence/ui-rebuild/README.md#service-offering-context-and-committed-effective-date--expansion-133-4-december-2026). An offered doctor account does not establish credentials, privileges or attendance.


Recorded Changes refinement (4 December): scoped source events, readable names, exact tariff versions and session date capture are locally verified. [Change-page evidence](../engineering/evidence/ui-rebuild/README.md#readable-recorded-changes-and-exact-source-links--expansion-134-4-december-2026). This limited local history does not claim complete platform access/export logging.


Report refinement (4 December): date capture, reversed-range handling, readable report columns and scoped source drill-through are locally verified. [Report evidence](../engineering/evidence/ui-rebuild/README.md#report-date-capture-and-readable-source-tables--expansion-135-4-december-2026). Running a report does not create care, collection or accounting events.


Directory refinement (4 December): all existing directory kinds now share own-index record context and separate history/edit pages, with old detail links preserved. [Directory evidence](../engineering/evidence/ui-rebuild/README.md#shared-directory-overview-history-and-edit-routes--expansion-136-4-december-2026). Catalogue state and contact changes do not establish employment, credentials, grants or historical service performance.


Directory version refinement (4 December): read-only exact retained revisions and Current Entry links are locally verified. [Version evidence](../engineering/evidence/ui-rebuild/README.md#exact-retained-directory-revision-pages--expansion-137-4-december-2026). Snapshot-capture time is not substituted for the original recording time.


My Work refinement (4 December): grouped personal task table, distinct request preferences and same-patient routing/note drill-through are locally verified across fake accounts. [Personal-work evidence](../engineering/evidence/ui-rebuild/README.md#searchable-personal-work-queue-and-shared-task-context--expansion-138-4-december-2026). Existing local display duties are not production assignment authority or QA/work rounds.


Arrival refinement (4 December): shared queue and scoped record detail now connect the same patient/attendance/appointment/consultation sources. [Arrival evidence](../engineering/evidence/ui-rebuild/README.md#arrival-queue-and-same-record-detail-context--expansion-139-4-december-2026). Check-in recording, reported arrival, routing and departure retain separate meanings.


Consultation queue refinement (4 December): shared controls, actual patient/contact linkage, source-derived note context and correct administrator/doctor destinations are locally verified. [Worklist evidence](../engineering/evidence/ui-rebuild/README.md#consultation-worklist-and-shared-waiting-projection--expansion-140-4-december-2026). Starting context does not create a saved or signed note.


Notification refinement (4 December): actual scoped patient context, read-state independence and local counterpart request/reply are browser verified. [Notification evidence](../engineering/evidence/ui-rebuild/README.md#patient-context-in-notifications-and-counterpart-replies--expansion-141-4-december-2026). Reading an update does not close its request or send an external notification.


Report-review refinement (4 December): exact patient/item/version context, separate pending filtering and retained original reviews are locally verified. [Report-review evidence](../engineering/evidence/ui-rebuild/README.md#pending-report-queue-and-exact-review-context--expansion-142-4-december-2026). Review does not complete an investigation request, care or follow-up automatically.


Follow-up refinement (4 December): contextual pages, readable retained source labels, exact report link and same-work-item receiver lifecycle are locally verified. [Follow-up evidence](../engineering/evidence/ui-rebuild/README.md#contextual-follow-up-handoff-and-readable-sources--expansion-143-4-december-2026). Administrative work resolution does not rewrite clinical review or complete care/finance.


Patient history refinement (4 December): Registration History is now a scoped patient-sidebar page rather than nested overview tabs, with the same recorded revision events. [Patient-history evidence](../engineering/evidence/ui-rebuild/README.md#patient-registration-history-in-the-shared-sidebar--expansion-144-4-december-2026). Clinical History remains a separate record purpose.


Clinic investigation refinement (4 December): patient/consultation request capture and independent item/report actions now work in the same local model as preserved hospital requests. [Clinic request evidence](../engineering/evidence/ui-rebuild/README.md#clinic-investigation-request-capture-without-a-stay--expansion-145-4-december-2026). A captured request is separate from acceptance, collection, performance and external delivery.


### Expansion 146 — Patient And Consultation Request Entry

Consultation Actions and patient Clinical History → Investigations share the existing capture/table. Source hints are validated, patient-only entry does not invent a consultation, and mismatched hints are unavailable. The same request's cancellation/report counts and scoped detail remain visible. Administrator consultation history opens readable detail. See [local proof](../engineering/evidence/ui-rebuild/README.md#connected-patient-and-consultation-investigation-entry--expansion-146-4-december-2026). This remains browser-local UI, not an external order/API.


### Expansion 147 — Connected Prescription Capture

Patient Clinical History and consultation Actions open the same source-checked prescription draft form. Related consultation is navigable, drafts stay separate from issued instructions/supply, native authoring-date submission is retained, and prescription/work tables omit routine reference columns. [Local proof](../engineering/evidence/ui-rebuild/README.md#connected-prescription-capture-and-readable-clinical-tables--expansion-147-4-december-2026). No real prescribing, dispensing, API or finance integration.


### Expansion 148 — Connected Clinical Work Capture

Patient Clinical History and own consultation Actions now open checked work-account capture. Existing plan associations/version history remain; source dates, actual scope and unknown performer/completion are not inferred from a selected consultation. Accepted patient changes clear prior-patient details. [Local proof](../engineering/evidence/ui-rebuild/README.md#patient-and-consultation-clinical-work-entry--expansion-148-4-december-2026). No procedure execution, charging or API integration.


### Expansion 149 — Consultation Plans And Named Replacement

Own consultation Actions start the same scoped plan form, patient-specific creation remains, and exact plan versions retain their original/replacement intent and work-entry links. The revision form names the earlier item instead of showing an empty replacement label. [Local proof](../engineering/evidence/ui-rebuild/README.md#consultation-plan-entry-and-named-replacement--expansion-149-4-december-2026). Plan revision does not create performed work, clinical approval or charges.


### Expansion 150 — Scheduling Queue Controls

Appointments and requests share the existing table/card/searchable-control primitives with state summaries/filters and readable rows. Queue patient scope and appointment-attendance subject/clinic matching are explicit. [Local proof](../engineering/evidence/ui-rebuild/README.md#scoped-scheduling-queue-summaries-and-filters--expansion-150-4-december-2026). No booking, arrival or history was changed by filtering.


### Expansion 151 — Queue-To-Patient Document Capture

Normal Documents → Add Document selects a scoped patient and reuses existing local upload validation/storage/download. Queue purposes/counts and actual patient document links are connected; confirmed patient changes clear unsaved context. [Local proof](../engineering/evidence/ui-rebuild/README.md#patient-scoped-document-capture-from-the-queue--expansion-151-4-december-2026). A received file is not reviewed, shared or stored remotely.


### Expansion 152 — Record Evidence Queue Review

Correction, sharing and registration-review summaries/filters preserve exact evidence meanings and omit routine IDs. Local correction/sharing reads now require the actual patient/clinic while keeping retained source history. [Local proof](../engineering/evidence/ui-rebuild/README.md#correction-sharing-and-registration-evidence-queues--expansion-152-4-december-2026). No automatic merge, correction, approval, disclosure or receipt.


### Expansion 153 — Referral And Transport Queues

Readable queue context, scoped summaries/filters and actual-patient checks connect unchanged referral/transport records. Source-only transport is preserved; response/acceptance does not imply physical movement or admission. [Local proof](../engineering/evidence/ui-rebuild/README.md#referral-and-transport-queue-evidence--expansion-153-4-december-2026). No external coordination, clinical decision or integration.


### Expansion 154 — Home-Service Intake And Arrangements

Readable request/arrangement queues, scoped account counts and toolbar filters connect existing exact source history. Actual patient scope checks retain source-only enquiries. [Local proof](../engineering/evidence/ui-rebuild/README.md#home-service-intake-and-arrangement-queue-context--expansion-154-4-december-2026). Agreement accounts do not imply scheduled or delivered care.


### Expansion 155 — Home-Service Work Queues

Coordinator and assigned-field queues, handover accounts and equipment custody use shared controls with separate source meanings. Known linked-patient checks preserve independently readable handover history when a parent is unavailable. [Local proof](../engineering/evidence/ui-rebuild/README.md#home-service-allocation-handover-and-equipment-queues--expansion-155-4-december-2026). No service, custody or financial completion inferred.


### Expansion 156 — Shared Queue Prose Cell

Long source/context prose now uses the shared UI text/tooltip wrapper without truncating stored/accessor values. Transport has its own readable request-title link. [Local proof](../engineering/evidence/ui-rebuild/README.md#shared-bounded-queue-text--expansion-156-4-december-2026). No source or workflow changes.


### Expansion 157 — Emergency And Critical Care Contexts

Old content tabs now use central contextual sidebar sections and separate account-entry routes, preserving original-detail redirects, source-only context and exact stay links. [Local proof](../engineering/evidence/ui-rebuild/README.md#contextual-emergency-and-critical-care-pages--expansion-157-4-december-2026). These documentary coordination records do not create clinical actions/admissions.


### Expansion 158 — Hospital Queue Context And Times

Documentary queue filters/counts retain actual patient scope/source-only identity descriptions. Shared hospital choice labels distinguish request recording from admission; captured history remains. [Local proof](../engineering/evidence/ui-rebuild/README.md#hospital-coordination-queue-scope-and-time-meaning--expansion-158-4-december-2026). No inferred triage/clinical priority or hospital action.


### Expansion 159 — Theatre Contextual Pages

Theatre queue and central contextual sections preserve exact source plan/work history, legacy detail links and dirty navigation. Readable actual patient scope and bounded source text remain local. [Local proof](../engineering/evidence/ui-rebuild/README.md#operation-theatre-context-and-queue--expansion-159-4-december-2026). Documentary coordination does not create procedure, slot, consent or billing.


### Expansion 160 — Maternal And Child Contextual Pages

Central sidebar sections separate maternal context, each source child association, history and account entry. Queue controls count source records, not inferred births or legal relationships. [Local proof](../engineering/evidence/ui-rebuild/README.md#maternal-and-child-contextual-pages--expansion-160-4-december-2026). Existing child/current-patient access limits and prior source history remain.


### Expansion 161 — Dialysis Contextual Pages

Central sidebar sections separate original session context, source accounts, account entry and actual related records. Queue summaries and filters describe documentary records rather than inferred treatment. [Local proof](../engineering/evidence/ui-rebuild/README.md#dialysis-context-and-queue--expansion-161-4-december-2026). Existing clinical plan/work association limits remain.


### Expansion 162 — Shared Patient Coordination Queues

Blood-service and mortuary list composition shares cards and context filters while retaining separate domain records/actions. No Source Account describes empty history. [Local proof](../engineering/evidence/ui-rebuild/README.md#shared-patient-coordination-queues--expansion-162-4-december-2026). No clinical, custody or release action is inferred.


### Expansion 163 — Reporting Toolbar Consistency

Flow/finance/resource/work result controls now share searchable rectangular selectors alongside table controls. Source context uses bounded full text while metric meanings and snapshots remain unchanged. [Local proof](../engineering/evidence/ui-rebuild/README.md#reporting-toolbar-consistency--expansion-163-4-december-2026). No export or live analytics added.


### Expansion 164 — Saved Report View Filters

Scoped saved selections have searchable state/type toolbar filters and bounded full selection text. Archive/restore preserves history rather than deleting the saved view. [Local proof](../engineering/evidence/ui-rebuild/README.md#saved-report-view-filters--expansion-164-4-december-2026). Results, exports and sharing remain separate.


### Expansion 165 — Compact Saved Report Actions

Saved selection details, active report opening, history and archive/restore use one per-row Actions menu. Desktop table actions now fit and archived metadata remains accessible independently of report execution. [Local proof](../engineering/evidence/ui-rebuild/README.md#compact-saved-report-actions--expansion-165-4-december-2026).


### Expansion 166 — Recorded Change Search And Filters

Scoped area and recording-account filters accompany name-aware table search. Exact original version links and source history remain unchanged. [Local proof](../engineering/evidence/ui-rebuild/README.md#recorded-change-search-and-filters--expansion-166-4-december-2026). This remains a bounded local change projection, not a full access audit.


### Expansion 167 — Account Page Visibility Filters

Read-only configured page definitions can be filtered by area and direct/record context. Reviewing another account does not create access or turn record placeholders into links. [Local proof](../engineering/evidence/ui-rebuild/README.md#account-page-visibility-filters--expansion-167-4-december-2026).


### Expansion 168 — Allocation Review Patient Scope

Allocation collection rows/counts now share the main collection owner's actual-patient read population, while genuinely unmatched reports remain supported. Readable purpose replaces routine technical references. [Local proof](../engineering/evidence/ui-rebuild/README.md#allocation-review-patient-scope--expansion-168-4-december-2026). No bill application or new posting is inferred.


### Expansion 169 — My Day Patient Scope

Dashboard counts and schedule use actual scoped patient records, configured operating-day appointments and active attendance with same-patient consultation matching. [Local proof](../engineering/evidence/ui-rebuild/README.md#my-day-scoped-record-population--expansion-169-4-december-2026). No clinical-priority or wait-time metric is inferred.


### Expansion 170 — Exact Central Route Coverage

Reverse route checks complement existing metadata-to-file checks. Ten historical detail aliases now derive existing destination display restrictions without adding sidebar destinations. [Local proof](../engineering/evidence/ui-rebuild/README.md#exact-mounted-route-coverage--expansion-170-4-december-2026). File/metadata coverage does not certify every workflow or production authorisation.


### Expansion 171 — Record Error Recovery

Workspace errors now reuse the shared unavailable-state layout so the contextual shell cannot hide the failure message or retry action. Controlled local fault and restored normal-page checks passed. [Local proof](../engineering/evidence/ui-rebuild/README.md#record-error-recovery-visibility--expansion-171-4-december-2026). No probe remains in app source.


### Expansion 172 — Management Overview

The planned overview has its own central route/sidebar entry, four independently gated metric groups and existing definition/report links. Shared report sources and financial metric selection prevent duplicate population or count/amount rules. [Local proof](../engineering/evidence/ui-rebuild/README.md#management-overview--expansion-172-4-december-2026). Broader dashboards/exports/insights remain open; this is local fictional UI.


### Expansion 173 — Shared Report Date Controls

Overview Patient Flow has independently applied dates using the standalone report's shared controls. Invalid/draft selections preserve the visible applied basis and valid report link. [Local proof](../engineering/evidence/ui-rebuild/README.md#shared-report-date-controls--expansion-173-4-december-2026). Current stock/work/financial sections remain independent of that date filter.


### Expansion 174 — Overview Date URL Recovery

Applied flow dates are retained in the overview URL and validated before figures are shown. Repeated/invalid initial dates require repair and do not display a default population. [Local proof](../engineering/evidence/ui-rebuild/README.md#overview-date-query-recovery--expansion-174-4-december-2026). Standalone report initial dates reuse the same parser.


### Expansion 175 — Overview Metric Cohort Links

Figures link to their exact report cohorts/applied flow window; reports keep explicit Run snapshot behaviour. Financial source-report counts exclude summary rows without introducing another financial event kind. [Local proof](../engineering/evidence/ui-rebuild/README.md#overview-metric-cohort-links--expansion-175-4-december-2026). Saved selections support the same filter.


### Expansion 176 — Grouped Page Search

Search derives allowed destinations, group order, labels and route/page-kind keywords from central navigation metadata. Record placeholders and disallowed role destinations stay out; unsaved navigation is protected. [Local proof](../engineering/evidence/ui-rebuild/README.md#grouped-page-search--expansion-176-4-december-2026).


Current expansion188 adds patient-context booking and walk-in capture routes, bringing the registry/mounted inventory to 660 patterns. This does not add another base-catalogue destination or imply 660 independent completed workflows. [Scheduling and optimized local proof](../engineering/evidence/ui-rebuild/core-regression-188/README.md).


Exact native source handoffs now have [laboratory](../engineering/evidence/ui-rebuild/laboratory-clinical-193/README.md) and [imaging](../engineering/evidence/ui-rebuild/imaging-clinical-194/README.md) receipt/review proof. Source versions/artifacts stay distinct from clinical receipt numbers. Same-patient scoped association, preserved source snapshot, retry and independent replacement review are local interactions; real grants, archive access and clinical interpretation are deferred.


Stay Care Record now includes [attributed care notes and append-only corrections](../engineering/evidence/ui-rebuild/stay-care-notes-196/README.md), with exact history source anchors and separately observed source/recording clocks. General note capture does not establish clinical assessment, medicine administration, individual nursing assignment or shift acceptance. Existing local role/profile boundaries apply; production access and final optimized validation remain separate.


Clinical history continuation (8 December,203): consultation overview now captures attributed allergy/medicine-use statements and reasoned corrections; exact medicine review snapshots remain separate from note signing and prescriptions. Patient Clinical History links back to the same source. [Evidence and current cross-consultation/visual limits](../engineering/evidence/ui-rebuild/clinical-history-203/README.md).


Patient history continuation (8 December,204): current clinical context reads prior statements for the exact same patient/business/clinic, with original source links and separate current-contact reviews. Per-contact Captured Statements counts stay source-owned. [Reuse proof](../engineering/evidence/ui-rebuild/clinical-history-203/reuse-204/README.md). No cross-clinic sharing or new real grants.


Recorded Changes now has [explicit clinical source events and exact read-only version routes](../engineering/evidence/ui-rebuild/clinical-changes-205/README.md). Registry/mount count663 is not663 accepted workflows. Legacy missing recording metadata is not backfilled; real access and API integration remain deferred.


Manual assessment capture is [in progress with partial browser evidence](../engineering/evidence/ui-rebuild/clinical-assessments-206/README.md). It uses shared field metadata, version-list layout and exact source routes. Queued validation and final historical/responsive checks must pass before accepting this increment.


Hospital Stay Care now has [independent structured source observations/assessments](../engineering/evidence/ui-rebuild/stay-clinical-207/README.md), retained corrections/snapshots and exact history links.742tests and current optimized/build-browser proof pass.666mounts are structural evidence, not666accepted workflows; patient-chart aggregation remains open.


[Patient Clinical History now includes the actual scoped Hospital Care](../engineering/evidence/ui-rebuild/patient-hospital-care-208/README.md), with per-record counts, readable source-section links and no cross-clinic aggregate. Full feature build/745tests and built desktop/narrow checks pass; final shared singular-count copy rendering remains open after a later interruption.
