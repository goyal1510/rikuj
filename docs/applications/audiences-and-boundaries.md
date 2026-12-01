# Audiences and boundaries

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="software-users-functions-and-application-boundaries"></a>

## Software users functions and application boundaries

**19 November 2026 — online research expansion requested by Jayant.** Staff and other stakeholder discussions are deferred until after there is something built to show them. Unverified requirements remain open; they are not prerequisites to a later build decision. This section researches the software landscape now. It does not authorise implementation, finalise an app count or select a customer/product target.

The earlier work covered buying, migration, adoption and particular workflows. It had not completed a cross-user application map. Start with the work, people and records, then compare software boundaries. A department, role, module, workspace, device channel and separately operated product are different things.

<a id="terms-that-prevent-an-arbitrary-app-count"></a>

### Terms that prevent an arbitrary app count

| Term | Plain meaning in this research |
|---|---|
| Function/module | A job such as registration, dispensing, accounts or reporting. It need not be a separate installed application. |
| Workspace | The view and actions relevant to particular work. Reception and management can need different workspaces inside the same product. |
| Channel | Desktop browser, phone browser, tablet, installed mobile application, assisted counter or permitted messages. Another channel does not necessarily mean another business system. |
| Separate application/product | A distinct user experience or independently operated product. Whether it needs separate deployment, identity or commercial packaging is undecided. |
| External system/service | Software run by a lab, imaging service, insurer, accountant or national programme. Exchanging information is a different choice from building its replacement. |

<a id="candidate-user-and-purpose-map"></a>

### Candidate user and purpose map

**These are research categories, not thirteen committed applications or a finished role/permission matrix.** Proposed channels are hypotheses to compare, not inspected deployments. Names of people/functions can overlap in a small clinic; a hospital may divide the work across departments and sites.

| People or business function | Work and records to understand | Candidate experience/channel; open boundary |
|---|---|---|
| Reception and admission | Find/register the person, appointments, arrival, queues, admission destination and administrative requests | Staff web workspace; assisted access remains relevant for people without their own app. Distinguish person, appointment, attendance and stay. |
| Doctors | OPD/IPD notes, instructions, requests, prescriptions, referrals and summary authorship | Clinical workspace, possibly desktop/tablet/mobile access. A doctor's clinical work and management responsibilities are separate purposes. |
| Nurses and ward teams | Received patient/papers, assessments/entries, instructions, shift assignment and unfinished work | Ward workspace; bedside device needs are unresolved. Presence on a ward is not accepted responsibility or unrestricted record access. |
| Laboratory and imaging teams | Requests, samples/studies, report versions, review/release and delivery | Department workspaces or existing specialist systems. Image storage/viewing, laboratory instruments and report authoring are not automatically one application. |
| Pharmacy, stores and procurement | Prescription/supply, stock custody, indents, orders, returns and supplier obligations | Operational workspaces or a separately operated pharmacy/store product, depending on who runs the business. A supplier portal is not automatically required. |
| Billing, claims and accounts | Bills, deposits, receipts, concessions/refunds, payer packets/queries, funds received and allocation | Financial workspace, with possible existing accounting/claims channels. Patient billing, supplier accounting and insurance exchange have different purposes. |
| HR, engineering and other support | Engagement/assignment, cover, attendance/pay, equipment, utilities, diet, laundry and other contracted work | Organisational/support workspaces or external software. Research what must connect; do not assume we replace every specialist system. |
| Owner, hospital management and group leadership | Patient flow, capacity, workload, collections/outstanding amounts, stock/resource exceptions and reports across appropriate sites | A management workspace/dashboard, potentially in the same web product. A distinct job does not establish the need for a distinct management app. Metric definitions, freshness and permitted drill-down remain open. |
| Hospital/clinic administration | Organisation/site/service configuration, staff accounts, authorised access, document/configuration changes | Administrative workspace. Administrative configuration, business approval and clinical authority are separate responsibilities; no final permission grants are inferred. |
| Patients and appropriately authorised helpers | Appointments, relevant instructions, released documents, bills/receipts, follow-up and permitted communication | Patient-facing web/mobile experience. A local hospital portal and a cross-facility personal-health-record app have different purposes. Family relationship/shared phone does not establish representative access. |
| Outside care organisations, suppliers and payer teams | Referral/request, accepted work, supplied reports/items, queries and financial communication | Existing channels, exchanged records or a limited partner experience are alternatives to study. Their own business software may remain independent. |
| Our future company's service operations | Customer onboarding, subscriptions/service scope, support, configuration requests and service incidents | A possible internal company workspace, separate in purpose from a hospital's administrator. No need for direct medical-record access, separate deployment or a particular company console is established here. |
| Public information and enquiries | Published services, locations, doctor availability information and enquiries | Website or public pages. Public promotion and authenticated clinical/financial records are different information purposes. Existing website-research scope remains optional. |

The organisation, person, appointment/attendance/stay, request, report/document version, bill/receipt, stock/material and work assignment retain their existing [concept/field owners](../domains/catalogue.md). Different screens can concern the same records without making a new patient, financial event or source of authority. No data-sharing model or database is specified here.

