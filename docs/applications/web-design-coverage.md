# Staff web page and state design coverage

Status: design-planning checkpoint, 30 November 2026. Owner: Codex for page/state traceability and refinement; Jayant for product direction and material operating decisions. Jayant likes and is aligned with the warm visual direction and authorised this checklist. This does not approve every field, permission, status or generated pixel. **No implementation or migrations. Mobile is deferred.**

Purpose: connect the liked designs to the existing catalogue, records and access owners, then finish the screens in workflow order. This is the visual coverage owner, not another page/route registry, dictionary or access matrix. Existing [page keys and paths](navigation-and-page-catalogue.md), [record/action/authority mappings](page-record-mapping.md), [action/function legend](page-action-contracts.md), [access enforcement](../platform/access/initial-enforcement-contract.md) and [execution contracts](../architecture/execution/README.md) retain their stated authority and proposal limits.

<a id="finalised-direction-1-december-2026"></a>

## Finalised direction — 1 December 2026

Jayant asked to save the decisions reached in the design discussion. The following is the retained direction for future refinement and implementation:

- **Product and scope:** Rikuj staff web first, covering clinic, hospital and enabled connected-business functions through one configurable application. Mobile is set aside for now; patient/helper, partner, company and public audience surfaces remain separately bounded and deferred.
- **Visual language:** retain the liked warm neutral/ivory surfaces, charcoal typography, olive primary actions and sage selection. Use the generated designs as references for hierarchy and layout, with the corrections below taking precedence over inconsistent pixels.
- **Navigation and context:** organised permission-aware sidebar, organisation and facility/site selection in the sidebar, one central page/title/breadcrumb owner and contextual record navigation. Retain the right-side utility tools for notes, files, previews and optional assistance. Normal login opens the user’s primary organisation/clinic directly. Switching temporarily does not change the primary; user-editable primary/default controls are deferred. The account menu belongs in the bottom-left sidebar footer, not the top-right bar. Context choice is a fallback when the default is unavailable, not a mandatory page on every login. Current implementation uses browser-local fixture preferences; real access/preferences remain server/database-owned.
- **Manual plus AI:** manual forms, clinical notes, uploads and operational actions must work fully without AI. Optional dictation, conversation recording, transcription, source-linked draft suggestions, document extraction and summaries sit beside the work. Users can selectively accept, edit or dismiss suggestions; manual content is preserved. AI cannot silently sign, release, grant access, dispense or move money.
- **Page patterns:** use a suitable layout for the actual task—directory/worklist, calendar, record workspace, form, bed board, document comparison, financial transaction or report. Reuse the selected component libraries rather than inventing replacements for ordinary controls.
- **Basic controls:** include appropriate search, filter sheets, column visibility, sort direction, supported grouping, saved views, rows per page and pagination. Distinguish empty, loading, error, restricted, unsaved/conflicting and processing/retry states. Navigation and UI preferences do not grant authority.
- **Evidence and decisions:** preserve original source documents/audio, source versions, uncertainty, authorship and review history. Draft/accepted/signed, uploaded/reviewed/released, planned/performed and proposed/executed money or stock remain separate facts.
- **Delivery boundary:** retain this as documentation and images. No application implementation, migrations, hosting, live submission or financial action is authorised by saving the design direction. Next is full-size W1 refinement and the connected patient/reception/consultation flow under the existing checklist.

This confirms the shared design direction, not every generated field, status, permission, sample value or specialist workflow. The 46 image assets are preserved locally in the repository; the [gallery](web-design-gallery.md), [progress manifest](web-design-generation-progress.json), existing catalogue/record mappings and open correction list remain linked below. Design-ready and runtime-verified statuses are unchanged.

## Actual coverage

All **190 existing destinations** retain a row below and their exact canonical page/record/authority links. The first checkpoint pictured 17 destinations. This continuation adds concepts for the **144 remaining staff-web and conditional-service destinations**, bringing visual coverage to **161 of 190**. The other **29** are patient/helper, partner, company and public-facing audience destinations, deliberately deferred from the current staff-web scope; mobile remains deferred.

This continuation saved **38 four-panel boards** (144 catalogue pages plus eight shared-state frames) and one entry/setup refinement board. The [remaining-design gallery](web-design-gallery.md) links every board and its exact page keys; the [progress manifest](web-design-generation-progress.json) records assets, keys, dimensions and checksums. There are 46 preserved PNG assets including the earlier seven.

**Pictured is not design-ready.** Every row remains unchecked for full-size field/state/access review. No destination is implemented or runtime-tested. Specialist concepts are structural only, not finished clinical systems; additional specialist fields, subflows and corrections remain open. Generated images do not settle requiredness, status vocabularies, grants, clinical content or monetary policy.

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
- Keep one title/breadcrumb owner, persistent relevant patient/stay/order identity and the existing right utility tools. Open context panes when useful rather than an always-open AI advertisement.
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

