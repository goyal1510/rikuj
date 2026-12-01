# Business comparison

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="small-clinic-hospital-lab-pharmacy-and-home-care-comparison"></a>

## Small clinic hospital lab pharmacy and home care comparison

**19 November2026 — initial five-business comparison, research only.** Staff feedback remains deferred until after something is built; unknowns stay open without a fieldwork prerequisite. This compares purposes, records, management and access channels. It does not choose five products, a fixed number of apps, a launch target, technology, permissions or implementation architecture. Public product descriptions are capability claims; existing institutional forms/procedures retain their separate source limits.

<a id="core-software-purposes-by-business"></a>

### Core software purposes by business

| Business | Operational software family to investigate | Distinctive records and responsibilities | Boundary that changes the software need |
|---|---|---|---|
| Small clinic | Practice operations and clinical-record workspaces: reception, scheduling/arrival, consultation, instructions, billing and follow-up | Person versus appointment/OPD attendance; issued prescription/request; returned report/current version; bill/receipt and unfinished follow-up | The same person may be doctor, owner or operator without identical authority for every action. An outside lab/pharmacy is a receiving business, not automatically a clinic department. |
| Hospital | Integrated hospital operations: admission/stay, ward care, nursing, departments, discharge, finances and support work | Stay versus bed/location; clinical/nursing assignment and shift handover; department request/report; performed work; summary/departure/readiness; parallel money/resource obligations | Hospital-owned departments, outsourced services and another hospital in a group can have different parties, staff and records. A larger service mix creates more workspaces, not automatically an app for each department. |
| Independent laboratory/collection network | Laboratory information and business operations: request/order, collection, accession, work allocation, authorised reporting, billing and partner settlement | Patient/request versus sample/container/accession; collecting site versus testing/signing organisation; report version/release; rejection/recollection; centre-to-lab obligations | A collection-only/franchise/managed centre is different from a testing lab. Patient, referring doctor, collector/courier and testing team require different information and actions. |
| Retail pharmacy | Pharmacy point-of-sale, dispensing/supply, purchasing, inventory and accounts | Prescription/request versus item/quantity supplied; product/batch/expiry; purchase and supplier payable; sale/receipt; returns/replacement/credit | A standalone shop, chain outlet and hospital pharmacy can have different business ownership, customer billing and supplier relationships. A sale record is not a complete longitudinal clinical record. |
| Home-care business | Distributed service coordination, care records and financial operations: intake, service agreement, staff matching/allocation, repeated service, handover, billing and equipment where offered | Patient versus requester/payer/authorised helper; requested service versus accepted assignment/actual attendance; instruction/current care record; completed service/next work; package/deposit/refund and equipment custody | A nurse, attendant, therapist, collector and equipment supplier are different service roles. Direct employment and professional-facilitation arrangements differ. Hospital discharge does not establish home-care acceptance. |