<a id="management-different-work-not-automatically-different-software"></a>

### Management: different work, not automatically different software

**Working interpretation:** investigate management as a different workspace first, while keeping a separate reporting product as an option. An owner may need consolidated operational/financial views; a department lead needs its own workload; an authorised administrator changes configuration. These are not interchangeable admin powers. For a clinic where the doctor is also the owner, switching purpose may be more relevant than switching applications. For a group, site/organisation scope and report definitions matter before app packaging.

The evidence supports the existence of combined operational/reporting products, not this proposed split as a validated requirement. Native management-mobile access, a distinct executive app and a separate company-operations console remain open choices. Staff interviews are deferred and are not a gate to researching or later choosing a bounded prototype.

<a id="patients-portal-mobile-access-and-personal-records-are-different-questions"></a>

### Patients: portal mobile access and personal records are different questions

A patient-facing experience should be studied separately from staff work, but a native mobile installation is not yet a requirement. Compare a phone-friendly portal, native app and existing personal-health-record channels against concrete tasks: booking/cancellation, receiving released reports/instructions, seeing bills/receipts, follow-up and supported communication. Camera capture, notifications, connectivity and device/platform limitations need task-specific evidence rather than a generic mobile-first claim.

Research shared phones, languages, accessibility, assisted access, document provenance and authorised helpers. Do not assume an app download, ABHA or unrestricted family access is a condition for care. Mobile viewing, an offline queue, an offline financial write and a reconciled record change are different capabilities. A personal-health-record app does not replace hospital billing, staff work or all local identifiers.

<a id="what-the-inspected-online-examples-actually-show"></a>

### What the inspected online examples actually show

| Primary source, read19 November2026 | Supported observation and evidence limit |
|---|---|
| [NIC e-Hospital about](https://ehospital.gov.in/ehospitalsso/aboutus.jsp) | Describes internal hospital software and a distinct ORS citizen portal, alongside a blood-bank application. This is a publisher's product description; its older deployment totals were not adopted as current counts or our app-count template. |
| [NIC module description](https://ehospital.gov.in/ehospitalsso/ehosModuleList.jsp) | Groups registration, ward care, billing, clinical documentation, diagnostic services, stock/pharmacy and support functions. Its queue-mobile description includes operator-assisted registration with a no-ABHA option. These are described functions, not proof of all hospitals' actual availability or a universal permission model. |
| [Bahmni feature list](https://www.bahmni.org/feature-list) | Describes registration, clinical, diagnostic, inpatient, stock, financial and reporting functions in one product ecosystem. No local adoption or safe/complete integration was tested. |
| [Bahmni reporting description](https://www.bahmni.org/reporting/) and [archived administrator-report page](https://bahmni.atlassian.net/wiki/spaces/BAH/pages/32604225/Report+Management) | Reporting can serve hospital administrators without establishing a separate management product. The wiki is explicitly archived, updated27April2021; its release/preview/deprecation details differ from the marketing page. Neither establishes latest implementation topology or automatically deidentified data. |
| [Practo reports help](https://help.practo.com/practo-ray/reports/reports-overview/) | Undated Rayv6 help describes practice reports inside the practice account, including financial and operational views. This is a vendor help claim, not a verified current contract, role scope or proof of actual buyer use. |
| [Practo mobile/offline help](https://help.practo.com/practo-ray/app/how-to-access-ray-offline/) | Undated v6 help describes mobile practice access and a performance dashboard, with platform and server-dependent limits. The page's broad offline billing language conflicts with its billing FAQ; do not promise offline financial writes, current app availability or synchronisation correctness. No account/device/app was used. |
| [MoHFW/PIB ABHA explainer,4April2024](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2017129&lang=2&reg=48) | Describes patient access/sharing through ABHA/PHR apps and distinguishes identity from scheme entitlement. It does not establish that our future users must install a particular app or that it supplies all local appointment/billing functions. No account, record linking or consent action performed. |

The ORS homepage timed out, NextGen eHospital returned no readable lines, and the discovered NHA pocket brochure returned403. No unsupported capabilities were adopted from those inaccessible originals or from search snippets. No retry, app-store installation, demo, sign-in, booking, integration or private-record access was performed.

<a id="next-research-questions-and-stopping-point"></a>

### Next research questions and stopping point

- Compare the user/purpose map for a small clinic, hospital and independent lab/pharmacy/home-care business; preserve differences instead of adding an app for each department.
- For each proposed function, record who uses it, the relevant records and receiving responsibility, a plausible channel, existing software it may coexist with, and which boundary remains uncertain. Do not assign final permissions or database ownership.
- Compare management reporting, hospital administration and our company's operations separately. Establish report meaning/freshness and cross-site scope before selecting separate products or screens.
- Compare patient portal versus native mobile versus existing PHR channels using specific jobs, including people who use assisted services or shared devices. A fixed first-party app count, mobile platforms, offline scope and launch order remain undecided.
- Record potential build/reuse/connect options for specialist tools at a research level. Do not implement, integrate, buy software or require interviews to proceed with a later build decision.

All37 existing local AI hypotheses remain untested. This is an online role/function/channel landscape, not a final product portfolio or implementation architecture.