Paths are existing proposals, not implemented URLs. Record shorthand below comes from the canonical mapping, not an unrestricted read bundle or API DTO. Each row remains open until a full-size normal flow, applicable state packet, exact field/actions/authority and connected walkthrough are reviewed. Representative visuals alone do not close a row.

### Access and personal work

[Canonical pages](pages/access-and-personal-work.md) · Wave W1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `access.login` — Sign in<br>`/login` | Public gateway; own IAM session result | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/entry-and-setup-refined.png); full-size/state review open |
| [ ] | `access.context` — Choose working context<br>`/context` | IAM permitted scopes and own active context | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/entry-and-setup-refined.png); full-size/state review open |
| [ ] | `start.day` — My day<br>`/my-day` | BOOK/NEXT/STAY/HOMECARE work summaries appropriate to duty | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open |
| [ ] | `start.work` — My work<br>`/my-work` | NEXT and domain-assignment projection | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-02.png); full-size/state review open |
| [ ] | `start.team` — Team work<br>`/team-work` | NEXT/team allocation and narrow workload facts | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-02.png); full-size/state review open |
| [ ] | `personal.inbox` — Notifications<br>`/notifications` | PERSONAL own notifications and safe source pointers | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open |
| [ ] | `personal.preferences` — My preferences<br>`/preferences` | PERSONAL own settings | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open |
| [ ] | `personal.help` — Help and support<br>`/help` | Public guidance and own support request | [Exact V/C/A/X](page-record-mapping.md#access-and-personal-work-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open |

### Patients and contextual patient pages

[Canonical pages](pages/patients-and-contextual-patient-pages.md) · Wave W2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `patient.list` — Patients<br>`/patients` | IDENT minimum local search/result fields | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open |
| [ ] | `patient.new` — Register patient<br>`/patients/new` | IDENT permitted possible-match subset | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open |
| [ ] | `patient.detail` — Patient summary<br>`/patients/{patient}/detail` | IDENT and separately permitted CARE/BOOK/STAY/MONEY summaries | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-03.png); full-size/state review open |
| [ ] | `patient.edit` — Edit particulars<br>`/patients/{patient}/edit` | IDENT original particulars and correction evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open |
| [ ] | `patient.people` — Related people and contacts<br>`/patients/{patient}/people` | IDENT contact/relationship purpose; IAM authority outcome only if needed | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open |
| [ ] | `patient.references` — Identifiers and source references<br>`/patients/{patient}/identifiers` | IDENT issuer/ref/source evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open |
| [ ] | `patient.appointments` — Patient appointments<br>`/patients/{patient}/appointments` | IDENT minimum; BOOK patient scoped | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-04.png); full-size/state review open |
| [ ] | `patient.care` — Clinical history<br>`/patients/{patient}/clinical-records` | IDENT; CARE/WORK/EVID/PLAN permitted history | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open |
| [ ] | `patient.plans` — Treatment plans<br>`/patients/{patient}/plans` | PLAN/DECIDE/WORK permitted versions | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open |
| [ ] | `patient.documents` — Patient documents<br>`/patients/{patient}/documents` | EVID metadata/permitted content; RELEASE | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open |
| [ ] | `patient.funding` — Funding arrangements<br>`/patients/{patient}/funding` | FUND and permitted evidence; minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-05.png); full-size/state review open |
| [ ] | `patient.account` — Patient financial view<br>`/patients/{patient}/account` | MONEY/FUND authorised statement projection | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open |
| [ ] | `patient.requests` — Patient requests and coordination<br>`/patients/{patient}/requests` | NEXT/RELEASE/EXCHANGE in patient-specific purpose | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open |
| [ ] | `patient.uncertainty` — Registration review<br>`/patients/registration-review` | IDENT disputed source/particulars and evidence | [Exact V/C/A/X](page-record-mapping.md#patients-and-contextual-patient-pages-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open |

### Appointments and arrival

[Canonical pages](pages/appointments-and-arrival.md) · Wave W3 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `schedule.calendar` — Appointments<br>`/appointments` | BOOK minimal patient/service and site | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/patient-access.png); states open |
| [ ] | `schedule.requests` — Appointment requests<br>`/appointments/requests` | BOOK preference/recipient context | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-06.png); full-size/state review open |
| [ ] | `schedule.new` — Request or arrange appointment<br>`/appointments/new` | IDENT minimum; service_session and offered service | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open |
| [ ] | `schedule.detail` — Appointment detail<br>`/appointments/{appointment}/detail` | BOOK request/arrangement/change and communication projection | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open |
| [ ] | `schedule.change` — Change appointment<br>`/appointments/{appointment}/edit` | BOOK original/current arrangement; recipient context | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open |
| [ ] | `schedule.arrivals` — Arrivals and waiting work<br>`/arrivals` | BOOK attendance/queues minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-07.png); full-size/state review open |
| [ ] | `schedule.attendance` — Attendance detail<br>`/attendances/{attendance}/detail` | attendance and appointment_attendance_link; routing source | [Exact V/C/A/X](page-record-mapping.md#appointments-and-arrival-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open |

### Clinical care and specialist context

[Canonical pages](pages/clinical-care-and-specialist-context.md) · Wave W4 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `clinical.work` — Consultation work<br>`/clinical/consultations` | CARE/BOOK assigned or accepted relevant work; minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open |
| [ ] | `clinical.detail` — Consultation record<br>`/clinical/consultations/{consultation}/detail` | CARE/PLAN/WORK/DECIDE/EVID relevant clinical context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open |
| [ ] | `clinical.edit` — Clinical capture<br>`/clinical/consultations/{consultation}/edit` | CARE source context; permitted PLAN/EVID | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open |
| [ ] | `clinical.amend` — Correction or addendum<br>`/clinical/consultations/{consultation}/addendum` | Original CARE and evidence version; amendment basis | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-08.png); full-size/state review open |
| [ ] | `clinical.plan` — Plan detail<br>`/clinical/plans/{plan}/detail` | PLAN/DECIDE/WORK and allowed assessment source | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open |
| [ ] | `clinical.planedit` — Plan revision<br>`/clinical/plans/{plan}/edit` | PLAN original intent/version; DECIDE scope | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open |
| [ ] | `clinical.workrecord` — Performed-work detail<br>`/clinical/performed-work/{work}/detail` | WORK/PLAN source and CARE/EVID context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open |
| [ ] | `clinical.prescription` — Prescription detail<br>`/clinical/prescriptions/{prescription}/detail` | PLAN instruction/version and relevant CARE | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-09.png); full-size/state review open |
| [ ] | `clinical.investigations` — Investigation requests<br>`/clinical/investigations` | PLAN requested items, LABREC/IMAGE return state and EVID | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open |
| [ ] | `clinical.request` — Investigation request detail<br>`/clinical/investigations/{request}/detail` | PLAN request/items and accepted receiver/exchange context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open |
| [ ] | `clinical.results` — Results awaiting review<br>`/clinical/results-review` | EVID latest relevant versions and clinical_review links | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open |
| [ ] | `clinical.review` — Result review detail<br>`/clinical/result-reviews/{review}/detail` | EVID exact version plus clinical context | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-10.png); full-size/state review open |
| [ ] | `clinical.followup` — Follow-up work<br>`/clinical/follow-up` | follow_up_item/plan links/handoff_record and limited source | [Exact V/C/A/X](page-record-mapping.md#clinical-care-and-specialist-context-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open |

### Records coordination and document work

[Canonical pages](pages/records-coordination-and-document-work.md) · Wave W4 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `records.documents` — Document work<br>`/records/documents` | EVID metadata/source versions and linked purpose; RELEASE | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open |
| [ ] | `records.document` — Document detail<br>`/records/documents/{document}/detail` | Exact EVID content/version and provenance; RELEASE decisions | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/document-manual-and-extraction.png); states open |
| [ ] | `records.referrals` — Referrals and transfers<br>`/coordination/referrals` | NEXT/EXCHANGE referral/transfer request and minimal CARE selection | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open |
| [ ] | `records.referral` — Referral/transfer detail<br>`/coordination/referrals/{referral}/detail` | NEXT/EXCHANGE/EVID exact packet and sender/receiver facts | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-11.png); full-size/state review open |
| [ ] | `records.requests` — Information requests<br>`/coordination/requests` | NEXT/EXCHANGE purpose/context and permitted conversation metadata | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open |
| [ ] | `records.request` — Request conversation<br>`/coordination/requests/{request}/detail` | Scoped conversation/messages/EVID and anchor facts | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open |
| [ ] | `records.release` — Record-sharing requests<br>`/records/sharing` | RELEASE requests/claimed authority and selection state | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open |
| [ ] | `records.releasedetail` — Sharing request detail<br>`/records/sharing/{request}/detail` | RELEASE verified basis, exact EVID selection/recipient/version | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-12.png); full-size/state review open |
| [ ] | `records.corrections` — Record correction requests<br>`/records/corrections` | RELEASE/IDENT/source correction request and evidence | [Exact V/C/A/X](page-record-mapping.md#records-coordination-and-document-work-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open |

### Hospital care

[Canonical pages](pages/hospital-care.md) · Wave W5 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `hospital.admissions` — Admission work<br>`/hospital/admissions` | STAY recommendation/administrative context; minimum IDENT/FUND subset | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open |
| [ ] | `hospital.new` — Record admission<br>`/hospital/admissions/new` | IDENT/STAY recommendation/source; relevant service/location | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open |
| [ ] | `hospital.stay` — Stay detail<br>`/hospital/stays/{stay}/detail` | inpatient_stay, permitted STAY/CARE/PLAN/MONEY summaries | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open |
| [ ] | `hospital.wards` — Wards and beds<br>`/hospital/wards` | STAY location/allocation/occupancy/readiness; minimal IDENT | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open |
| [ ] | `hospital.ward` — Ward work<br>`/hospital/wards/{ward}/detail` | STAY assignment/pending care and required instruction projection | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-13.png); full-size/state review open |
| [ ] | `hospital.nursing` — Nursing work<br>`/hospital/nursing` | STAY/MEDADMIN/NEXT assigned nursing work | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open |
| [ ] | `hospital.care` — Stay care record<br>`/hospital/stays/{stay}/care` | CARE/WORK/EVID/DECIDE in stay context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open |
| [ ] | `hospital.medicines` — Stay medicine record<br>`/hospital/stays/{stay}/medicines` | MEDADMIN current order and supply/version evidence | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open |
| [ ] | `hospital.movement` — Stay movement<br>`/hospital/stays/{stay}/movements` | STAY sender/receiver/location/care context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-14.png); full-size/state review open |
| [ ] | `hospital.dischargework` — Discharge work<br>`/hospital/discharges` | STAY pending decision/summary/onward work; finance indicator only as allowed | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/clinical-and-hospital.png); states open |
| [ ] | `hospital.discharge` — Discharge record<br>`/hospital/stays/{stay}/discharge` | STAY summary source, CARE/PLAN/EVID and NEXT | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open |
| [ ] | `hospital.readiness` — Bed turnover and readiness<br>`/hospital/bed-readiness` | STAY vacancy and SUPPORTREC work/resource context | [Exact V/C/A/X](page-record-mapping.md#hospital-care-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open |

### Laboratory and imaging

[Canonical pages](pages/laboratory-and-imaging.md) · Wave W6 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `lab.requests` — Laboratory requests<br>`/diagnostics/laboratory/requests` | LABREC source/accepted request/item and minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open |
| [ ] | `lab.new` — Laboratory intake<br>`/diagnostics/laboratory/requests/new` | IDENT local minimum and source request evidence | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-15.png); full-size/state review open |
| [ ] | `lab.request` — Laboratory request detail<br>`/diagnostics/laboratory/requests/{request}/detail` | LABREC items/specimen/report status; relevant EVID | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open |
| [ ] | `lab.collection` — Collection work<br>`/diagnostics/laboratory/collections` | LABREC requested item, specimen/container/assignment | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open |
| [ ] | `lab.specimen` — Specimen detail<br>`/diagnostics/laboratory/specimens/{specimen}/detail` | specimen/custody/lineage/work links and source item | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open |
| [ ] | `lab.processing` — Laboratory work<br>`/diagnostics/laboratory/work` | LABREC accepted analytical items and relevant EVID | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-16.png); full-size/state review open |
| [ ] | `lab.reportedit` — Report preparation<br>`/diagnostics/laboratory/reports/{report}/edit` | LABREC source result and EVID version | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open |
| [ ] | `lab.releasework` — Report review and release<br>`/diagnostics/laboratory/report-release` | EVID report version, analytical review evidence and permitted recipient | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open |
| [ ] | `lab.report` — Laboratory report detail<br>`/diagnostics/laboratory/reports/{report}/detail` | Released/superseded EVID and source report evidence | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open |
| [ ] | `lab.referral` — Referral laboratory work<br>`/diagnostics/laboratory/referrals` | LABREC outgoing items/custody, received external report and exchange | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open |
| [ ] | `imaging.requests` — Imaging requests<br>`/diagnostics/imaging/requests` | IMAGE request/schedule/minimum patient/service context | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-17.png); full-size/state review open |
| [ ] | `imaging.study` — Imaging study detail<br>`/diagnostics/imaging/studies/{study}/detail` | IMAGE actual study and EVID image/archive references | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open |
| [ ] | `imaging.reports` — Imaging reporting work<br>`/diagnostics/imaging/reporting` | IMAGE/EVID draft/version and relevant clinical source | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open |
| [ ] | `imaging.report` — Imaging report detail<br>`/diagnostics/imaging/reports/{report}/detail` | Released EVID report and allowed study links | [Exact V/C/A/X](page-record-mapping.md#laboratory-and-imaging-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open |

### Pharmacy and stock purchasing

[Canonical pages](pages/pharmacy-and-stock-purchasing.md) · Wave W6 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `pharmacy.work` — Dispensing work<br>`/pharmacy/dispensing` | SUPPLY current prescription/source and remaining actual supply | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-18.png); full-size/state review open |
| [ ] | `pharmacy.new` — New supply or sale<br>`/pharmacy/supplies/new` | SUPPLY prescription context as applicable; STOCK eligible item/batch; price | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open |
| [ ] | `pharmacy.detail` — Supply detail<br>`/pharmacy/supplies/{supply}/detail` | SUPPLY actual items/batches/version; MONEY appropriate receipt | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open |
| [ ] | `pharmacy.returns` — Pharmacy returns<br>`/pharmacy/returns` | SUPPLY original transaction and STOCK/MONEY relevant facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open |
| [ ] | `pharmacy.fulfilment` — Fulfilment work<br>`/pharmacy/fulfilment` | Accepted SUPPLY request/delivery and minimal recipient contact | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open |
| [ ] | `stock.balance` — Stock<br>`/stock` | STOCK item/batch/location projection | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-19.png); full-size/state review open |
| [ ] | `stock.batch` — Batch detail<br>`/stock/batches/{batch}/detail` | STOCK batch source/movements and product description | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open |
| [ ] | `stock.expiry` — Stock exceptions<br>`/stock/exceptions` | STOCK exceptions and source counts/condition | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open |
| [ ] | `purchase.requests` — Purchase requests<br>`/purchasing/requests` | PURCHASE indent/service need and relevant stock | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open |
| [ ] | `purchase.orders` — Purchase orders<br>`/purchasing/orders` | PURCHASE approved/proposed orders | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-20.png); full-size/state review open |
| [ ] | `purchase.new` — Prepare purchase order<br>`/purchasing/orders/new` | PURCHASE supplier terms plus STOCK product need | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open |
| [ ] | `purchase.order` — Purchase order detail<br>`/purchasing/orders/{order}/detail` | PURCHASE order/version/receipts and remaining obligation | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open |
| [ ] | `purchase.receipts` — Goods receipts<br>`/purchasing/receipts` | PURCHASE expected delivery; STOCK delivered facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open |
| [ ] | `stock.movements` — Issues and transfers<br>`/stock/movements` | STOCK source/destination item/quantity | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open |
| [ ] | `stock.counts` — Stock counts<br>`/stock/counts` | STOCK recorded and counted quantity/source | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-21.png); full-size/state review open |
| [ ] | `purchase.returns` — Supplier returns<br>`/purchasing/returns` | PURCHASE delivery/return and supplier credit facts | [Exact V/C/A/X](page-record-mapping.md#pharmacy-and-stock-purchasing-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open |

### Billing funding and accounts

[Canonical pages](pages/billing-funding-and-accounts.md) · Wave W7 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `finance.estimates` — Estimates<br>`/billing/estimates` | MONEY estimate/rate version and allowed PLAN item description | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open |
| [ ] | `finance.estimate` — Estimate detail<br>`/billing/estimates/{estimate}/detail` | estimate_version/item links, SETUP rate and source scope | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open |
| [ ] | `finance.charges` — Charges for review<br>`/billing/charges` | charge_item/work links and minimum service evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-22.png); full-size/state review open |
| [ ] | `finance.bills` — Bills<br>`/billing/bills` | bill/bill_item and permissible financial identifiers | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open |
| [ ] | `finance.bill` — Bill detail<br>`/billing/bills/{bill}/detail` | bill/items/charge links, relevant allocations and correction evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/diagnostics-pharmacy-finance-operations.png); states open |
| [ ] | `finance.funding` — Funding work<br>`/billing/funding` | FUND relevant arrangement/member/service and query state | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open |
| [ ] | `finance.fundingcase` — Funding case detail<br>`/billing/funding/{case}/detail` | FUND exact source/outcome/evidence and minimal care selection | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open |
| [ ] | `finance.claims` — Claims and payer queries<br>`/billing/claims` | FUND packet/query/decision with MONEY claim responsibility | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-23.png); full-size/state review open |
| [ ] | `finance.claim` — Claim detail<br>`/billing/claims/{claim}/detail` | FUND exact packet/version and outside receipt/decision; MONEY reference | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open |
| [ ] | `finance.collections` — Collections and advances<br>`/billing/collections` | collection/source/mode/payer and application state | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open |
| [ ] | `finance.collection` — Collection detail<br>`/billing/collections/{collection}/detail` | collection, payment_allocation and permitted receipt/source evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open |
| [ ] | `finance.applications` — Allocation work<br>`/billing/allocations` | collection/payment_allocation/bill relevant open amounts | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-24.png); full-size/state review open |
| [ ] | `finance.receivables` — Receivables<br>`/accounts/receivables` | MONEY supported balance and FUND responsibility/source | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open |
| [ ] | `finance.payables` — Supplier and partner obligations<br>`/accounts/payables` | PURCHASE accepted invoice/credit and MONEY external obligation | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open |
| [ ] | `finance.refunds` — Credits and refunds<br>`/billing/refunds` | refund_request/decision/payout and linked source collection | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open |
| [ ] | `finance.refund` — Refund detail<br>`/billing/refunds/{refund}/detail` | refund_request/source links, decision and confirmed payout evidence | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-25.png); full-size/state review open |
| [ ] | `finance.settlement` — Collection settlement<br>`/accounts/settlements` | MONEY collections, custody batches and provider/bank source | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open |
| [ ] | `finance.reconciliation` — Reconciliation<br>`/accounts/reconciliation` | MONEY/PURCHASE/FUND opening/movement/closing support | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open |
| [ ] | `finance.period` — Period review<br>`/accounts/periods/{period}/detail` | MONEY supported period position and unresolved items | [Exact V/C/A/X](page-record-mapping.md#billing-funding-and-accounts-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open |

### People support and management

[Canonical pages](pages/people-support-and-management.md) · Wave W8 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `people.staff` — Staff<br>`/people/staff` | PEOPLE operational directory; contact/assignment subset | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-26.png); full-size/state review open |
| [ ] | `people.person` — Staff detail<br>`/people/staff/{person}/detail` | PEOPLE engagement/assignment/credential verification; pay fields separately restricted | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open |
| [ ] | `people.assignments` — Assignments and cover<br>`/people/assignments` | PEOPLE site/service responsibility and cover; minimal competence outcome | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open |
| [ ] | `people.attendance` — Staff attendance work<br>`/people/attendance` | PEOPLE own/required attendance and discrepancy source | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open |
| [ ] | `people.payroll` — Payroll interface work<br>`/people/payroll` | PEOPLE approved inputs and restricted external payroll result | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-27.png); full-size/state review open |
| [ ] | `support.equipment` — Equipment<br>`/support/equipment` | DEVICE unit/service history and SUPPORTREC work | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open |
| [ ] | `support.facilities` — Facilities work<br>`/support/facilities` | SUPPORTREC affected site/space/utilities and work | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open |
| [ ] | `support.services` — Support service work<br>`/support/services` | SUPPORTREC diet/linen/waste/transport/CSSD request/custody | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open |
| [ ] | `support.incidents` — Incidents<br>`/support/incidents` | Restricted SUPPORTREC event/evidence and required care context | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-28.png); full-size/state review open |
| [ ] | `support.grievances` — Grievances<br>`/support/grievances` | Restricted SUPPORTREC complaint/source/contact/action | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open |
| [ ] | `management.overview` — Management overview<br>`/reports/overview` | ANALYTICS approved scoped aggregate definitions/results/freshness | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open |
| [ ] | `management.flow` — Patient-flow reports<br>`/reports/patient-flow` | BOOK/STAY/CARE scoped derived measures and quality counts | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open |
| [ ] | `management.finance` — Financial reports<br>`/reports/finance` | MONEY/FUND/PURCHASE authorised aggregates and exceptions | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open |
| [ ] | `management.resources` — Resource reports<br>`/reports/resources` | STOCK/DEVICE/PEOPLE authorised operational aggregates | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open |
| [ ] | `management.work` — Work and exception reports<br>`/reports/work` | NEXT/EXCHANGE/support scoped workload/response/insight evidence | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-29.png); full-size/state review open |
| [ ] | `management.saved` — Saved reports and exports<br>`/reports/saved` | ANALYTICS own/explicitly shared report selections/export runs | [Exact V/C/A/X](page-record-mapping.md#people-support-and-management-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open |

### Directories configuration and administration

[Canonical pages](pages/directories-configuration-and-administration.md) · Wave W8 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `directory.organisations` — Organisations and facilities<br>`/directories/facilities` | SETUP approved party/facility/site directory projection | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open |
| [ ] | `directory.doctors` — Doctors and professionals<br>`/directories/professionals` | PEOPLE approved professional directory/credential outcome | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open |
| [ ] | `directory.services` — Services and procedures<br>`/directories/services` | SETUP offered service/version and delivery scope | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open |
| [ ] | `directory.tests` — Tests and panels<br>`/directories/tests` | SETUP/LABREC catalogue panels/specimen descriptions | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-30.png); full-size/state review open |
| [ ] | `directory.products` — Medicines products and devices<br>`/directories/products` | product_definition and applicable supply catalogue | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open |
| [ ] | `directory.payers` — Payers schemes and employers<br>`/directories/funding-parties` | FUND/SETUP approved payer/scheme/employer identifiers and aliases | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open |
| [ ] | `directory.partners` — Partner businesses<br>`/directories/partners` | SETUP/PURCHASE/EXCHANGE permitted partner service/contact | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open |
| [ ] | `directory.codes` — Classifications and terminology<br>`/directories/classifications` | SETUP approved classification/version/licence metadata | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-31.png); full-size/state review open |
| [ ] | `directory.detail` — Directory entry detail<br>`/directories/{kind}/{entry}/detail` | Exact permitted directory kind/entry/source projection | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open |
| [ ] | `admin.facility` — Organisation and service setup<br>`/administration/facility` | SETUP approved operating/site/department/service version and authority evidence | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open |
| [ ] | `admin.schedules` — Schedules and calendars<br>`/administration/schedules` | service_session and service/site capacity context | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open |
| [ ] | `admin.rates` — Rates and funding configuration<br>`/administration/rates` | SETUP rate/package/funding terms/version/policy | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-32.png); full-size/state review open |
| [ ] | `admin.users` — Users and access<br>`/administration/access` | IAM current grants/delegation/subject-purpose links and requests | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/management-and-administration.png); states open |
| [ ] | `admin.templates` — Templates and options<br>`/administration/templates` | SETUP approved form/code/template versions and source bindings | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open |
| [ ] | `admin.integrations` — Connections and delivery exceptions<br>`/administration/connections` | EXCHANGE connection status/configuration metadata and permitted exceptions | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open |
| [ ] | `admin.audit` — Access and change audit<br>`/administration/audit` | IAM/action/change/export audit projection with redacted payload | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open |
| [ ] | `admin.stewardship` — Data stewardship<br>`/administration/data-stewardship` | RELEASE hold/retention/export/recovery and system source evidence | [Exact V/C/A/X](page-record-mapping.md#directories-configuration-and-administration-action-mapping) | [Representative concept](assets/web-design/remaining-33.png); full-size/state review open |

### Home services

[Canonical pages](pages/home-services.md) · Wave C1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `home.intake` — Home-service enquiries and requests<br>`/home-services/requests` | HOMECARE minimal request/source and IDENT purpose | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open |
| [ ] | `home.request` — Home-service request detail<br>`/home-services/requests/{request}/detail` | HOMECARE request/assessment/accepted scope; source EVID | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open |
| [ ] | `home.agreements` — Service arrangements<br>`/home-services/arrangements` | HOMECARE agreed scope/schedule/payer and source version | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open |
| [ ] | `home.arrangement` — Service arrangement detail<br>`/home-services/arrangements/{arrangement}/detail` | HOMECARE arrangement/version and relevant PLAN/FUND | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-34.png); full-size/state review open |
| [ ] | `home.schedule` — Service schedule<br>`/home-services/schedule` | HOMECARE accepted work/availability and PEOPLE competence projection | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open |
| [ ] | `home.field` — My field work<br>`/home-services/my-work` | Own HOMECARE assignment, minimal location/contact and current instruction | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open |
| [ ] | `home.service` — Service occurrence detail<br>`/home-services/services/{service}/detail` | HOMECARE occurrence; relevant CARE/PLAN/WORK/DECIDE/EVID | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open |
| [ ] | `home.pending` — Pending handovers and cover<br>`/home-services/handovers` | NEXT/HOMECARE unresolved item and assignment | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-35.png); full-size/state review open |
| [ ] | `home.equipment` — Equipment supply and custody<br>`/home-services/equipment` | DEVICE custody/use and relevant rental obligation | [Exact V/C/A/X](page-record-mapping.md#home-services-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open |

### Conditional specialist destinations

[Canonical pages](pages/conditional-specialist-destinations.md) · Wave C2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `specialty.emergency` — Emergency/casualty work<br>`/care/emergency` | Restricted IDENT/CARE/STAY/WORK relevant emergency context | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open |
| [ ] | `specialty.ot` — Operation theatre work<br>`/care/operation-theatre` | PLAN/WORK/DECIDE/STAY/support relevant procedure context | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open |
| [ ] | `specialty.critical` — Critical-care work<br>`/care/critical-care` | CARE/STAY/PLAN/MEDADMIN/NEXT relevant assigned care | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-36.png); full-size/state review open |
| [ ] | `specialty.maternity` — Maternity and newborn work<br>`/care/maternity-newborn` | Separately scoped maternal/newborn IDENT/CARE/PLAN/WORK | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open |
| [ ] | `specialty.blood` — Blood-centre work<br>`/care/blood-centre` | C blood component/request/custody; relevant WORK/DECIDE | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open |
| [ ] | `specialty.dialysis` — Dialysis service work<br>`/care/dialysis` | PLAN/WORK/DEVICE/NEXT relevant sessions and custody | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open |
| [ ] | `specialty.death` — Death and mortuary records<br>`/care/death-mortuary` | Restricted C death/custody/civil source; STAY relevant fact | [Exact V/C/A/X](page-record-mapping.md#conditional-specialist-destinations-action-mapping) | [Representative concept](assets/web-design/remaining-37.png); full-size/state review open |

### Patient and authorised helper surface

[Canonical pages](pages/patient-and-authorised-helper-surface.md) · Wave D1 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `portal.login` — Patient sign in<br>`/login` | Public patient gateway; own IAM session outcome | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.context` — Choose patient context<br>`/people` | IAM own accepted patient/representative contexts, minimum IDENT | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.home` — Home<br>`/home` | Explicit permitted BOOK/EVID/MONEY/NEXT patient projection | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.appointments` — My appointments<br>`/appointments` | BOOK own permitted request/arrangement subset | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.book` — Request appointment<br>`/appointments/new` | SETUP public/allowed service; minimum own patient context | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.appointment` — Appointment detail<br>`/appointments/{appointment}/detail` | BOOK permitted arrangement/communication | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.records` — My released records<br>`/records` | Explicit released permitted EVID index/version | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.document` — Released record detail<br>`/records/{document}/detail` | Exact permitted released EVID/version and amendment notice | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.money` — Bills and payments<br>`/payments` | Permitted MONEY bills/receipts/responsibility summary | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.bill` — Bill detail<br>`/bills/{bill}/detail` | Own permitted bill/receipt details and responsibility | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.requests` — My requests<br>`/requests` | Own permitted NEXT/RELEASE request index | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.request` — Request detail<br>`/requests/{request}/detail` | Own request/recipient-visible messages and EVID | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.services` — Home collection and home services<br>`/services` | HOMECARE/LABREC own accepted/requested service projection | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |
| [ ] | `portal.profile` — My account and sharing<br>`/account` | SELF account contact and accepted IAM relationship scope | [Exact V/C/A/X](page-record-mapping.md#patient-and-authorised-helper-surface-action-mapping) | Deferred audience |

### Conditional partner company and public surfaces

[Canonical pages](pages/conditional-partner-company-and-public-surfaces.md) · Wave D2 · U plus actual action-dependent profiles.

| Reviewed | Page key and proposed path | Record/source projection | Authority owner | Visual coverage |
| --- | --- | --- | --- | --- |
| [ ] | `partner.login` — Partner sign in<br>`/login` | Public partner gateway; own IAM session | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `partner.work` — Shared requests<br>`/requests` | EXCHANGE/NEXT permitted bilateral request projection | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `partner.detail` — Shared request detail<br>`/requests/{request}/detail` | Exact EXCHANGE/EVID selection and own accepted work | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `partner.documents` — Shared documents<br>`/documents` | Permitted received/released EVID/version/delivery | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `partner.finance` — Partner statements<br>`/statements` | Bilateral MONEY/source statement selection | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.login` — Company operations sign in<br>`/login` | Public company gateway; own IAM session | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.customers` — Customers and service scope<br>`/customers` | COMPANY service/customer metadata and aggregate status | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.customer` — Customer service detail<br>`/customers/{customer}/detail` | COMPANY service scope/onboarding/config requests; redacted usage | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.support` — Support requests<br>`/support` | COMPANY scoped ticket/minimal source evidence | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.health` — Service health and delivery<br>`/service-health` | COMPANY/EXCHANGE aggregate health/failure/usage metadata | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `company.access` — Support access requests<br>`/access-requests` | IAM/COMPANY purpose/customer/time/data/action access request | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `public.home` — Facility home<br>`/` | PUBLIC approved facility/service content | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `public.services` — Public services<br>`/services` | PUBLIC approved service descriptions and request entry | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `public.locations` — Public locations and contacts<br>`/locations` | PUBLIC approved location/contact data | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |
| [ ] | `public.enquiry` — Enquiry or booking request<br>`/enquiries/new` | PUBLIC relevant service info and own submitted receipt only | [Exact V/C/A/X](page-record-mapping.md#conditional-partner-company-and-public-surfaces-action-mapping) | Deferred audience |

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