Detailed definitions/fields remain in the existing [clinic/hospital compositions](../journeys/clinic-and-hospital.md), [lab-network owner](../domains/diagnostics/laboratory/independent-collection-centre-candidates.md#candidate-handoffs-and-exact-receiving-gaps), [retail-pharmacy owner](../domains/pharmacy/dispensing/community-pharmacy-business-candidates.md#candidate-relationships-and-receiving-evidence-gaps) and [paid-home-care owner](../domains/clinical-care/home-care/paid-independent-home-care-candidates.md#candidate-relationships-and-receiving-gaps). This table synthesises their distinctions; it creates no new entities or cross-system identity rule.

<a id="management-and-mobile-access-need-different-comparisons"></a>

### Management and mobile access need different comparisons

The table lists **candidate jobs to support**, not observed requirements for every business or a final report/permission list. Candidate mobile access can be a phone browser or a native app; those options have not been chosen.

| Business | Management workspace: questions the information should help answer | Staff mobile/tablet work to investigate | Patient/customer mobile access to investigate |
|---|---|---|---|
| Small clinic | Available sessions/cover, waiting and unfinished follow-up, collections/outstanding/refunds, expenses and repeated attendance | Schedule/current records, attributable documentation, document capture or management summary where useful; do not assume every counter task belongs on a phone | Request/change appointment, receive released papers/instructions, bill/receipt and permitted follow-up communication; assisted booking remains a valid channel |
| Hospital | Ward/department workload, occupied versus genuinely available capacity, pending handovers, discharge work, payer queries, resource and financial exceptions across appropriate sites | Ward/bedside work and received tasks, clinical documentation and departmental handoff; device/shift/shared-terminal/offline requirements remain open | OPD booking and queue information, admission-related updates/documents, released reports/summary, bills/receipts and permitted communication; companions' access needs its own authority |
| Lab | Pending samples/tests/reports, rejected/repeated collection, defined turnaround clocks, branch/referral workload, patient versus partner receivables | Home collection assignment and sample handover, authorised report review, location/branch work and management summaries where explicitly supported | Book/request collection, see order/payment progress and obtain released reports; report-sent status and actual correct receipt remain distinct |
| Pharmacy | Stock by batch/expiry/location, shortages, purchases/dues, sales versus collections, supplier/patient returns and reconciliation | Counter/tablet billing, stock work, delivery where offered and owner reporting; employee POS and owner-report access are different purposes | Prescription/order request, stock/fulfilment response, receipt and permitted refill/delivery communication; a request does not itself approve dispensing/substitution |
| Home care | Which services have accepted staff, actual attendance and cover, unfinished handovers, service utilisation/billing, equipment and payment exceptions | Assigned service/shift, relevant current instructions, attributable attendance/service record, handover/escalation and permitted material capture; no automatic GPS/continuous tracking requirement | Booking/service changes, agreed schedule and communication, relevant released records, bills and equipment requests; purchaser/family/patient views may differ |

**Working inference:** field mobility deserves particularly close study for home-care workers and home-collection staff because their work occurs away from a fixed counter. This is a task-based hypothesis, not a measured productivity benefit or a decision to build two native apps. A mobile dashboard and a mobile data-entry workflow also have different needs.

Management reporting, hospital/business administration and our company's support/subscription work retain separate purposes from the [initial user map](audiences-and-boundaries.md#candidate-user-and-purpose-map). A doctor-owner or pharmacist-owner can hold several purposes; the source of authority for each action is still separate. No management role is given unrestricted clinical, employee or payment access by this comparison.

<a id="shared-capabilities-specialist-functions-and-existing-systems"></a>

### Shared capabilities specialist functions and existing systems

| Potentially shared purpose | Business-specific work that should remain explicit |
|---|---|
| Organisation/site, staff/access administration and scheduling | Clinic appointment, ward assignment, lab collection, retail transaction and home-service shift are different activities. |
| Person/contact/authorised-helper information and communication | Local references, clinical author, report recipient, purchaser and payer are not automatically the same person or account. |
| Documents, requests and unresolved work | Consultation instruction, laboratory specimen/report, pharmacy prescription/supply and home-care handover have different content and completion evidence. |
| Charges, receipts, supplier obligations and reports | Patient/insurer claim, collection-centre settlement, retail supplier credit and home-care package/equipment charge need distinct authority and allocation evidence. |
| Reporting and management summaries | Each metric needs its purpose, date basis, organisational scope and source freshness; a single dashboard total cannot erase those meanings. |

Possible coexistence includes an existing accounting/payroll system, diagnostic instruments and specialist lab software, image storage/viewing software, payment services, payer channels and permitted national record/claims exchanges. These are research options to build, reuse or connect later—not a commitment to replace every system or an integration plan. A hospital may operate a lab/pharmacy internally, procure its services, or coexist with a separately owned business on the same premises.

<a id="what-this-suggests-about-the-number-of-apps"></a>

### What this suggests about the number of apps

A useful **research hypothesis** is:

1. Organise internal work around the business's operational core, with the relevant role/department workspaces.
2. Study management as scoped views within that operational environment first; compare a separate management/mobile product only where its job and scope justify it.
3. Study a patient/customer-facing experience separately from staff work, comparing phone-friendly web, native mobile and existing PHR channels.
4. Investigate field-staff mobile separately from patient mobile; mobile collection/shift work is not the same job as booking or reading a report.
5. Treat partner access, public enquiry pages and our company's own administration as additional purposes to justify—not automatic new applications.

This does not establish one universal app or five independent business products. Neither five business types nor thirteen user categories gives us an app count. Packaging, branding, account boundaries, web/native choices and delivery order remain open research decisions. Staff validation is deferred, while later build decisions can explicitly carry unverified assumptions.

<a id="new-online-evidence-and-its-limits"></a>

### New online evidence and its limits

Existing [NIC/Bahmni/Practo/ABHA observations](audiences-and-boundaries.md#what-the-inspected-online-examples-actually-show) support the clinic/hospital and internal-versus-patient distinction. New sources below add lab, pharmacy and home-care contrasts; they are not endorsements, installed software tests or evidence of measured benefit.

| Source inspected19November2026 | What it actually adds |
|---|---|
| [CrelioHealth diagnostic-lab product description](https://creliohealth.com/lims/diagnostic-lab/diagnostic-lab-management), operational, patient/doctor portal, business-reporting and mobile headings | Describes lab order/sample/report/finance functions, partner/patient portals and separate lab-professional, collection-staff and patient mobile audiences. It is global vendor marketing, not verified India-specific availability, a validated report-release/access policy, local adoption or proof every lab needs all those products. No sample data, screenshots, trials, AI interpretations, automatic approval or accuracy claims were adopted. |
| [Gofrugal pharmacy-chain description](https://cdn.gofrugal.com/retail/chain-management/pharmacy/), reporting/administration/mobile sections | Describes outlet/warehouse stock, central reports/admin and WhatsNow owner-mobile reporting. A chain product is not a required topology for one shop; stock/reporting capability is not reconciled actual inventory, legal compliance or realised profit. Substantive release date/version unverified. |
| [Gofrugal medical-store description](https://www.gofrugal.com/retail/pharmacy-software/medical-store-billing.html) and [GoBill Mobile vendor community description](https://community.gofrugal.com/portal/en/community/topic/sellquick-the-only-tablet-your-pharmacy-needs) | Describes pharmacy stock/billing/reporting and a staff mobile/tablet sales channel. That channel is not a patient app. No pricing, clinical substitution, prescribing/referral incentive, tax/legal field requirement, offline correctness or deployment claim is adopted. No substantive product edition verified. |
| [Portea Chennai elder-care booking description](https://www.portea.com/elder-care/chennai/), booking/FAQ sections | Describes website/app/telephone entry, staff matching and ongoing coordination. These are local operator claims, not verified nationwide service availability, actual assignment/attendance, app-store availability or a complete patient-access guide. No testimonials, private values or care instructions copied. |
| [Portea staff-referral programme page](https://www.portea.com/app/referral/) | Advertises a clinician app for recommending potential employees and tracking those recruitment referrals. This is staff recruitment, not a clinical patient referral. It supports a staff-facing mobile audience only within that described function; it does not show clinical charts, shift attendance or a complete caregiver app. Reward rates/eligibility were not researched or adopted. |

The Portea consumer portal redirected to a JavaScript-only page, and Care24's online service page also supplied only a JavaScript shell. Their post-login features/native apps were not inspected or inferred from search excerpts. An initially guessed legacy Gofrugal URL returned404; indexed first-party product pages were subsequently inspected instead. No login, OTP, booking, enquiry/contact, software installation, pricing request or real business/person record was used. No downloads, code, database, UI or integration were created.

<a id="public-research-still-open"></a>

### Public research still open

- Current edition and India-specific scope of the described mobile products, including precisely which staff/patient tasks are supported and which depend on connected services.
- Patient-channel handling of shared phones, languages, accessibility, authorised helpers, released versus amended documents and communication choices. These remain open requirements, not a new staff-interview task.
- Field-staff task completion, changed assignment, received handover and connectivity behaviour; public app existence alone does not answer those questions.
- Workspaces versus separately operated products for multi-site businesses, outsourced departments and independently contracted partners; access/financial/reporting boundaries require explicit investigation.
- Costs/plan scope, export/exit, support and ownership of work when several products coexist. Previously parked source-access gaps remain parked.

All37 local AI hypotheses remain untested. Research continues online; feedback from staff and others comes after something is built. No target, app count or implementation is finalised.
