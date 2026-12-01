# Pre development decisions

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="pre-development-applications-navigation-and-database-decisions"></a>

## Pre-development applications navigation and database decisions

**30 November 2026 — research and proposed design only.** Jayant intends to use a Supabase Free project, Drizzle and multiple application-owned PostgreSQL schemas rather than placing application tables in `public`. Record that direction without creating a project, selecting final namespaces, applying migrations or implementing applications. The earlier application comparisons above remain evidence owners; this section turns them into a bounded decision checklist. It does not restart the retired prior product design or choose a customer target.

<a id="what-the-technology-choice-means"></a>

### What the technology choice means

Supabase hosts PostgreSQL and related services. PostgreSQL schemas are namespaces for organising database objects. Drizzle supplies typed table definitions, queries and migration tooling; it is not an alternative to a PostgreSQL schema. Its [`pgSchema` documentation](https://orm.drizzle.team/docs/sql-schema-declaration) supports custom namespaces. Multiple namespaces in one project share that project's resources; they do not create additional free capacity or independently isolate customers.

The [Free pricing page](https://supabase.com/pricing), checked 30 November 2026, lists a 500 MB database, 1 GB file storage, shared CPU/500 MB RAM, 5 GB egress and 5 GB cached egress, 50,000 monthly active users and two active projects. It states projects pause after one week of inactivity. These are planning constraints, not a workload capacity estimate or a production-readiness assurance. Budget separately for relational records/indexes/history, attachments/images, downloads and backups. An upgrade/recovery plan must precede dependence on continuous availability; hosting execution remains the end phase.

[Custom schemas](https://supabase.com/docs/guides/api/using-custom-schemas) require intentional API exposure and permissions. [Grants and RLS](https://supabase.com/docs/guides/api/securing-your-api) answer different questions: object reachability versus permitted rows/actions. Domain namespaces alone do not enforce business, facility or patient access. Supabase's [table-exposure change](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically) also means schema exposure is not a promise that every newly created table is automatically reachable. Choose grants explicitly rather than copying a broad example grant.

| Decision | Proposed direction | Still to resolve before physical setup |
| --- | --- | --- |
| Domain placement | Application-owned namespaces, grouped by coherent record ownership | Map each dictionary record and association to one owner; resolve cross-domain references, shared concepts and names. People, facility, clinical, diagnostics, pharmacy, finance and evidence are candidate concerns, not an approved schema list |
| Customer separation | Represent operating business, facility/site and permitted work explicitly | Shared database isolation model, cross-site work, independent operators, patient-held copies and support access; no automatic schema per customer/app/specialty |
| API path | Compare server-side Drizzle and deliberately exposed Data API operations | Authentication context, object/row/action checks, transaction boundaries and how direct backend connections enforce scope; no assumed automatic forwarding of a user's RLS identity |
| Managed objects | Leave Supabase-managed schemas and objects under platform ownership | Application allowlist; no blanket deletion of `public`, `auth`, `storage`, `realtime` or managed extensions |
| Migration ownership | One reviewed source of truth and ordered migration history | Pin versions, choose generation/apply process, journal placement, drift checks and local reset/restore tests; do not mix independently generated histories |
| Drizzle scope | Export only owned models and inspect generated SQL | Current [Kit configuration](https://orm.drizzle.team/docs/drizzle-config-file) documents `schemaFilter` for push/pull and currently describes all-schema defaults. An explicit allowlist for those commands is not proof that every migration operation is restricted by that setting |
| Shared columns | Retain the six-column logical decision | UUID version/generation, actual audit actor/bootstrap, timestamps, public-ID scope/format and immutable history versus ordinary update rules |
| Files | Store file metadata and controlled access separately from relational clinical facts | Private object access, versions, allowed size/type, download budgets, retention/deletion and backups; an object URL is not sharing authority |

The [Supabase changelog](https://supabase.com/changelog.md) was checked for relevant current behaviour. CLI/configuration and privilege defaults can change; recheck pinned tool versions at implementation. No CLI command, SQL or connection was executed for this research.

<a id="application-and-channel-decision-matrix"></a>

### Application and channel decision matrix

A function, role workspace, separately deployed app, mobile channel and independent business are different decisions. Management does not automatically need a separate application; neither does each profession. The existing [five-business comparison](../applications/business-comparison.md#small-clinic-hospital-lab-pharmacy-and-home-care-comparison) remains the functional evidence base. The [Bahmni feature list](https://www.bahmni.org/feature-list) describes combined clinical, laboratory, inpatient, stock, billing and reporting capabilities; a publisher's capability list does not establish ideal app count, usability or adoption.

| Candidate surface | Work to examine | Boundary and research still needed |
| --- | --- | --- |
| Staff web application | Reception, appointments, consultations, ward work, diagnostic requests, pharmacy and finance | Shared records with task-specific views; compare clinic and hospital paths without forcing unused departments |
| Management and administration | Operational indicators, approvals, staffing, configuration and exports | Decide which are views in staff web; seeing a management report does not confer clinical editing or system-administrator power |
| Patient-facing access | Appointments, released reports, prescriptions, bills, payments and communication | Compare responsive portal, optional native app and existing PHR connections. Account holder, patient and helper can differ; shared phone is not authority |
| Bedside and field access | Nursing, rounds, specimen collection, home care and intermittent connectivity | Tablet/phone task needs, camera/barcode/device access, read-only offline versus captured changes, reconciliation and lost-device handling; no assumed offline clinical/financial writes |
| Independent lab pharmacy or home-care business | Own intake, work, supply, billing and records plus accepted outside requests | Same configurable product, limited partner access or external-system integration remain alternatives; business ownership is not decided by branding or referral |
| Company operations/support | Customer setup, support cases, service health and controlled assistance | Separate from a hospital's administration; explicit purpose, scope, duration and audit of access |
| Public website | Facility information, services, contact and enquiry/booking entry | Optional public content surface; no authenticated clinical record disclosure; enquire/request is not confirmed booking |

For each surface, compare user/task, device/location, frequency, data maintained, data received, authority, notifications, connectivity, language/accessibility, integration dependence and cost/support burden. A separate deployment needs a reason such as independently operated workflow, trust boundary or device capability—not just a different menu. No fixed app count, mobile platform, monorepo implementation or launch order is selected here.

<a id="candidate-navigation-map"></a>

### Candidate navigation map

This is a proposed information architecture, not observed institutional practice or a final sidebar. Start from tasks and record ownership, not database namespaces. Organisation/facility/site selection supplies working scope; page filters narrow records within that scope. A different business or site must not retain stale patient details or results from the previous scope.

| Functional group | Candidate destinations to evaluate | Contextual detail, not another global menu |
| --- | --- | --- |
| Start | My day; assigned/open work; operational overview | Relevant task and responsible person/team |
| Patients | Search; register; patient list | Patient summary, particulars/related people, appointments, clinical history, documents, funding and financial views with separate authority |
| Scheduling | Appointment requests; appointments; arrival/waiting work | Requested versus arranged service/time/site; changes and today's attendance |
| Clinical care | Consultation work; clinical records; plans; pending result review | Actual contributor, plan/item/version, performed work, prescriptions and dated corrections |
| Hospital care | Admission work; ward/bed view; movement; discharge/onward work | Stay, allocated versus occupied bed, responsible team, pending care and bed readiness |
| Diagnostics | Requests; collection; laboratory work; imaging; report authorisation/release | Item/specimen/version, actual receipt and clinical review remain separate |
| Pharmacy | Prescriptions; dispensing; returns | Ordered versus actually supplied product/quantity and relevant evidence |
| Stock and purchasing | Requests; procurement; receipts; stock; issues/returns | Batch/expiry/unit and source document; stock receipt is not supplier payment |
| Billing and funding | Estimates/charges; bills; funding/authorisation work; claims; collections; refunds; reconciliation | Separate payer decision, patient responsibility, allocation and actual money movement |
| Records and coordination | Document work; referrals/transfers; pending requests; record-sharing requests | Request, authority, released version, recipient and actual receipt |
| People and support | Staff/assignments; equipment; facilities/support work; incidents/grievances | Optional service-specific destinations; not every clinic needs every operational function |
| Reports and management | Operational reports; financial reports; quality/exception summaries | Scoped definitions, freshness and authorised record drill-down |
| Configuration and administration | Facility/services; directories; users/access; schedules/rates; integrations | Separate powers for configuration, approval, clinical authority and support |

Role-specific entry points may share the same destination. A doctor's patient page and reception's patient page must not become competing copies of patient facts. Specialty context such as teeth, eye or rehabilitation belongs within appropriate clinical records, not automatically another global app/sidebar. Independent businesses may use different subsets of the map.

Desktop can use grouped navigation with contextual subnavigation; phone navigation must be tested against actual tasks. [Android's responsive navigation guidance](https://developer.android.com/develop/ui/views/layout/build-responsive-navigation) illustrates changing navigation presentation with display size while retaining destinations. It is a useful design comparator, not an Android/native-stack decision or validation of this proposed sidebar. Do not copy the entire desktop hierarchy onto a small screen.

<a id="page-inventory-and-walkthrough-contract"></a>

### Page inventory and walkthrough contract

Before implementing routes, record each proposed page in this existing owner using: **page key; purpose/user task; candidate path; parent/breadcrumb/title; applicable business/service; working scope; records read/changed; actions and authority; incoming/outgoing handoffs; web/mobile suitability; loading/empty/unavailable/error/uncertain-data states; evidence or assumption; acceptance example; decision status**. Candidate paths must support stable record detail and edits without exposing internal identifiers; final URL and public-ID conventions remain open.

Plan a shared route/navigation metadata registry for implementation so title, sidebar, breadcrumbs and action requirements agree. It must not replace backend authorisation. Direct links, downloads, search, exports and mutations require the same scope checks even when a menu is hidden. Table sort/filter/grouping/pagination preferences are usability requirements to examine; their persistence and configuration model are not selected tables yet.

Trace five linked tasks before calling navigation ready: reception finds/registers a patient and records arrival; doctor opens the same patient's actual consultation; laboratory receives a specific request and releases the appropriate report version; patient/helper sees only authorised released information; manager follows a scoped indicator to permitted underlying work. Repeat a hospital admission/discharge branch and an independent-business handoff. Test wrong site, changed booking, duplicate uncertainty, amended report, failed upload, partial payment and denied action. A visible page title alone is not proof of a working workflow.

<a id="pre-development-checklist-and-order"></a>

### Pre-development checklist and order

Existing common-flow research, conceptual ERDs and the [logical dictionary](../domains/clinical-care/dictionary/README.md#clinical-erd-data-dictionary) are prepared proposals. They are not a complete application specification, an approved physical schema or proof of every specialty's workflow. The following is the remaining decision sequence; work is documentary until separately authorised.

| Order | Deliverable | Acceptance check | Current state |
| --- | --- | --- | --- |
| 1 | Application/channel and ownership matrix | Explain shared versus separate surfaces for clinic, hospital and independent businesses; name records each maintains and receives | [Detailed application comparison](../applications/navigation-and-page-catalogue.md#compare-applications-without-multiplying-products) prepared; boundary choices remain proposed |
| 2 | Navigation and page/action inventory | Complete the linked task walks, context changes and inaccessible/empty/error states; distinguish optional functions | [Page catalogue](../applications/navigation-and-page-catalogue.md#detailed-application-comparison-and-page-catalogue), configured sidebar compositions and paper walkthroughs prepared; policy/interaction validation remains |
| 3 | Access and action contracts | Resolve business/site/person/record scope, clinical authority, helper access, external recipients, approvals and support access | [All-page authority mapping](../applications/page-action-contracts.md#page-actions-records-and-proposed-authority) and paper allow/deny checks prepared; selected delegates/policy/field projection and executable tests remain |
| 4 | Dictionary-to-page/API mapping | Each form/action links to facts, evidence, revisions and transaction boundaries; no invented mandatory unknown values | Logical dictionary exists; application mapping remains |
| 5 | Database physical-design brief | Domain placement, keys/constraints, common fields, history, access enforcement, indexes and migration ownership reviewed together | Free/Drizzle/custom-schema direction recorded; physical decisions remain |
| 6 | Documents and integration contracts | File lifecycle, devices/barcodes, laboratory interfaces, payments and notifications retain source, versions, delivery/receipt and duplicate handling | Existing research; bounded implementation contracts remain. External intake/import stays later |
| 7 | Interaction and component plan | Accessible keyboard/mobile flows, language/date/unit formats, reusable existing libraries, structured tables/forms and error recovery | Not implemented; choose after task/page map, before screen coding |
| 8 | Reliability and data stewardship | Recovery/export tests, downtime capture/re-entry, retention/deletion authority, monitoring and resource budget with upgrade triggers | Candidate concerns documented; measurable requirements and procedures remain |
| 9 | Local implementation acceptance plan | Synthetic end-to-end cases, authorisation failures, revisions, duplicate retries, reconciliation and performance checks | Research examples reusable; build-specific fixtures and thresholds remain |
| 10 | Hosting and pilot rollout | Environment/security/vendor decisions, training, support and operational readiness | End phase only; no deployment or staff-feedback prerequisite now |

Also carry commercial/service boundaries, onboarding configuration and support responsibility into the relevant contracts; do not treat them as new clinical tables. AI remains a task-by-task optional hypothesis with baseline, permitted inputs, human review, error/correction effort and fallback. All37existing AI hypotheses remain U/untested; AI is not a prerequisite for registration, clinical records or billing foundations.

**Next documentary work:** the later catalogue and [authority/reporting mapping](../applications/page-action-contracts.md#page-actions-records-and-proposed-authority) supply proposed navigation and action contracts. Resolve their named policy, field and ownership gaps before physical design. Do not jump from the existing dictionary straight to table creation or a sidebar skeleton. Stop expanding online research when a decision can be explained with available evidence and explicit assumptions; investigate only a material remaining question, not every Indian facility or every conceivable app.
