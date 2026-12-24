# Navigation and page catalogue

## Current Page And Shell Foundation Contract

Status: requirements recorded on 1 December 2026; implementation incomplete. This section supersedes historical “future/unselected” implementation wording below for the current staff app. Jayant requires central page metadata, reusable styled compositions and the shared resizable/collapsible sidebar behaviour seen in his personal reference repository. Existing `apps/care/web/src/config/navigation.ts` is a partial runtime registry, not proof that this contract is implemented. Product copy stays minimal; the metadata below does not imply that every property is visible on screen.

**Core implementation checkpoint:** shared registry/shell exports now exist; the app mounts only its blank root and a development-only shell example. See [implemented ownership and limits](../architecture/repository-structure.md#implemented-registry-and-shell-contracts). The complete table below remains the target contract, not a claim that action renderers, query state, saved views or full navigation are finished.

### One Page Registry, Several Consumers

| Configuration | Required meaning and consumers |
| --- | --- |
| Stable identity | Typed page key; authored Title Case title; browser-title policy. Sidebar, search, header and links derive from this identity rather than separately hardcoded strings |
| Routes | Static/dynamic pattern and typed, encoded path builders; validated route parameters; exact static routes take precedence over parameter routes. No substring-based active matching |
| Hierarchy | Parent page, breadcrumb labels, navigation group, explicit order and semantic icon key. Detail/edit pages belong in the hierarchy without automatically appearing in the sidebar |
| Presentation | Standalone/workspace layout; dashboard, list, detail or form composition; bounded content width/density variants; title placement. Explanatory subtitles are absent by default |
| Availability | Actual delivery state and enabled module requirements, separate from authorisation and user preferences. Coming Soon is honest unfinished-page content, not an enabled command |
| Display access | Typed capability references for page/action visibility; compound requirements have explicit all/any meaning. Server-side resource/scope/field checks remain independent and authoritative |
| Actions | Stable action key, label, icon, permitted placement and capability/confirmation requirements. Callbacks and domain command execution live in the feature, not in a serialised registry |
| View state | References to typed filter, sort, pagination and saved-view contracts; URL defaults and preference namespace/version. Validate query input, constrain page sizes and define which state resets on organisation/clinic change |
| Record context | Feature-owned safe record label and breadcrumb resolver; loading/not-found/forbidden/error boundaries. Do not load patient data or privileged clients inside static metadata |

Keep declarative definitions independent of React feature imports and server-only code. Route files compose their own feature; a central registry must not eagerly import every screen. Typed page keys/builders replace repeated URL strings. Do not infer access from a visible navigation item or a hidden button.

Code owns route identity, component variants and security capability contracts. Database-backed status/reason labels, approved semantic chip colours, enabled services and permitted user/page preferences can feed those contracts later. Do not accept arbitrary CSS, executable rules or permission grants from presentation configuration. The earlier field/action mappings remain the owners of what each page may read or change.

### Shared Sidebar Behaviour

Reference source inspected: `jayantgoyal`'s `packages/web/ui/src/components/sidebar-context.tsx`, `sidebar.tsx`, `application-shell.tsx`, `lib/sidebar-preferences.ts` and Studio's `app-sidebar.tsx`. These demonstrate a provider, frame slots, width preferences, drag rail, collapse state and footer account composition. This is source inspection, not a runtime or accessibility certification of that repository.

| Behaviour | Rikuj contract and acceptance condition |
| --- | --- |
| Shared frame | Brand, organisation/clinic context, scrollable navigation and footer account slots; common shell owns dimensions/scroll behaviour. Apps provide permitted items and context values |
| Desktop state | Expanded and icon-rail states; collapse preserves last expanded width. Nested groups retain their own state, with active ancestors exposed when navigating |
| Resize | Drag using pointer events with cancellation/cleanup; bounded width relative to the shell, not assumed viewport origin. Propose 216px default, 200–360px expanded range and 48px icon rail for initial comparison; these numbers require visual verification, not blind adoption of the reference's 256/200–480px values |
| Keyboard | Labelled toggle and focusable resize control; keyboard width adjustment/reset with announced bounds/current size. Enter/Space toggles must not be described as keyboard resizing. The inspected reference rail supports toggle keys, not arrow-key width adjustment |
| Persistence | Versioned, validated/clamped browser preference for width and desktop expansion. Safe initial state without hydration mismatch; malformed preferences fall back. Later account synchronisation needs a separate contract; never store access rights or patient data in these preferences |
| Mobile web | Independent Sheet open state, close on navigation, Escape/focus return and no desktop drag rail. Desktop preference must not force mobile open |
| Nested navigation | Stable keys, accessible expansion controls, semantic current-page indication, usable collapsed tooltips/flyouts. Recalculate visibility from current scope without losing the user's route silently |
| Footer and overlays | Account stays bottom-left with no repeated role line; menu stays inside viewport and adapts to sidebar width. No top-right avatar or deferred Notes/Files/Assistance pane |
| Scope changes | Clear stale record selections, searches and overlays; re-evaluate available destinations and define a safe fallback for an unavailable current page. Navigation filtering never replaces server authorisation |

### Foundation Completeness Beyond Navigation

The page registry alone does not solve styling or operation. Required shared contracts also cover design tokens and fonts; real icon dimensions after CSS; header/content title hierarchy; actions and disabled/loading states; form labels/validation/dirty navigation; tables with sorting, visibility and pagination; date-only versus timed values; accessible overlays and focus; scoped DTO adapters for fixtures and later APIs; error/retry/not-found states; and browser evidence at fixed scope/viewport. Build these compositions when the active flow consumes them, rather than scaffolding every possible platform component now.

Ownership and the ordered repair gates are in [repository boundaries](../architecture/repository-structure.md#shared-page-and-shell-implementation-boundary). The [visual specification](first-flow-ui-specification.md#visual-specification-before-further-implementation) owns appearance; it is not replaced by the metadata registry. The [active checklist](../product/implementation-checklist.md#foundation-repair-before-more-pages) owns execution status.

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="detailed-application-comparison-and-page-catalogue"></a>

## Detailed application comparison and page catalogue

**30 November 2026 — requested research deliverable.** The comparison, sidebars, paths and actions below are **C: proposed design candidates**, synthesised from existing workflow/field owners and the selected public evidence. They are not observed local software use, approved grants, a final product/app count, physical tables, code folders or implemented pages. Customer target remains open. Staff feedback comes later, not as a new gate. The scope is a common clinic/hospital foundation with connected-business variations; it does not promise complete emergency, maternity, OT, specialty, accounting or regulatory software.

**Read in order:** [application alternatives](#compare-applications-without-multiplying-products) → [business comparison](#business-configuration-and-channel-comparison) → [exact sidebar compositions](#exact-candidate-sidebar-composition-by-setting) → [page conventions](#page-catalogue-conventions-and-inherited-contracts) and the fifteen catalogue groups → [paper walkthroughs](#paper-walkthroughs-of-the-proposed-navigation) → [remaining decisions](#decisions-remaining-after-this-catalogue). The catalogue is a review library; it is not a requirement to build190pages first.

<a id="evidence-used-for-this-comparison"></a>

### Evidence used for this comparison

| Primary source inspected30November2026 | Narrow finding used; limit |
| --- | --- |
| [NIC e-Hospital module description](https://ehospital.gov.in/ehospitalsso/ehosModuleList.jsp) | Publisher groups registration/appointments, clinical care, admission/discharge/transfer, laboratory, radiology, stores/pharmacy, billing and conditional OT/support work. It also describes assisted queue registration without ABHA. This supports comparing distinct functions, not copying its flow, permissions or menu. |
| [Bahmni laboratory description](https://www.bahmni.org/laboratory) | Publisher describes a separate laboratory subsystem connected to clinical software, sample/test work, validation and outside-lab referrals. It demonstrates a connect/reuse option; it does not establish that we should duplicate patients or automatically transmit every order/report. |
| [Gofrugal batch/expiry help](https://community.gofrugal.com/portal/en/kb/gofrugalretaileasy/inventory-management/physical-inventory/articles/batch-and-expiry) | Help describes separate item setup, purchase entry and sales batch selection. This supports keeping product/batch/stock and actual supply visible in pharmacy work. Its mandatory fields, expiry decisions, tax labels and keyboard shortcuts are vendor behaviour, not adopted legal or dispensing rules. Embedded screenshots were not inspected; only page text was used. |
| [Portea service/process description](https://www.portea.com/) | Publisher describes booking/contact, assessment, matching, home services and follow-up. This supports examining coordination and actual delivered work separately from enquiries. No consumer account, caregiver app, operational handoff or claimed performance/size figure was verified. |
| [W3C WAI menu structure](https://www.w3.org/WAI/tutorials/menus/structure/) | Guidance supports descriptive navigation labels, current-page indication, semantic structure and consistent order/wording/destinations across screen sizes. It does not select a component library or certify a proposed menu's accessibility. |

Earlier [five-business evidence](business-comparison.md#small-clinic-hospital-lab-pharmacy-and-home-care-comparison) and [same-patient handoffs](../journeys/connected-businesses.md#same-patient-connections-across-five-businesses) remain primary homes for those findings. These five selected pages were opened; no private app, demo, signup, booking, procurement or software installation occurred. Search-only results, old vendor tax/commission/substitution claims and marketing testimonials were not adopted as requirements.

<a id="compare-applications-without-multiplying-products"></a>

### Compare applications without multiplying products

Use **staff**, **patient**, **partner**, **company** and **public** below as conceptual audience surfaces. They are not committed deployments or five mandatory apps. Separate authentication/access boundaries may be needed even if code and components are shared. One person's account may have several independently authorised capacities; do not infer cross-business access from a single login.

| Option | Small clinic | Hospital | Independent lab / pharmacy / home care | Benefit, cost and proposed position |
| --- | --- | --- | --- | --- |
| Shared staff web product with configured functions | Reception, doctor, cashier and owner views can share patient facts | Departments and sites obtain different workspaces and work lists | A business can use relevant laboratory, retail or home-service functions under its own scope | **Preferred comparison baseline**, not final architecture. Less duplicate work, but requires deliberate module boundaries, access and context handling |
| Separate doctor/reception/nurse/finance apps | More switching for people holding several jobs | Could fit distinct device/task needs, but fragments handoffs | Rarely justified solely by job title | **Do not select merely by role.** Evaluate only where workflow, device or trust boundary benefits outweigh release/support/context costs |
| Separate specialist system connected to staff product | Retain outside lab/pharmacy rather than run it internally | LIS, image archive/viewer, accounting/payroll and instruments may remain independent | Existing business software may stay authoritative | **Supported coexistence option.** Define accepted requests, source references, returned versions and reconciliation; no automatic shared chart |
| Patient responsive portal | Booking requests, released records and bills without installation | Same tasks plus appropriately released stay/discharge information | Collection/service requests, released reports, order/service progress as applicable | **First channel to specify and compare**, not a selected launch. Assisted access remains available; patient and helper are distinct |
| Native patient mobile app | Installation/support may exceed benefit for occasional use | Could support recurrent tasks and device features | Could support repeated home services/collection interactions | **Conditional.** Must justify notifications/device/offline requirements; compare phone web and existing PHR first; never required to receive care |
| Staff tablet/phone experience | Limited doctor/document capture may help | Bedside rounds, nursing or sample handoffs may need it | Home-care and collection staff work away from counters | **Task-based responsive/mobile specification.** Native/offline writes not selected; no GPS/continuous tracking default |
| Separate management application | Doctor-owner may prefer same product with changed purpose | Cross-site reports can remain in shared web with scoped mobile summaries | Owner may need a concise stock/financial/work view | **Management workspace first.** Separate app only for a demonstrably different task; report access is not administrator power |
| Partner portal | Useful if recurrent outside requests need visible responses | Referrers, outsourced services and payer queries may benefit | Referral/collection-network work could benefit | **Conditional limited surface.** Compare controlled document exchange/API first; partner cannot browse another business's entire patient list |
| Internal company console | Not a clinic administration screen | Not hospital/group leadership | Not business-owner reporting | **Distinct purpose.** Customer/service setup, support, incidents and usage; no default patient-chart access |
| Public facility website | Optional services/contact/enquiry pages | Optional multi-location/service information | Optional public collection/store/service information | **Optional public surface.** May be existing CMS/website; no need to build a website editor or promotions platform now |

**Recommendation for the next design exercise:** specify the shared staff experience, patient phone-web tasks and independent-business handoff contracts first. Treat specialist integrations, partner access, native apps, company operations and public sites as explicitly bounded alternatives/extensions. This is not an instruction to build a clinic-only MVP or implement every surface at once. Buyer/operator, branding, domain name, login UX, billing subscription, deployment and database namespace are separate choices.

<a id="business-configuration-and-channel-comparison"></a>

### Business configuration and channel comparison

| Setting | Default workspace to study | Conditional workspaces | Records maintained here versus received | Device/connectivity and management question |
| --- | --- | --- | --- | --- |
| Small consultation clinic | Reception, patients, appointments/arrival, consultation, documents, bills/receipts, reports | Own dispensing, minor procedures, funding, equipment, staff support when offered | Local registration, clinical entries and bill/collection; external lab report/prescription/history remain sourced copies | Counter desktop and doctor tablet/desktop; patient phone web/assisted counter. Owner needs waiting work and financial exceptions, not every hospital panel |
| Hospital | Above plus admissions, ward/nursing work, discharge, departmental requests, coordinated finance/support | Emergency, OT, critical care, maternity/newborn, blood, dialysis and other offered services | Hospital stay/movements/team responsibility and local departmental work; outside services preserve separate operator/source | Shared terminals, bedside tablet/phone and management web. Occupied, allocated, cleaned and ready are different capacity facts |
| Independent lab / collection centre | Requests, patient intake, collection/receipt, sample work, report versions, release, billing | Referral testing, courier/branch work, home collection, partner settlement, instruments | Collector records collection/custody; testing/reporting business records its work and authored report; neither becomes the clinic's clinical assessment | Counter/testing desktop, optional field collection phone. Collection-only centre must not acquire report-authorisation screens automatically |
| Independent pharmacy | Counter supply/sales, prescription context where applicable, products/batches, stock, purchase/return, payments | Branch transfer, fulfilment/delivery, partner credit and equipment as actually offered | Prescription is received evidence; actual batch/quantity supplied and sale/receipt are pharmacy records | Fast desktop/barcode workflow; owner phone summary optional. Patient identity requirements vary with lawful transaction context, not a universal full hospital registration |
| Independent home care | Intake, service assessment/acceptance, scheduling/assignment, actual service, care records, handovers and billing | Repeated courses, attendant shifts, collection, equipment rental/supply and specialist integrations | Referring papers remain source documents; accepted service, staff responsibility and actual work belong to home-care operator | Coordinator web and field phone/tablet; patient/helper purpose varies. Booked work is not accepted staffing or actual attendance |

A business can occupy more than one setting. A hospital with an outsourced lab should not be modelled as owning that lab's report authorship because the lab works on its premises. A business providing only one service gets the relevant workspace subset; mixed or group businesses do not require a rigid clinic/hospital binary.

<a id="sidebar-composition-and-scope-rules"></a>

### Sidebar composition and scope rules

The catalogue below is a **destination library**. It is not one expanded sidebar. Proposed paths are relative to the conceptual surface, not actual hosts, frontend folders or APIs. No current URL is changed. `{patient}`, `{appointment}`, `{stay}` and similar placeholders mean a scoped public route reference whose format is still undecided, never a raw UUID or assumed globally unique code. Business/site scope comes from an authorised selected context, not from a user's ability to edit a URL. Selecting “all permitted sites” is a reporting/list scope only where supported, not permission to mutate an unspecified site's record.

| Position | Content and behaviour to specify |
| --- | --- |
| Sidebar header | Selected operating organisation/business and facility/site switchers; distinguish all-permitted view from one working site; no database/schema selector |
| Primary navigation | Relevant functional groups below, with current page and expanded parent; stable labels across roles rather than duplicate role-specific copies |
| Page header | One page title and breadcrumb; essential record/context only; avoid repeating the title in content or adding explanatory clutter |
| Page toolbar | Search, contextual filters, saved views, authorised actions; advanced filters can use a side sheet; scope switchers stay in sidebar |
| Record subnavigation | Patient/stay/order context tabs or local links; each subpage below retains a direct URL and correct parent context |
| Context tools | Optional preview/document/task tools showing the selected record; not an independent copy of its facts or a substitute for full detail |
| Personal/support footer | Preferences, help and account/session controls; changing user purpose or site must re-evaluate access |

Use a group and its page links as the normal two navigation levels. Further record detail belongs in contextual navigation rather than a fourth nested sidebar. Permit search/favourites for authorised destinations, without making search results a permission bypass. Hide an unavailable service group; for enabled work distinguish no data, no matches and no access. Do not fill the eventual application with speculative pages labelled “Coming soon” merely because the catalogue contains them.

| Sidebar profile | Primary groups and intended starting points | Conditional groups; explicitly not automatic |
| --- | --- | --- |
| Clinic | Start; Patients; Appointments; Clinical care; Records/coordination; Billing; Reports | Pharmacy; Diagnostics; Stock; People/support; Administration. Hospital care absent unless the business actually offers relevant services |
| Hospital | Start; Patients; Appointments; Clinical care; Hospital care; Diagnostics; Pharmacy; Billing; Records/coordination; Reports | Stock/purchasing; People/support; specialised services and Administration according to work and authority |
| Collection centre / laboratory | Start; Patients/intake; Laboratory; Records/coordination; Billing; Reports | Home collection, stock, partner work and administration; collection-only staff lack analytical/report-release actions unless separately authorised |
| Pharmacy | Start; Dispensing/sales; Stock/purchasing; Billing/accounts; Reports | Prescription requests/fulfilment, partner work, patient-customer detail, people/support and administration; no general hospital chart access |
| Home care | Start; Patients; Home services; Records/coordination; Billing; Reports | Field work, equipment/stock, partners and administration; hospital ward/bed menus do not follow a discharged patient home |

These are context defaults, not approved grants. A person authorised for two business profiles can switch context or purpose without receiving their union of record access everywhere.

<a id="exact-candidate-sidebar-composition-by-setting"></a>

### Exact candidate sidebar composition by setting

The following compositions use the **page labels and keys in the catalogue below**. Order is proposed, not evidence of universal practice. `Conditional` means offer only when the business performs that work and the user may see it. Expand/collapse group presentation is an interaction choice, not a permission. Record/new/edit pages are reached from their owning list; they are deliberately omitted from these sidebars. Business configuration supplies the relevant groups; individual authority narrows them further.

| Profile | Proposed sidebar group | Pages in order; catalogue keys identify the exact destinations |
| --- | --- | --- |
| Clinic | Start | My day (`start.day`); My work (`start.work`); Team work (`start.team`, lead function only) |
| Clinic | Patients | Patients (`patient.list`); Registration review (`patient.uncertainty`, assigned review function) |
| Clinic | Appointments | Appointments (`schedule.calendar`); Appointment requests (`schedule.requests`); Arrivals and waiting work (`schedule.arrivals`) |
| Clinic | Clinical care | Consultation work (`clinical.work`); Investigation requests (`clinical.investigations`); Results awaiting review (`clinical.results`); Follow-up work (`clinical.followup`) |
| Clinic | Billing | Estimates (`finance.estimates`); Charges for review (`finance.charges`); Bills (`finance.bills`); Collections and advances (`finance.collections`); Receivables (`finance.receivables`); Credits and refunds (`finance.refunds`) |
| Clinic | Records and coordination | Document work (`records.documents`); Referrals and transfers (`records.referrals`); Information requests (`records.requests`); Record-sharing requests (`records.release`); Record correction requests (`records.corrections`) |
| Clinic | Reports | Management overview (`management.overview`); Patient-flow reports (`management.flow`); Financial reports (`management.finance`); Work and exception reports (`management.work`) |
| Clinic | Directories and Administration | Relevant directory pages and administration subset listed below; separate read/edit powers |
| Clinic | Conditional service groups | Laboratory/imaging, pharmacy, home services, stock/purchasing and support pages below, only if offered; funding/claims/settlement/reconciliation added to finance when in scope |
| Hospital | Shared clinic groups | Same patient/appointment/clinical/records destinations; same canonical details, not new hospital copies |
| Hospital | Hospital care | Admission work (`hospital.admissions`); Wards and beds (`hospital.wards`); Nursing work (`hospital.nursing`); Discharge work (`hospital.dischargework`); Bed turnover and readiness (`hospital.readiness`) |
| Hospital | Diagnostics | Laboratory requests (`lab.requests`); Collection work (`lab.collection`); Laboratory work (`lab.processing`); Report review and release (`lab.releasework`); Referral laboratory work (`lab.referral`); Imaging requests (`imaging.requests`); Imaging reporting work (`imaging.reports`), only relevant departments |
| Hospital | Pharmacy | Dispensing work (`pharmacy.work`); Pharmacy returns (`pharmacy.returns`); Fulfilment work (`pharmacy.fulfilment`, if offered) |
| Hospital | Finance | Clinic Billing pages plus Funding work (`finance.funding`); Claims and payer queries (`finance.claims`); Allocation work (`finance.applications`); Supplier/partner obligations (`finance.payables`); Collection settlement (`finance.settlement`); Reconciliation (`finance.reconciliation`) |
| Hospital | Conditional services | Enabled emergency, OT, critical-care, maternity/newborn, blood, dialysis or death/mortuary entries under a service group; detailed destinations remain to be decomposed, not complete modules |
| Laboratory / collection centre | Start and intake | My day; My work; Patients; Registration review as applicable; no general clinic consultation queue |
| Laboratory / collection centre | Laboratory | Laboratory requests; Collection work; Laboratory work; Report review and release; Referral laboratory work, using the exact `lab.*` keys above; testing/release entries omitted for a collection-only centre without those functions |
| Laboratory / collection centre | Business work | Relevant Billing/Records/Reports/Directories pages; optional stock/purchasing, home collection and partner surface. Home collection maps to accepted home-service schedule/field work with collection context, not a duplicate patient app |
| Pharmacy | Start | My day; My work; relevant notifications; no assumed doctor consultation or hospital stay group |
| Pharmacy | Dispensing and sales | Dispensing work; Pharmacy returns; Fulfilment work if offered. New supply/sale is a page action, not an extra top-level menu |
| Pharmacy | Business work | Stock/purchasing group below; Bills, Collections, Allocations, Receivables/Payables, Refunds, Settlement/Reconciliation as applicable; Financial/Resource reports and relevant directories. Patient-linked customer context is conditional, not forced full registration |
| Home care | Start and patients | My day; My work; Patients; related records/coordination; no ward/bed menu |
| Home care | Home services | Enquiries and requests (`home.intake`); Service arrangements (`home.agreements`); Service schedule (`home.schedule`); My field work (`home.field`); Pending handovers and cover (`home.pending`); Equipment supply and custody (`home.equipment`, if offered) |
| Home care | Business work | Relevant Billing/Funding/Records/Reports/Directories/People subset; clinical documentation linked to actual service, not manufactured clinic attendance |
| Any enabled business | Stock and purchasing | Stock (`stock.balance`); Stock exceptions (`stock.expiry`); Purchase requests (`purchase.requests`); Purchase orders (`purchase.orders`); Goods receipts (`purchase.receipts`); Issues/transfers (`stock.movements`); Stock counts (`stock.counts`); Supplier returns (`purchase.returns`) |
| Any enabled business | People and support | Staff (`people.staff`); Assignments and cover (`people.assignments`); Attendance (`people.attendance`); Payroll interface (`people.payroll`, if in scope); Equipment (`support.equipment`); Facilities work (`support.facilities`); Support service work (`support.services`); Incidents (`support.incidents`); Grievances (`support.grievances`) |
| Any enabled business | Directories | Organisations/facilities (`directory.organisations`); Doctors/professionals (`directory.doctors`); Services/procedures (`directory.services`); Tests/panels (`directory.tests`); Medicines/products/devices (`directory.products`); Payers/schemes/employers (`directory.payers`); Partners (`directory.partners`); Classifications (`directory.codes`), only relevant catalogues |
| Any enabled business | Administration | Organisation/service setup (`admin.facility`); Schedules (`admin.schedules`); Rates (`admin.rates`); Users/access (`admin.users`); Templates/options (`admin.templates`); Connections (`admin.integrations`); Audit (`admin.audit`); Data stewardship (`admin.stewardship`) |
| Patient / helper | Patient navigation | Home (`portal.home`); My appointments (`portal.appointments`); My released records (`portal.records`); Bills/payments (`portal.money`); My requests (`portal.requests`); Home services/collection (`portal.services`, conditional); account/preferences utility. Patient-context selection precedes record display |
| Partner | Limited relationship navigation | Shared requests (`partner.work`); Shared documents (`partner.documents`); Partner statements (`partner.finance`, conditional) |
| Company operations | Service operations navigation | Customers/service scope (`company.customers`); Support requests (`company.support`); Service health (`company.health`); Support access requests (`company.access`) |
| Optional public website | Public navigation | Facility home (`public.home`); Services (`public.services`); Locations/contacts (`public.locations`); enquiry/booking entry as an action. Existing website can supply this; not part of staff sidebar |

“Shared clinic groups” means reuse of destinations, **not inheritance of clinic permissions**. A hospital billing worker may see only the finance subset; an owner may see reports without clinical records. Large groups should collapse or prioritise authorised destinations by current work; the catalogue does not require every permitted page to be expanded or pinned. Configuration choices must not make essential patient context or accessible navigation disappear unpredictably.

<a id="page-catalogue-conventions-and-inherited-contracts"></a>

### Page catalogue conventions and inherited contracts

Every row is one proposed destination. **S** means sidebar destination, **R** record/context subpage reached from a list/detail, **U** personal utility, **G** access/session gateway. A create/edit/action page is not another sidebar entry. Query filters/saved views do not create new clinical or financial facts. Queue/list/detail pages are different presentations of the owning records; no generic queue is made the owner of diagnoses, report releases or money.

Each table's scope paragraph gives applicable settings, functions and record owners. Each row adds its task/actions and handoff. Permission names/role grants and final state vocabularies remain open: “release”, “approve” and “edit” identify action contracts to design, not permission already granted. Except for personal/public scope, apply organisation/facility/site and record-level authority; a multi-site record must use a deliberately selected access rule, not an inferred union.

**State profiles inherited by every row:** list pages need loading/empty/no-match/partial/error/stale/scope-change/denied cases, bounded search/filter/sort/pagination and authorised exports. Detail pages need not-found-or-not-disclosable, missing/uncertain source, superseded version, concurrent change and denied action. Forms need original versus proposed values, validation/unknown-value handling, draft or interrupted input where appropriate, duplicate retry and completion confirmation. Uploads/payments/communications additionally separate requested, accepted, failed and confirmed events; no success inferred from a button click. Gateways need session expiry/re-authentication and safe return destination; do not display patient data before access resolves. Exact UX, transitions and persistence are later design contracts, not implemented state machines.

**Common channels:** staff list/finance/configuration pages are desktop-web candidates; record pages may adapt to tablets. Patient and field pages are phone-web candidates. No claim of native, offline-write or device integration support. All rows have decision status **proposed / not implemented**. These inherited clauses avoid repeating ten identical requirements in every row; domain-specific exceptions appear in task notes and the walkthroughs.

<a id="contextual-specialty-and-process-views-rather-than-duplicate-modules"></a>

### Contextual specialty and process views rather than duplicate modules

Dental tooth/site chart, eye/lens findings, rehabilitation goals/session work and specimen lineage attach to the relevant clinical plan, findings, performed work and evidence pages. Their detailed forms remain specialty-specific; they are not four copies of patient identity. The existing [specialty coverage map](../domains/specialty-coverage.md#detailed-specialty-coverage-map) is broader than these examples, and its uninspected families remain gaps rather than completed UI specifications.

Cashless, reimbursement, PM-JAY/state-scheme and employer-funded work can be labelled saved process views of the appropriate funding/claim work, with their own applicable fields/evidence/deadlines. They are not four interchangeable statuses or four mandatory apps. If a later task comparison needs dedicated pages, choose them explicitly; current candidates `/billing/funding` and `/billing/claims` retain process/source filters. A retail pharmacy's direct sale, hospital-issued bill and patient reimbursement packet must not share a misleading “claim submitted” state.

Existing clinical dictionary detail is strongest around the reviewed clinical slice. A page referencing stock, payroll, claim adjudication, clinical specialty or company subscriptions does **not** mean its detailed database model already exists. Link to the current field owner and record that gap during the next mapping step rather than inventing columns to satisfy this catalogue.

<a id="functional-perspectives-without-a-premature-permission-matrix"></a>

### Functional perspectives without a premature permission matrix

| Working capacity, not final role | Proposed start and visible work | Separate authority still to define |
| --- | --- | --- |
| Reception | My day; Patients; Appointments; Arrivals; administrative requests | Particulars correction versus clinical edit, contact use, record release and money actions |
| Doctor / appropriate clinical professional | Consultation work, clinical records, results review, relevant stay/home service | Scope of practice, signing, addenda, prescriptions and decisions; no automatic employee/payroll access |
| Nurse / ward team | Ward/nursing work, assigned stay care/medicine context and handovers | Accepted responsibility, administration/documentation scope and correction authority |
| Lab collector / technician / report authoriser | Collection/receipt, analytical work or release workspace according to function | These three functions do not receive identical rights; source operator and report version matter |
| Pharmacy / stores / purchaser | Dispensing or custody/purchase destinations as assigned | Supply versus stock correction, purchase approval, supplier credit and refund powers |
| Home-service coordinator / field professional | Accepted requests/schedule or My field work | Allocating work versus accepting responsibility/performing/documenting care |
| Cashier / billing / payer desk / accountant | Relevant bill/funding/collection/allocation/reconciliation work | Rate override, financial approval, payout, posting and balance authority |
| Department lead / owner / management | Team work and defined scoped reports | Staff clinical access, financial approval, data export and account administration separate |
| Facility administrator / company support | Approved configuration or bounded support workspace | Not blanket chart access; clinical/financial authority needs independent basis |
| Patient / helper / partner | Appropriate released/purpose-limited surface | Identity/context/representation/relationship and action-specific sharing checks |

This records what must be distinguished, not a selected set of permission codes or a universal role hierarchy. One person can hold several capacities; the current action still needs its own scope. Module enablement, menu visibility, record access and permission to mutate/release/approve are four checks, not one.

<a id="paper-walkthroughs-of-the-proposed-navigation"></a>

### Paper walkthroughs of the proposed navigation

These **fictional navigation tests**, not executed browser flows or clinical/financial guidance, check connections and missing decisions. Names and amounts are illustrations. Short aliases below are not chosen `public_id` formats. Open the relevant canonical record from every list; contextual patient pages link to it rather than make copies.

| Case | Steps through proposed pages | What remains owned where; blocking condition and recovery |
| --- | --- | --- |
| Clinic reception → doctor → outside lab → review | Asha is registered through `/patients/new`, then reception uses `/appointments/new` or `/arrivals`. Doctor opens consultation from `/clinical/consultations`, requests two items, and records source evidence when one returned report arrives. Doctor uses `/clinical/results-review` then the exact review record | Local patient/attendance and actual doctor remain distinct. Outside lab not granted clinic chart. Missing result keeps that item unresolved, not whole consultation magically incomplete; a received report is not reviewed until attributable review occurs |
| Clinic bill and patient access | Asha's consultation charge is reviewed; an assumed issued ₹500 bill is opened at `/billing/bills/{bill}/detail`; confirmed ₹500 collection is opened separately and applied once. Patient uses `/payments` for authorised bill/receipt and `/records` for released instruction | ₹500 bill minus ₹500 applied collection leaves ₹0 for that bill; reprint does not add another collection. Patient-context resolution and release authority are needed before access; a shared phone/helper login cannot supply them |
| Hospital admission → ward → discharge | Ravi has an actual stay recorded from `/hospital/admissions/new`. Ward uses `/hospital/wards/{ward}/detail`, care/medicine subpages and movement record. Clinical discharge decision/summary is handled in stay context; support completes `/hospital/bed-readiness` after actual departure/vacancy | Admission recommendation/allocation does not establish occupancy. Missing required handoff/documentation routes to owner; no universal financial-care/departure gate. Pending report remains assigned after departure and any amended summary retains original |
| Collection centre → testing lab → clinic | Collection centre uses lab intake/collection and specimen detail. Testing operator records accepted work and releases its own report. Clinic receives a permitted report version and records clinical review; optional partner request carries exact source references | Collected versus received versus tested/released/reviewed distinct. Rejected specimen/recollection is new evidence; same patient name does not auto-merge identities. Exact exchange/acceptance and acknowledgement contract remains open |
| Pharmacy prescription → partial supply → return | Pharmacy uses `/pharmacy/supplies/new`, selects actual product/batch/quantity and opens supply detail. Assumed instruction is for10units;6are supplied,4remain unsupplied unless separately cancelled/changed. A returned unit uses return work and financial review | Prescription is not supply or permission to substitute. Physical return does not automatically create usable stock or bank refund. Patient chart and helper identity not inferred from a sale; no unexplained negative stock/payment |
| Home-care request → accepted work → actual service | Coordinator opens request, documents assumed acceptance/arrangement, allocates schedule; professional sees only own permitted `/home-services/my-work` and actual service. Unfinished work appears in handover/cover and patient receives permitted updates | A package of4planned sessions with3performed has1not-yet-performed, not4billable by inference. Cancelled/interrupted service and actual payment rules need explicit agreement. No staff acknowledgement or actual arrival inferred from schedule |
| Management and independent-business context switch | Authorised owner uses `/reports/overview` and drills into permitted billing/work records; switches to another site/business through sidebar and reloads allowed destinations | Old selected patient/preview/search/cache cannot persist as accessible data under new context. No access yields limited denial/not-disclosure; no records yields empty view. Aggregate/report authority does not grant clinical-edit access |

<a id="navigation-failure-and-missing-contract-checks"></a>

### Navigation failure and missing-contract checks

| Check | Proposed page behaviour to specify | Still-open implementation contract |
| --- | --- | --- |
| Direct link to another site's patient/report | Re-resolve scope before exposing record or preview | Exact multi-site visibility and non-disclosure policy; backend enforcement |
| Shared mobile number or uncertain identity | Show purpose/source and route registration review; do not merge | Matching/correction policy and suitable uncertainty presentation |
| Cancelled/rescheduled appointment | Preserve original/change context; don't silently mark attended/no-show | Allowed actors, notification evidence and exact transitions |
| Interrupted note/upload | Show safe draft/upload state; exact source file version retained | Resumption/idempotency, storage limits/scanning, author/signing boundary |
| Amended or late report | Distinguish old/new released versions and pending clinical review | Recipient notification/receipt, review owner and corrected instruction propagation |
| Payment pending or replayed callback | Preserve pending/failed/confirmed difference and existing collection | Payment-provider authority, reconciliation, idempotency and failed/reversed payment handling |
| Wrong patient allocation or partial refund | Route finance review and retain linked original evidence | Posting authority, approval policy, allocation/reversal invariants |
| Changed shift or staff absence | Route unaccepted/unfinished work without assuming new care acceptance | Exact assignment/cover/handoff authority; no work-round/QA model selected |
| Read-only or disabled service | Hide irrelevant destinations; enforce actions at source; explain authorised limitations | Entitlement/configuration model versus user/record access |
| Large lists, slow links or expired session | Bounded lists, retained safe filters, no stale cross-context records; re-authenticated safe return | Query/filter/pagination contracts, cache scope, latency targets, draft expiry |
| Phone/keyboard/language use | Stable labels and destination, focus/current-page indication, readable record context | Measured keyboard/screen-reader/responsive tests, language and date/unit choices |
| Downtime/paper re-entry | Attribute original capture and later entry; flag unresolved comparison | Approved fallback, duplicate reconciliation and financial replay policy; offline writes not assumed |

<a id="page-metadata-and-code-organisation-handoff"></a>

### Page metadata and code-organisation handoff

No repository/application structure is created here. The future implementation should derive sidebar, breadcrumbs, titles and links from one reviewed navigation/page registry, and reference the separately enforced action/access contract. Stable page keys in this catalogue are candidate metadata keys, not database columns or production constants. Clinical/funding options and user preferences may be database-backed later; static route identity is a code contract, not necessarily a database row.

Separate page identity from saved queue filters, business/service enablement, record access and personal view preferences. A saved “cashless queries” view can point at the same page key with permitted filter state; it does not require another global module. The eventual code layout should group owned domain behaviour and shared components without equating a URL, app boundary and PostgreSQL schema. Exact frontend frameworks, shared packages, backend folders, runtime/app deployments and migration model remain unchosen.

**Catalogue size:**190proposed destinations across15functional/audience groups, including14patient-surface and15partner/company/public destinations. These are navigation records for review, not190sidebar entries, implemented pages, independently priced products or database tables. Seven specialist entries remain bounded placeholders for deeper service design.

<a id="existing-record-owners-for-the-next-mapping-step"></a>

### Existing record owners for the next mapping step

These group-level pointers connect the catalogue to existing research; they do not claim that every page's action/field contract is already mapped.

| Catalogue concern | Existing record and workflow home |
| --- | --- |
| Organisation/site, staff engagement and assignment | [Facility setup and organisation](../domains/organisation/facilities/README.md) and [clinical authority distinctions](../platform/access/evidence/README.md) |
| Patient, related people, appointments and attendance | [Reception and patient access](../domains/patient-access/registration/README.md) |
| Consultation, plan/revision, actual work and review | [OPD clinical research](../domains/clinical-care/consultation/README.md), [clinical ERD](../domains/clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) and [logical dictionary](../domains/clinical-care/dictionary/README.md#clinical-erd-data-dictionary) |
| Admission/stay/ward responsibility/departure | [Inpatient admission](../domains/hospital-care/admission/README.md) and its linked downstream owners |
| Laboratory collection/testing/report versions and outside work | [Laboratory](../domains/diagnostics/laboratory/README.md) and [independent collection centres](../domains/diagnostics/laboratory/independent-collection-centre-candidates.md) |
| Supply, prescription context and pharmacy business | [Outpatient pharmacy](../domains/pharmacy/dispensing/README.md) and [community pharmacy](../domains/pharmacy/dispensing/community-pharmacy-business-candidates.md) |
| Funding, collection, allocation, refund and reconciliation | [Charges and funding synthesis](../domains/finance/self-pay/README.md#charges-funding-payments-and-reconciliation-workflow-review), linking private/scheme/employer/finance owners |
| Home-service acceptance, actual work and equipment | [Home care](../domains/clinical-care/home-care/README.md) and [independent home-care business](../domains/clinical-care/home-care/paid-independent-home-care-candidates.md) |
| Documents, authority, custody and sharing | [Medical records](../platform/records/README.md) |
| Stock, support, management and software lifecycle | [Support operations inventory](../domains/support-operations/working-inventory.md#support-operations-working-inventory) and its existing specialist owners |
| Patient/partner exchange and original versus copy | [Five-business handoffs](../journeys/connected-businesses.md#same-patient-connections-across-five-businesses); audience surfaces do not create a universal cross-business patient master |

<a id="decisions-remaining-after-this-catalogue"></a>

### Decisions remaining after this catalogue

1. **Select/refine application boundaries:** accept or change the shared-staff baseline, patient phone-web comparison and conditional partner/native/public/company surfaces. Resolve group/multi-business scope without picking a customer target by accident.
2. **Work through page/action access and ownership:** use the existing field owners, clinical dictionary and source documents to map every destination to read/change/release/approve/share responsibilities. Define narrow helper/partner/support actions and multi-site policy. Functional perspectives above are not approved grants.
3. **Fill bounded domain gaps:** detailed specialist entry pages, full funding/claims/accounting, laboratory/instrument/quality, pharmacy/legal transaction rules, home-care agreements, HR/payroll and company subscriptions have their own deeper contracts. Their presence in navigation is not completed modelling.
4. **Refine interaction contracts:** forms/actions/field dependencies, initial states, error/correction/concurrency/duplicate retry, notifications, table filters/pagination/export and responsive accessibility. Choose reusable component/library approach after tasks, not a custom UI build now.
5. **Then physical database/API design:** final common columns/identifiers, domain schemas, tenancy/access, types/constraints/history, file ownership, transactions/indexes/cache/resource budget and migration/recovery process. No table creation is authorised by this catalogue.

**Completion judgement:** detailed application comparison, configured-sidebar proposals, page-level destination catalogue and seven paper walks are prepared for review. They replace the earlier unexpanded orders1–2 outline, but do not claim tested usability, approved routes/policies, complete specialty requirements or completed development. The subsequently authorised [page/action mapping](page-action-contracts.md#page-actions-records-and-proposed-authority) now supplies the proposed record/function/decision/disclosure contract; selected policy and true field gaps still need refinement before physical setup. All37AI hypotheses remain U/untested; no interviews, ERD/table proliferation, migrations, implementation, hosting or live integration.


### Runtime Breadcrumb Ownership — 4 December 2026

Within staff-web, the shared page-presentation provider places workspace breadcrumbs in the application header independently of whether the page heading belongs in content or the shell. Nested nonrecord pages use central page metadata; record pages use their scoped saved name and section. PageHeader callers can retain their declarative breadcrumb prop without rendering a second content breadcrumb. Ordinary list/form h1 placement and record action portals remain separate contracts. [Witnessed header regression checks](../engineering/evidence/ui-rebuild/README.md#shared-workspace-breadcrumb-placement--expansion-116-4-december-2026).

## Nested Record Views — 16 December 2026

Current staff implementation: record-navigation metadata can declare named groups and associate visible page sections with them. The shared sidebar renders collapsible groups and permission-filtered children; empty groups disappear. Patient Scheduling contains Appointments and Arrivals. Clinical History contains the separately routed clinical views. Independent destinations use routes; local cohort filters and paired task workspaces need not become new sidebar levels. [Implementation and scoped verification](../engineering/evidence/ui-rebuild/nested-record-navigation-223/README.md).

## Shared Table Control Placement — 16 December 2026

The current shared staff table puts expanding search, Filters & Groups and Reset above the rows. Page filters and grouping share one side sheet. Column visibility, row density, page size and pagination live below the rows. Each feature owns its filter defaults and reset callback; staged work queues retain Apply semantics, while existing immediate filters remain immediate. Report generation/date ranges and selected organisation/clinic are separate from table Reset. [Implementation and verification](../engineering/evidence/ui-rebuild/table-controls-224/README.md).

### Compact Options And Filter Sections

The table footer combines column visibility, density and page size under one Table Options popover; count and pagination stay visible. The shared side sheet separates Filters from Grouping with named sections and a divider when both are present. [Current source review](../engineering/evidence/ui-rebuild/table-options-225/README.md).

### Side-Sheet Header Alignment

Visible working sheet headers use a shared bottom divider aligned with the measured application-header height, including responsive header growth. The hidden mobile-navigation header remains hidden. [Geometry proof](../engineering/evidence/ui-rebuild/table-options-225/README.md#shared-side-sheet-header-divider).

### Shared Control Height Contract

Regular form, search, table and action controls consume one36px CSS height token in the UI package. Small button variants reduce spacing, not baseline height; explicit xs/large controls and navigation/menu rows remain intentional exceptions. Table toolbars and footers must not introduce independent normal-control heights. Reset uses the shared soft-destructive variant. Sidebar command trigger reads Search and keeps its shortcut bounded. [Source and computed browser proof](../engineering/evidence/ui-rebuild/control-sizing-227/README.md).

### Summary Cards As Filters

Actionable summary cards and sheet fields use the same applied filter state. Show selection on the card and the active count/tint on Filters & Groups; do not add a duplicate chip row between cards and table controls. Additional field filters must not hide the active status-card selection. [Implementation and observed proof](../engineering/evidence/ui-rebuild/active-card-filters-228/README.md).

### Applied Table Filter Coverage

Every current table-filter composition declares its active count and reset callback, including the report-table forwarding wrapper. The indicator represents changes from that queue's reset defaults plus selected grouping; staged draft values count only after Apply. Remaining standalone list filters now live in the shared sheet. Summary cards are filters only where an actual selection handler exists; descriptive cards are not converted into new behaviour. [Complete35-owner audit and checks](../engineering/evidence/ui-rebuild/all-filter-indicators-229/README.md).

## Server-Side View-State Target — 17 December 2026

[DEC-026 contract](../architecture/execution/server-view-contract.md) governs the future durable query/configuration layer: readable routes with opaque applied-state references; server-filtered/sorted/grouped/paged results; database-managed options/page definitions/cards and separate user defaults/named revisions. This is a selected target, not the browser-local staff UI's current runtime behaviour. The prior35-owner audit remains a rollout inventory, not proof of server integration. [Proposed physical reconciliation](../architecture/database/platform/server-view-gap-review.md).
