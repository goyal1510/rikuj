# Facilities

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="facility-setup-and-organization"></a>

# Facility setup and organization

<a id="first-area-workflow-and-data-review"></a>

## First area workflow and data review

**23 November 2026 — common foundation, ready for review.** The aim is to explain the basic detailed flow, information and relationships shared by clinics and hospitals, with important variations. It is not to establish how every Indian hospital operates. Existing source traces remain evidence underneath this working inventory; missing local execution does not prevent finishing the inventory. No new online research was needed for this consolidation.

Read this flow → [73 field concepts in8 working groups](field-mappings.md#working-field-inventory-for-the-common-foundation) → [logical relationship map](relationships.md#working-relationships-for-the-common-foundation). These are research groups and conceptual fields, not73 database columns or8 tables. Source-observed, source-described and proposed candidate information are explicitly distinguished. Exact source labels stay in their existing entity/trace owners.

<a id="the-common-flow"></a>

### The common flow

The trigger can be opening a practice, adding a branch/service, bringing in people, or changing an existing operation. The functions below may be performed by the same person in a small clinic; they are not a prescribed staff-role hierarchy or permission matrix.

| Step | Who handles the work | Information and resulting record context | Common exception or change |
| --- | --- | --- | --- |
| **1. Define who operates the service** | Owner/management and administration | Party identity, owner/operator responsibilities and any relevant group/brand relationship | Brand, operating party and property owner differ; one person holds several roles |
| **2. Identify the establishment and place** | Administration with the operating party | Named clinic/hospital, site address, contacts and relevant premises-use context | Shared premises, new branch, relocation or separate operator at the same address |
| **3. Describe offered work** | Clinical/service lead with management | Services, care settings, medicine-system context and who undertakes each offering | Some work referred or contracted outside; an advertised service is not automatically available |
| **4. Describe teams and working locations where needed** | Administration and relevant team lead | Department/function, site coverage, meaningful counters/rooms/wards and responsible routing point | Small clinic has no formal departments; a team works across sites; shared location changes |
| **5. Add people and engagements** | Person, engaging party and HR/administrative function | Person information, appointment/engagement context, designation and joining/period | Visiting doctor, agency worker, trainee or person with several engagements |
| **6. Record responsibilities and relevant credentials** | Department/clinical lead and credential-checking function | Site/team/service assignment, qualifications/professional references and separately stated local work scope | Credential discrepancy, temporary cover, supervision, reassignment or ended scope |
| **7. Relate supporting permissions and readiness** | Administration and the relevant issuing/checking functions | Application/receipt/grant/document context; people, premises and resources relevant to the offering | Permission history differs from application status; installed resource or declared bed is not usable capacity |
| **8. Review the setup and maintain changes** | Management/administration with affected leads | Coherent party–facility–site–service–person links and the applicable changes/limitations | Replace an in-charge, move a service, revise a document, end one assignment or close a site without erasing unrelated history |

This is a common operating explanation assembled from saved research, not a current statutory opening checklist or evidence that a particular service is ready to operate. Detailed patient scheduling, attendance, payroll, billing and service restoration are later workflows, not hidden prerequisites to documenting this area.

<a id="what-is-common-and-what-is-conditional"></a>

### What is common and what is conditional

| Common foundation to explain | Add only when the organisation actually needs it |
| --- | --- |
| Named operating party, clinic/hospital and physical care location | Parent/group and several legal operating parties, branches or campuses |
| Offered work and who handles it | Formal departments/subteams, shared services and several medicine systems |
| Relevant person, engagement and assigned responsibility | Visiting/agency/teaching arrangements, supervision and several concurrent assignments |
| Contacts, meaningful places and supporting records | Floor/wing/ward/bed structure, premises tenure and specialised permission documents |
| Applicable period and meaningful changes | Temporary cover, service suspension, branch closure and document revisions |

A small clinic does not need to imitate a large hospital's hierarchy. A large hospital cannot rely on a single generic staff or location label. Either can outsource services; outside business relationships retain their own responsibilities and records.

<a id="material-review-points"></a>

### Material review points

1. **Boundary:** does party → facility → site make sense when a clinic is a single practice and when a group has several operations? Group/brand links remain optional, not fixed corporate rules.
2. **Teams and places:** keep department, service, room, ward and bed distinct; use only the location detail needed to explain actual work. A fixed location/reporting tree is not selected.
3. **People and work:** one person can have several engagements and assignments. Separate employment/designation, professional credential, local responsibility, system account and actual attendance.
4. **Changes:** relevant periods, limitations and supporting records should explain moves/replacements/endings. Detailed status options, approvals and mandatory fields are later review/design decisions.
5. **Scope:** payroll/bank details, patient records, charges, full asset/stock management and detailed access permissions belong to their own areas. They are not missing fields in this first-area directory inventory.

<a id="guided-practical-review-of-the-first-area"></a>

### Guided practical review of the first area

**23 November 2026 — recommendation for discussion, not approval of a schema.** The foundation is usable for a common clinic/hospital explanation. Three clarifications were made: declared/registered/trading-name context, subject-specific contacts/addresses, and assignment changes that do not automatically end employment or other work. No new online sources were needed. Proposed refinements remain candidate information; the73 grouped concepts are not a final atomic field list.

<a id="read-one-fictional-setup"></a>

#### Read one fictional setup

All names below are invented solely to explain the relationships; no company, hospital, licence, staff record or clinical event was verified.

| Thing | Fictional example | Why it stays distinct |
| --- | --- | --- |
| Operating organisation | Savera Care Pvt Ltd | The party running the work; its relevant registered name and public name can differ |
| Care establishment | Savera Hospital | The named hospital; do not assume this brand identifies every group company or branch |
| Sites | Main Campus and Annex OPD | Places used for work; this illustration does not establish their registration/grant scope |
| Department | Orthopaedics | The team/function, which may work at both locations |
| Service | Orthopaedic OPD consultation | Work offered by a team at a site; it is not automatically the department or a billing item |
| Internal locations | Consultation Room1 at each site | The same room label can occur twice; site context distinguishes the locations |
| Person | Dr Rao | One person, regardless of the number of sites or responsibilities |
| Engagement and assignments | One engagement with Savera Care; work assignments at both sites | Who engages the person differs from where and what the person does |
| Outside service | Referral to ClearView Diagnostics for imaging | An independent destination; referral alone does not establish ownership, a service contract or shared record access |

For a one-doctor clinic, these functions can be much simpler: one operator/person, one clinic, one site and relevant responsibilities, with no invented department tree. The example above is a relationship check, not a requirement for that clinic to create hospital-level organisational detail.

<a id="test-changes-before-adding-more-fields"></a>

#### Test changes before adding more fields

| Change | Information that changes | Information that should not be silently reinterpreted |
| --- | --- | --- |
| Dr Rao stops working at Annex OPD | That site assignment and its applicable period | The person, Main Campus assignment and engagement do not automatically end |
| Another person becomes in charge | Responsibility-holder association and relevant period/supporting record | Earlier records still concerned the previous holder at their applicable time |
| A room is renamed or a service moves | Location label or service-location association and change context | The clinical department and service are not automatically new organisational identities |
| A clinic relocates | Site/premises association, address context and applicable periods | Old activity/documents should remain understandable in their original location context |
| An outside service arrangement changes | Destination/responsible party/arrangement context where relevant | The outside business does not become an internal department, or acquire access merely by receiving a referral |

These are logical review expectations, not implemented updates or immutable-history/storage rules. Detailed scheduling, historical-display behaviour and authorisation policies remain later work.

<a id="review-recommendations"></a>

#### Review recommendations

- **Keep** organisation/party, facility, site, department, service and person conceptually distinct. Reuse one person across their responsibilities; do not copy a new doctor for every clinic.
- **Keep conditional** the group hierarchy, formal departments, floors/wards/beds, teaching/agency routes and specialised documents. Represent them when needed rather than burden every clinic.
- **Refine field detail later:** expand grouped contacts/addresses/date contexts where needed, retaining meaning and source labels. A recorded name/number is not automatically a verified identity, credential or permission.
- **Discuss before finalising:** what should appear as a separately named facility versus a site in a particular organisation; which location levels it actually uses; and which engagement/assignment arrangements it needs. The research can support these variations without requiring one answer for all hospitals.

No material omission currently prevents reviewing this first-area foundation. This is a research recommendation, not Jayant’s acceptance of every field, final data model or instruction to start area2.

**Stopping point for this area:** the flow, maintaining functions, working field groups, links and ordinary exceptions are explainable and available for review. Actual clinic-specific ownership evidence, current registrations and witnessed handovers stay local matters; they do not trigger more online source hunting here. Review this first area before expanding the same format to patient registration and appointments. No ERD, schema, field types, implementation or hosting.

How an Indian clinical establishment is organized, where it operates, and how the operator obtains or changes registration. This tranche traces published Rajasthan forms. The evidence of how staff actually handle filings is limited to the public records described below.

- [Accepted planning/readiness extension](planning-and-commissioning-inventory.md) · [DFS project-correspondence trace](dfs-project-correspondence-trace.md) · [Opening-readiness walkthrough](opening-readiness.md) · [Coverage review](../../../research/history/research-log.md#facility-setup-coverage)
- [Registration workflows](workflows.md) · [Diagnostic service addition](workflows.md#adding-diagnostic-testing) · [Ownership and management changes](workflows.md#ownership-or-management-change) · [Doctor engagement](workflows.md#engaging-a-doctor-and-assigning-clinical-responsibility) · [Form 1 field index](field-observations.md#form-1) · [Document handoffs](field-mappings.md) · [Relationships](relationships.md)
- [Rajasthan primary sources](../../../research/sources.md#rajasthan-2013-rules-and-forms) · [Questions for Jaipur staff](../../../research/deferred-field-validation.md)

<a id="start-here-understanding-the-organisation"></a>

## Start here: understanding the organisation

**Research summary, 19 November 2026.** These are candidate concepts to understand, not final database tables. The detailed observations and source limits remain in the [candidate inventory](#candidate-inventory). This explanation uses saved evidence only; it adds no new verification of laws or either facility. Wording/navigation reviewed on 19 November 2026 at those learning limits; actual relationships remain unverified.

| Thing we need to understand | In easy terms | How it connects |
|---|---|---|
| Organisation and operating party | The business, trust or other party described as operating the service; legal ownership and operating responsibility still need separate evidence | Connect it to the establishment it operates; investigate ownership and operating responsibility separately. |
| Clinic or hospital establishment | The named care establishment | Connect its identity, declared services and registration records to the correct site. A brand name alone does not identify every legal party or branch. |
| Site and premises | The physical place where work happens | Connect the establishment to its address and relevant premises evidence. Owning the healthcare business does not necessarily mean owning the building. |
| Branch or group relationship | How multiple establishments or sites are related | Treat common branding, ownership and shared management as separate questions. The saved Jaipur evidence does not establish a group hierarchy. |
| Service, department and room | What is offered, which team does it, and where it happens | A laboratory service is not automatically a separate department, business or room. Seek evidence of who operates it and where work is actually done. |
| Person and responsibility | The doctor, nurse, manager, signer or person in charge | One person may hold several roles, but each responsibility needs its own evidence. A doctor's profile does not prove ownership or signing authority. |
| Engagement and work assignment | Why someone works there and what they are assigned to do | Connect the person to the operating party, site, authorised scope and actual cover. Employment, a roster and attendance mean different things. |
| Registration, application and permission | Requests, acknowledgements, decisions and issued documents | Connect each document to its holder, site, service scope and relevant period. An application or payment receipt is not an issued permission. |
| Resources and usable capacity | Beds, equipment, stock and people needed to deliver a service | A planned bed or installed machine is not proof that the service is ready or staffed. Keep planned, reported and accepted readiness distinct. |
| Outside organisation and arrangement | An external lab, pharmacy, contractor or referral destination | Connect the parties and the agreed work; then look separately for evidence that work was received and completed. Sharing an address proves no contract. |
| Opening or expansion project | The work needed to open or add a service | Relate plans, resources, financing, approvals and commissioning evidence without assuming a universal project structure or that inauguration proves readiness. |

**The basic relationship map:** identify who runs the establishment → which site it uses → which services it offers → who is authorised and available to do the work → which resources and permissions apply. Then ask what evidence would establish the service and receiving responsibility. Each arrow is a research question until supported by linked evidence; it is not a proposed database foreign key.

<a id="small-clinic-compared-with-hospital"></a>

### Small clinic compared with hospital

In the [Urja clinic evidence](#jaipur-comparison), a named OPD doctor and advertised services are visible. Whether the same doctor owns the business, operates it, is in charge and signs its applications remains unverified. Do not create five different people merely because these are five roles, or merge the roles merely because one name is visible.

In the [Monilek hospital evidence](#jaipur-comparison), the hospital describes a trust as owner and operator and lists multiple services. The trust, trustees, hospital, premises, clinical teams and outside organisations still need to be distinguished. The public statements do not establish current staffing, exact bed availability, every permission or an accepted handoff between departments.

<a id="where-the-fields-and-mappings-live"></a>

### Where the fields and mappings live

Start with a concept above, then follow its row in the [candidate inventory](#candidate-inventory). Exact source labels and observations live in the [entity pages](entities/clinical-establishment.md) and [Form 1 field observations](field-observations.md). Connections between documents live in [field mappings](field-mappings.md), their meaning in [relationships](relationships.md), and actions/exceptions in [workflows](workflows.md). Full tables remain in those homes rather than being copied into this summary.

<a id="what-we-need-to-understand-next"></a>

### What we need to understand next

Follow these organisational responsibilities into a [clinic working day](../../../journeys/illustrative-walkthrough-1-small-clinic-style-opd.md#illustrative-walkthrough-1-small-clinic-style-opd) and a [hospital working day](../../../journeys/illustrative-walkthrough-2-planned-hospital-admission-and-return-home.md#illustrative-walkthrough-2-planned-hospital-admission-and-return-home). Check who accepts each handoff, which exact person and record it concerns, and what remains unfinished. Those routes combine published sources; they are not observations of either named Jaipur facility. Current local execution, actual cost and willingness to pay remain open. No customer target, formal ERD, schema or product flow is selected here.

<a id="jaipur-comparison"></a>

## Jaipur comparison

| | Urja Family Clinic, Pratap Nagar | Monilek Hospital & Research Centre, Jawahar Nagar |
|---|---|---|
| Establishment and services | Outpatient example. Its public pages show consultations, vaccination, IV hydration, and diagnostics. The formal category, premises tenure, observation capacity, and where tests are performed are open. | Multispecialty inpatient hospital. Its site describes OPD, emergency, ICU, pathology, radiology, and an in-house blood bank. The current recorded bed count, room layout, and premises tenure are open. |
| Owner, operator, and staff | Its page names Dr. Pankaj Sharma as its OPD doctor and describes his IPD work at Jeevan Rekha Hospital. Ownership, legal operator, person in charge, staffing terms, and assignments are open. | The hospital says the Smt. Mohini Devi Lekhraj Odhrani Charitable Trust owns and operates it. It describes consultants, nurses, and trust officers. Designated person in charge, signatory, engagement terms, and rosters are open. |
| Registration, permissions, and outsourcing | Clinical establishment filings are open. The clinic labels some imaging “OS” without explaining it on the cited page. The commercial arrangement and service location are open. | Clinical establishment filings are open. Rajasthan lists Monilek for kidney transplantation. NABH's 2020–22 entry-level certificate is historical evidence of scope. The hospital's other permissions and outside service arrangements remain open. |

[Facility statements and public evidence](../../../research/sources.md#jaipur-facility-and-portal-evidence)

<a id="jaipur-public-evidence"></a>

## Jaipur public evidence

The [Rajasthan facility list published by MoHFW, PDF p. 53](https://clinicalestablishments.mohfw.gov.in/sites/default/files/2026-10/rajasthan_data_with_date.pdf#page=53) contains two Monilek entries at the same site, list serials **1083 and 1086**. This is a list-quality observation. The serials are row numbers and the source does not establish separate grants or a change in registration history. An exact search for “Urja Family” found no match. That does not establish Urja's status. Neither facility's filed application, acknowledgement, or issued clinical establishment certificate was verified.

The [central portal manual, §§5–6](https://clinicalestablishments.mohfw.gov.in/portal/uploads/user-manual-new-rege.pdf) and [FAQ](https://clinicalestablishments.mohfw.gov.in/en/faq?page=6) describe status and certificate access after approval. The published facility data, portal guidance, and Jaipur/Rajasthan sources reviewed did not resolve either [staff question](../../../research/deferred-field-validation.md).

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-research synthesis,18November2026; accepted as learning inventory/navigation only.** Acceptance does not establish fifteen final entities, normalized fields, current legal verification or a complete opening/working case. This inventory is a learning route through existing owners, not a final field list, corporate hierarchy or universal opening checklist. It separates what a form asks, what an institution states, what an authority issued and what a source reports about operation. “Open” means the joined case evidence is missing. No source was searched, downloaded or revalidated for this refresh.

<a id="reading-a-small-clinic-and-a-hospital-or-group"></a>

### Reading a small clinic and a hospital or group

In a small clinic, the same doctor may own the business, operate it, be named in charge, sign an application and see patients. The saved evidence does not establish those overlaps for Urja. A single-practitioner naming option on a form is not proof of all five roles. An advertised session is not an engagement, approved scope or attendance record.

For Monilek, its public statement identifies one trust as owner and operator; the trust, trustees, hospital and property still have different referents. Larger size or a group brand does not establish subsidiaries, common ownership of every site, shared patient identifiers, a standard department structure or interchangeable permissions. The Jupiter disclosures explicitly associate an issuer and a named project, but their separate Indore operator cannot be assigned to Dombivli. These examples support questions about which roles coincide; they do not supply a universal organisational chart.

<a id="retained-concepts-and-exact-evidence-homes"></a>

### Retained concepts and exact evidence homes

Rows group related concepts for navigation. Each distinction remains owned by the linked observation/trace; grouped concepts are not proposed entities or normalized fields.

| Candidate distinction and plain meaning | Exact existing observation or trace | Supported relationship and missing join |
|---|---|---|
| Establishment versus named service site: the clinic/hospital offering care, at a location | [Name](entities/clinical-establishment.md#establishment-name), [site address](entities/premises.md#establishment-address), [name/address handoff](field-mappings.md#establishment-name-and-address-to-certificate) | Rajasthan Form1 items1–2 declare them together. Single-practitioner doctor-name alternative remains conditional. No filed Jaipur record proves the advertised identity/site is the registered one. |
| Establishment owner and legal operating party: who owns the organisation versus who runs it | [Owner/classification and operator](entities/establishment-parties.md), [party relationships](relationships.md#establishment-premises-and-roles) | Form1 owner declaration differs from legal constitution/title evidence; no separate operator field. Monilek's trust is a facility assertion. Urja ownership/operator and actual operating authority remain open. |
| Applicant/holder, authorised signer and person in charge: filing capacity, signing authority and designated responsibility | [Applicant/holder](entities/establishment-registration.md#applicant-and-holder), [signer](entities/establishment-parties.md#authorized-signatory), [in-charge designation](entities/establishment-parties.md#person-in-charge-and-qualifications) | Owner, in-charge name and signature occupy different form contexts. No standalone applicant/holder field or delegation proof; a doctor's name/qualification does not establish appointment or signing power. |
| Premises and tenure: physical space versus the right to occupy/use it | [Premises observations](entities/premises.md), [planning physical-site candidate](planning-and-commissioning-inventory.md) | Form1 establishment address differs from owner address. Title/lease/allotment, exact floor/building and permission scope are unjoined for Jaipur; establishment ownership is not property ownership. |
| Service, specialty and medicine system versus department/team or room | [Declared scope](entities/clinical-establishment.md#services-and-specialty-category), [medicine systems](entities/clinical-establishment.md#systems-of-medicine-offered), [diagnostic detail](entities/clinical-establishment.md#laboratory-and-diagnostic-detail), [service boundary](relationships.md#service-and-registration-scope) | Form1 items5–7 describe declarations; hospital pages name services. An advertised ICU/pathology service does not prove a particular team, room, care organisation delivering it or registered/accepted scope. Ward/team layout remains a local evidence question, not a mandatory structure. |
| Beds/capacity versus resources ready for use | [Bed-total observation](entities/clinical-establishment.md#number-of-beds), [planning resources](planning-and-commissioning-inventory.md), [Jupiter phase evidence](../../finance/accounting/commercial-project-funding-and-commissioning-candidates.md) | Form1 total has no staffed/available definition. Issuer-reported planned, fitted-out and operational capacities retain their own meanings. No matched staffing, permission, resource acceptance or live availability chain. |
| Application, acknowledgement, grant/certificate and register: different registration records | [Registration owner](entities/establishment-registration.md), [receipt/grant mapping](field-mappings.md#receipt-number-to-provisional-registration-number), [permanent mapping](field-mappings.md#permanent-application-to-notice-and-certificate) | Amended Form5 records receipt/completeness; Forms2/6 record grant particulars. Missing mutual references and actual authority register/filing linkage prevent a complete Jaipur case history. Receipt is not grant. |
| Public notice, objection, response and decision: review of a permanent application | [Review-record observations](entities/establishment-registration.md#public-notice-objection-and-response), [decision](entities/establishment-registration.md#authority-decision) | Forms3/4 and Rule6 support these separate records; Rule9 decision differs from Form6. Actual notice/objection/response/decision-to-certificate joins remain open. |
| Change notice versus revised particulars: updating a recorded arrangement | [Revision mapping](field-mappings.md#change-intimation-to-revised-certificate), [role replacement test](workflows.md#two-changes-at-the-same-clinic) | Rule12 revision and central FAQ person-in-charge guidance retain different scopes. Jaipur intake, effective role change, identifier/validity continuity and updated register remain unverified. |
| Doctor identity, qualification and council registration: the individual and recorded credentials | [Credential observations](entities/doctor-credentials.md), [verification mapping](field-mappings.md#qualification-to-professional-registration-and-verification) | Saved NMC2023 particulars concern doctors practising modern medicine; RMC is the Rajasthan Medical Council route for those doctors. Other medicine-system council routes are not traced here. These regulatory/official-service descriptions support separate award and registration evidence. Neither a profile nor Form1 in-charge qualification proves current verification or facility authority. |
| Engagement, site assignment, privilege, roster and actual availability: different relationships to work | [Engagement/site](field-mappings.md#engagement-to-site-assignment), [privilege](field-mappings.md#verified-credentials-to-clinical-privilege), [roster](field-mappings.md#approved-scope-to-roster), [institutional policy limits](../../../platform/access/evidence/README.md) | Public posting amendment supports a site-record distinction; NABH is a hospital benchmark, MMC a scoped policy study. Actual private agreements/grants/rosters/cover/attendance and reception acceptance are missing. A software login proves none of them. |
| External organisation versus accepted contracted service | [Same-address arrangements](workflows.md#same-premises-two-operating-arrangements), [separate-operator comparison](workflows.md#same-premises-two-operating-arrangements) | Referral destination, independent tenant, contractor and supplier can differ. Urja's unexplained “OS” label proves no contract, location or fulfilled service. Technical lab head/report signer differs from establishment in-charge and application signer. |
| Registration versus other permission, recognition or payer arrangement | [Registration/service boundary](relationships.md#service-and-registration-scope), [existing Jaipur evidence](#jaipur-comparison), [planning permissions](planning-and-commissioning-inventory.md) | Premises/fire, service/equipment permission, biomedical-waste occupier/authorisation, accreditation and empanelment retain their source scopes. Monilek's historical recognition/listing is not a current whole-facility permission or paid claim; holder/site/scope/period and local adoption remain open. |
| Authority, inspection and corrective work: who records a public decision and what follows | [Authority](relationships.md#authority-and-records), [DFS correspondence trace](dfs-project-correspondence-trace.md) | Rajasthan authority/register and Delhi fire correspondence have different issuers/purposes. An inspection request/letter is not inspection, approval, corrected deficiency or readiness acceptance. No actual Jaipur inspection report obtained. |
| Opening/expansion project, financing instruments and commissioning reports: related evidence, not a new entity hierarchy | [Planning/readiness owner](planning-and-commissioning-inventory.md), [finance-owned Jupiter evidence](../../finance/accounting/commercial-project-funding-and-commissioning-candidates.md), [management documentary case](management-decision-action-review-candidates.md) | Plans, issuer borrowing/security, aggregate financial reporting, item-linked progress and reported commissioning are different evidence. Project-specific receipt/use/payment/resource acceptance and an attributable opening/service-release decision remain missing. No universal project/SPV or funding-to-readiness relationship invented. |

<a id="what-later-families-add-without-changing-these-concepts"></a>

### What later families add without changing these concepts

The [Sattva2022 owner](../../../research/software/small-facility-digital-readiness-report.md) adds historical respondent reports/consultancy interpretation about small-facility software, not observed buying/adoption, a facility census or tested readiness. It does not turn a software product/account into proof of organisational or clinical authority.

[MMM](../../../platform/records/clinical-care-consent-candidates.md) remains finite access/publication evidence only: undated webpage assertions/procedural mentions, no usable blank or controlled current clinical policy. Kin/payer, interpreter/witness, care decision and sharing authority remain distinct. [UP108](../../../journeys/referrals-and-transfer/up-108-transport-handover-candidates.md) adds provenance/selected historical contract-reporting meanings, not current SOP, usable PCR/dispatch blank, observed performance or actual receiving care. Neither family fills opening readiness or accepted ongoing clinical work. Exact observations stay in those owners; no clinical/legal/security/retention claims expanded here.

<a id="most-material-missing-relationships-and-one-proposed-next-question"></a>

### Most material missing relationships and one proposed next question

1. **Operator/site → actual application and current granted scope.** Online institutional constitution/permission records and matched public filing/register artifacts could narrow holder/site/period questions. Their availability is unproved. Later authorised local evidence must establish the operative delegation, accepted filing/corrections and actual grant/site association; a matching name/address is insufficient.
2. **Planned service/project and resources → accepted usable service.** Public phase-specific acceptance/commissioning records could add authority/scope/version and unresolved conditions. Generic standards, borrowing, fit-out, inauguration and financial audit cannot establish qualified cover, readiness checks or accepted work in daily operation. Later authorised local joined evidence must establish those facts; no further Jupiter/UP/MMM hunt proposed.
3. **Doctor's recorded scope/assignment → actual cover, reception's information and patient receipt.** Online policies may clarify the intended communication roles; actual change/acknowledgement, attendance and receiving responsibility require later specifically authorised local evidence. A roster, consent signature or login cannot supply these joins.

**Earlier proposed question — now parked:** when a small clinic's planned doctor session changes, how does the operator confirm who can see patients and get the change accepted by reception? The subsequent [V1 hospital publication check](../../patient-access/registration/session-change-notice-candidate.md) did not close actual cover/communication receipt; the specific session-change question is parked, with no further hunt/trace/scenario. No customer/product, ideal clinic workflow or AI solution selected. All37 hypotheses remain untested. No new search/download, source freshness claim, private record, outreach/live action, clinical/financial/legal decision, ERD/schema/data dictionary, implementation or Git operation.

<a id="management-decision-and-action-review-candidates"></a>

## Management decision and action review candidates

[One AIIMS New Delhi candidate family](management-decision-action-review-candidates.md) connects a commissioning decision, explicitly item-linked progress report and later minutes noting the report. M1/M2/M3 selection approved; the same owner contains the completed concise documentary source-field/reference trace and actual-record chronology, accepted at its stated limits. Accepted owner, verified result and item-level closure remain distinct; all37 U unchanged.

<a id="state-framework-comparison-before-generalising-rajasthan"></a>

## State framework comparison before generalising Rajasthan

**19November2026 — framework discovery partial, not a legal applicability opinion or target selection.** Existing Rajasthan field traces remain source-specific. We cannot treat one state's application, establishment category, authority, period or document requirements as a nationwide facility model.

| Evidence inspected | What it adds, and what it does not establish |
|---|---|
| [Central CEA About page](https://clinicalestablishments.mohfw.gov.in/en/node/1), displayed update3December2025 | The page describes19adopting States/UTs, different recognised medicine systems and public/private establishments. This is a ministry summary, not a complete independently verified present adoption/commencement table. |
| [Central state rules index](https://clinicalestablishments.mohfw.gov.in/en/state-and-uts-rules-and-notification), displayed update17November2026 | Links state/UT documents under an adoption-date heading, including a Rajasthan entry dated5June2018. The label does not resolve whether that date concerns adoption, rules or a later notification; our already inspected2013Rajasthan rules are not overwritten. Linked documents were not opened in this pass. |
| [Central facility-data page](https://clinicalestablishments.mohfw.gov.in/en/node/1390), submitted30September2026/displayed update22October2026 | Separately lists non-adopting states, including Karnataka, Kerala and Delhi, and adopting-state data links. Its tables have different coverage from the About/rules pages; count differences do not prove repeal, missing facilities or present legal status. Karnataka's link points to the KPME host. Individual facility lists were not opened or copied. |

**Karnataka comparator:** a primary-domain search identified the Karnataka Private Medical Establishments Act2007 on IndiaCode, including an indexed consolidated-version assertion mentioning2026 amendments. Direct original retrieval and a separately indexed bitstream timed out. The PDF text/current consolidation and operative notifications were therefore not inspected or adopted. An official state-hosted draft-rules result also surfaced; neither its fee/category excerpts nor its filename is evidence of operative rules. No draft fee, category, registration period or deadline is imported into this comparison.

<a id="kerala-issued-source-and-blank-comparison"></a>

### Kerala issued-source and blank comparison

**19November2026 — bounded positive, broader02PARTIAL.** The official Kerala State Council's [Act & Rules index](https://clinicalestablishments.kerala.gov.in/act-rules/) links a distinct state framework, not a retry or substitute host for inaccessible Karnataka. Central non-adoption of the central Act must not be read as absence of a state's own framework.

**Source editions inspected:** the [Act PDF](https://clinicalestablishments.kerala.gov.in/wp-content/uploads/2025/03/KCE-ACT-NOTIFICATION.pdf#page=34), PDF/printed34–36, identifies Act2of2018 and Law Department English-publication notification11935/Leg.H1/2017/Law dated22February2018. The [English rules PDF](https://clinicalestablishments.kerala.gov.in/wp-content/uploads/2025/03/kcearulesenglishtranslation.pdf#page=1), PDF1/Gazette197, is translation-publication G.O.(P)13/2021/H&FWD dated10February2021, Gazette1334 dated20March2021. PDF4/internal4/Gazette200 reproduces issued Rules2018, G.O.(P)159/2018/H&FWD dated26December2018, S.R.O.929/2018. Neither2021 translation nor2025 upload path is the original rules date. Act§1(2) and rules1(2) leave commencement to notifications, potentially by medicine system; those commencement instruments were not inspected. The index also lists a2021 amendment and2025 judgment, not opened or incorporated: no latest consolidation/current full-regime claim.

**Selected source-supported distinctions, not legal applicability advice:**

| Inspected source/locator | Finding and comparison boundary |
|---|---|
| Act§2, PDF35–36 | District Registering Authority differs from establishment/operating parties. Definition spans recognised medicine systems, government/department, public/private trust, proprietor/partnership, corporation and local-government contexts; diagnostic places may be independent or part of an establishment. The inspected2018 text excludes consultation-only and Armed Forces establishments. No present exemption decision, universal category, or automatic separate licence for every department/operator follows. |
| Rules Form2 opening page, PDF21/internal21/Gazette217; Form2A opening, PDF24/internal24/Gazette220 | Hospital versus other-establishment application variants. Form2 separately asks establishment/site, owner/contact, person in charge/designation/qualification, ownership sector, medicine system, type and offered services; software-selected options are not fully enumerated in this blank. Form2A's different heading is not an all-clinic template. Only selected opening pages inspected, not complete applications or staffing/technical schedules. |
| Rules provisional acknowledgment continuation and Form4 certificate, PDF27/internal27/Gazette223 | Receipt/application date and computer-generated receipt reference differ from provisional registration number, issue/valid-up-to dates, issuer and certificate's establishment/site/owner/person-in-charge/system/category. Receipt expressly does not confer registration. The blank proves neither receipt nor grant for an actual establishment. |
| Rules annexure index PDF4; permanent acknowledgment continuation/Form7, PDF34/internal34/Gazette230 | Permanent application, acknowledgment and certificate are separately named. PDF34 has clipped left-edge text/partially rendered labels; no complete permanent-certificate layout reconstructed from extracted text. No working portal output verified. |
| Act§24, PDF/printed48 | Inspected text distinguishes non-transferable certificate, changes in establishment/ownership/management/category/location/cessation, fresh application and added-service communication. No present deadline, fee, automatic transfer or accepted change inferred. |

Compare [saved Rajasthan application/receipt/certificate mappings](field-mappings.md#saved-evidence-navigation-check-18-november-2026): its Form1 application/Form2 provisional grant/substituted2015Form5 acknowledgment do **not** share Kerala's Form2/2A application, Form3 acknowledgment and Form4 grant numbering. Kerala Form4 visibly retains owner and person-in-charge separately. Similar labels are no proof of common scope, requiredness, actor authority or a joined actual site/grant history; Rajasthan2013/2015 versus central-index2018 date discrepancy stays unresolved. No filed record, granted licence, registry/list or private person data inspected.

**Exact approved/executed ledger:** two objects once together, prescribed domains only; no site tokens, extra query, retry or alternate family:

```json
[
  {"q":"Kerala clinical establishments Act 2018 rules registration forms government","domains":["clinicalestablishments.kerala.gov.in","health.kerala.gov.in"]},
  {"q":"Kerala clinical establishments registration renewal permanent provisional form hospital clinic","domains":["clinicalestablishments.kerala.gov.in"]}
]
```

Three primary document opens: index plus its linked issued Act and English rules; **one Kerala framework family**. Normal same-source downloads once each succeeded. Act61pages/2,392,554bytes/SHA256 `676b9394e1183dcafcf30b442449da02d0d85e4a63bb74b86cd750e4266121ab`; rules39pages/281,526bytes/SHA256 `46cb9f39005b66da5e180701c5482dd11fa69e86bc680dff53b556e9ef744235`. **Complete ActPDF34,35,36,48 and rulesPDF1,4,21,24,27,34 rendered and visually inspected**; other text used only for locator discovery, no whole-Act/rules/form/clinical-standards audit. PDF metadata is not issue/current-effect evidence. No clinical minimum standards, technical staffing/safety protocol, fees/deadlines/bed thresholds adopted. No registry/populated list/licence lookup/login, filing/contact, legal-compliance opinion, new file/entity/schema, implementation or Git action. Temporary PDF/text/render/edit/check artifacts removed after navigation validation. All37hypotheses remainU; stop after the finite pass, return for review without further framework/source hunt.

<a id="what-remains-to-complete-online"></a>

### What remains to complete online

1. Establish the correct jurisdiction and source hierarchy for each comparison: enacted law, amendments, commencement, rules, operative notices and actually published blank/checklist. A current website footer is not the effective date of each document.
2. Inspect a genuinely obtainable operative state source before comparing categories, exclusions, applicant/holder, authority and change/renewal records. Keep public/private and medicine-system applicability separate.
3. Reconcile version/date differences with underlying documents rather than choosing the newest-looking webpage. Mark unavailable originals explicitly; do not retry indefinitely or substitute an aggregator/draft.

The [original field observations](field-observations.md), [document mappings](field-mappings.md) and [planning/readiness owner](planning-and-commissioning-inventory.md) remain primary homes. No additional tables, required-field model or current legal duties are finalised here.

**Later local validation:** which site/service/operating party is actually covered, which controlled form and delegate the facility uses, and how its current application/change/issued document relates to its operating services. No staff contact, filing, inspection, licence lookup for an individual or legal determination is performed.

<a id="facility-variants-still-needing-research"></a>

## Facility variants still needing research

**19November2026 — source category check, not new target selection.** The central [CEA operational guide, PDF/printed page65](https://clinicalestablishments.mohfw.gov.in/themes/clinical/images/user-guide.pdf#page=65), complete page visually inspected, lists general facility categories. These include different clinic service combinations (consultation, dispensing, diagnostic support and observation/short stay), mobile services, hospital levels, dental laboratory, health-check, dietary, physiotherapy and counselling services. Its filename/internal context points to2017-era guidance; it is not a verified present nationwide operative classification or a capacity/bed threshold. The [current minimum-standards publication page](https://clinicalestablishments.mohfw.gov.in/en/node/1299) lists particular laboratory notifications; that page alone does not establish the notification status of every category in the older guide.

This reveals a limit of our ordinary-clinic/planned-hospital compositions: they do not deeply explain observation/short-stay and day-care arrangements, standalone physiotherapy/rehabilitation, dental work, counselling or mobile clinic operations. Existing AYUSH references also do not establish those medicine systems' complete pathways. Category, specialty, medicine system, ownership, setting and offered services need separate research axes; do not make the source's list into product modules or final entities.

**Online checklist:** compare one concrete documented variant at a time for its actual named records, repeated care/material needs, staff responsibility and outside handoffs; keep new source version and legal applicability separate. First reuse existing daytime/recurring-care and rural/distributed evidence, then seek a new original only for a precise missing relationship. No clinical procedure/standard, category definition or new service workflow is inferred from the category list.

**Later staff evidence:** which services the facility actually delivers itself, where observation ends and an admission begins in its records, which outside organisations fulfil work, and who receives unresolved results/tasks. No actual facility was newly classified in this check.

<a id="niepmd-multidisciplinary-registration-and-repeated-attendance-boundary"></a>

### NIEPMD multidisciplinary registration and repeated-attendance boundary

**19November2026 — item01 bounded first rehabilitation-family pass, PARTIAL.** New family: **NIEPMD, Muttukadu/Chennai**, a public institute for persons with multiple disabilities. Its [institution-owned Services page](https://niepmd.nic.in/services-2-2/) describes reception/support staff registration, social-work case-history intake, referral to departments and reception guidance for follow-up sessions. Physical/occupational therapy are among its named services. This is a published procedural description, not observed departmental attendance or a universal standalone rehabilitation workflow.

The page links an actual unpopulated [Client Record](https://cdnbbsr.s3waas.gov.in/s33837a451cd0abc5ce4069304c5442c87/uploads/2024/09/202409191511462252.pdf#page=1). Selected administrative observations: PDF1 separates client/date/local registration reference, referring source and informant; PDF2 includes communication-language/contact context; PDF10 has referral narrative space and signature areas for social-work/services, special education, medical and clinical-psychology roles. Named service departments and these signature areas are not an observed therapy-session record or proof of a department's receipt. No whole-field table or clinical assessment content is reproduced.

**What this adds:** a source-described route involving reception, case-history intake and several departments can extend beyond one ordinary consultant contact. A client record, department referral, repeat attendance/session, professional entry and received work therefore need separate evidence. The observed local registration/date/referrer/informant prompts establish no identifier persistence, same-person crosswalk, current appointment/session reference or correction authority. Follow-up guidance is not an obtained attendance register, appointment history or accepted pending-task record. Reuse [person/activity/reference distinctions](../../patient-access/registration/README.md#person-care-activity-and-issued-number-in-plain-language), [OPD note](../../clinical-care/consultation/entities/opd-consultation-and-note.md) and [admission/stay](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md); no shared Jaipur/NIEPMD case is asserted.

**Scope/remaining joins:** this multiple-disability institute is not every physiotherapy/rehabilitation practice. Family/developmental content does not establish an age-eligibility rule or guardian/consent authority. Current source adoption, exact client-to-department/session association, authorised file movement/return, correction/version history, receiving professional and unfinished-work acceptance remain unverified. No diagnosis, score, therapy/exercise, handling or clinical criterion/advice supplied; all37 hypotheses remain U, no product target or new case.

**Exact approved/executed queries:** once together in one batch,2attempts consumed; no domains restriction claimed or query changes:

```json
[
  {
    "q": "India rehabilitation institute patient registration multidisciplinary assessment physiotherapy occupational therapy OPD records"
  },
  {
    "q": "India rehabilitation hospital \"registration\" \"case record\" \"follow up\""
  }
]
```

**Inspection ledger:** search→official Services page→its linked government-CDN PDF only: **2primary candidate opens,1institutional family**. Other search institutions, annual-report/inspection figures and clinical-content leads were not opened or adopted. Services page substantive text read; footer update8April2026 is not a controlled procedure/form issue date; linked flow image was not inspected. PDF normal download succeeded once:10pages/319,641bytes, SHA256 `24759cfcbe8e77c6c3ce4dc0221d9faae7e1f3c6afecd733e61bad3b9d5b8fd3`. Complete **PDF1,2,10** rendered/visually inspected for administrative context; not a full clinical-form review. No substantive issue/revision established on those pages. PDF production metadata2November2017 and2024/09upload path do not establish current accepted edition. No populated values entered/copied; no child/family capacity judgement.

**Stop:** this is a substantive institutional-description/blank increment, not a complete therapy/record/receipt pathway. No extra query, second family, source retry, department-record hunt, clinical trace or fictional follow-up. Any new search requires separately reviewed exact payload. Public PDF/renders/scripts removed after checks; no private lookup, outreach, live action, schema/design/implementation or Git operation. [Checklist01](../../../research/coverage-review.md#online-01) remains PARTIAL.

<a id="dental-opd-blank-discovery-outcome-20-november-2026"></a>

## Dental OPD blank discovery outcome 20 November 2026

Saved categories identify dental scope but supplied no inspected dental case-sheet/odontogram field owner. The research chat executed one root-preflighted query once: `dental OPD patient case sheet blank proforma`, domains `esic.gov.in`,`aiims.edu`,`mohfw.gov.in`,`clinicalestablishments.mohfw.gov.in`. No fitting publicly unpopulated dental clinical/registration blank or dental-specific form index met the screening threshold; zero originals opened, zero new primary families/PDF pages inspected. Generic previously used hospital forms, registration directions, reporting/administrative documents, programme descriptions and populated/example-looking results were not substituted. No sourcepatientvalues or clinical instructions copied.

This is a finite negative discovery result, not evidence that dental records lack tooth/chart, repeated-treatment, author or referral information. Those fields remain Unknown; no universal dental object, coding, odontogram interpretation, fee, currentlaw or workflow inferred. Exact pass is parked; no alternate-query/family expansion. Published operating procedures may separately clarify people, actions and work handoffs without establishing form columns; any new inspection needs a named source/selected purpose and its own bounded scope. Product/customer target remains open, staff feedback after build, all37AI U, research only.


Positive procedure evidence is separately available in the [dental-college OPD administrative comparator](../../clinical-care/consultation/README.md#dental-college-opd-administrative-procedure-comparator): newly inspected clinical/records pages of a known institutional manual describe roles, allocation, review and referral. They do not reverse the blank-search outcome or supply tooth/chart/form columns, current adoption or a generic clinic model.

<a id="actrec-day-care-service-scope-and-unresolved-operating-records"></a>

## ACTREC day-care service scope and unresolved operating records

**20November2026 — limited positive scope observation.** The known [ACTREC Out Patient Procedure page](https://actrec.gov.in/out-patient-procedure) has an explicit Day Care Centre heading, describing a daytime service for General and Private patients. It separately describes registration, case-file/card and general OPD arrangements. This supports a named service setting, not a day-care-specific attendance/admission/department-receipt/exit or next-occasion sequence. The general OPD steps must not be silently composed into that missing route.

No day-care form, episode/registration relationship, bed/slot, signature/receipt layout, clinical acceptance or performed service is established. General/Private labels are the source's categories, not a universal ownership or insurance classification. No treatment criteria, clinical examples/hours, admission-duration threshold, payment rule, tariff or payer/legal day-care definition is adopted. The generic Patient Handbook link was not opened as a day-care artifact.

**Inspection:** research chat and root each read the public140-line HTML page for this new purpose; no query, extra original, account, form action or patient example. Body is undated. Peer saw footer18November; root later saw20November2026: neither footer establishes substantive revision or current operational adoption. This reuses an already-read source, not a new source family or reopened self-pay/refund hunt. Detailed day-care records/workflow remain Open; all37AI U, staff feedback after build, research only.


For the consolidated conceptual comparison, read [organisation/facility/department/service-setting/payment dimensions](relationships.md#organisation-facility-department-service-setting-and-payment-dimensions). It links the existing field owners without choosing a fixed taxonomy, app structure or customer target.

<a id="ayush-therapy-day-care-record-content-comparator"></a>

## AYUSH therapy day care record content comparator

**21 November 2026 — published standards-content example, not an adopted hospital procedure.** [Central Clinical Establishments AYUSH therapy/day-care publication](https://clinicalestablishments.mohfw.gov.in/sites/default/files/2025-12/8.%20AYUSH%20minimum%20standards%20Therapy%20Centre%20or%20Day%20care%20centre%20%281%29.pdf), title “Minimum Standards for Therapy Centre/Day care Centre of Ayush”, selected PDF3/17. No issue/revision/effective date or current legal applicability established;2025-12 is an upload path. Definitions, duration thresholds, therapy eligibility and clinical content are not adopted.

| Inspected administrative content | Relationship supported | Boundary |
| --- | --- | --- |
| Registration/help-desk/billing function and registration/basic processes,3 §§7/10 | Registration, patient guidance, cost/third-party information and billing have different purposes | No actual counter form, record number, attended service, tested validation or universal ABHA requirement established |
| Physical/digital records and a separate IPD-record mention,3 §9 | Record format and care context are separate from person registration | Does not classify every day-care occasion as an IPD admission or establish a continuing-person/occasion key |
| Discharge-summary content list,17 Appendix9: treating doctor's name/professional reference; patient particulars/contact context; admission/discharge dates | An exit-document content specification appears in the named setting; doctor registration is not patient registration | This is a table of expected contents, not a blank entry form, completed summary or actual arrival/departure evidence |
| Service-unavailability branch in registration prose,3 §10(a) | The publication describes guidance towards another facility where the required service is unavailable | Not an accepted referral, verified destination availability, care-denial policy or current local instruction; notifier/receipt/clinical handover uninspected |

**What remains unresolved:** no local occasion identifier, arrival/exit times, attendance register, signed closing decision, receiving acknowledgement, course/session reference or conversion to a separate IPD stay was inspected. A summary's proposed dates do not resolve the original day-care-versus-OPD/IPD question. Source professional roles/content cannot be turned into a staffing hierarchy, mandatory fields or a universal setting taxonomy. This adds a modest administrative comparison to the [existing ACTREC scope-only finding](#actrec-day-care-service-scope-and-unresolved-operating-records); the sources are not one organisation or pathway.

**Inspection ledger:** saved literal/source dedupe first. One query `Indian hospital "day care" admission discharge record proforma`, domains `gov.in`,`ac.in`,`edu.in`; one selected new original,17pages/631261bytes/SHA256 `320e0c57ceef3f2304abd88942c8a6d9722667e04f59e54ad3709d2ecb8316dd`. Peer inspected complete title/provenance1 and substantive3/17; root independently reviewed all three complete renders. Other page snippets were navigation only. No further appendices or linked sources, legal verification, clinical methods, private patient records, new research files, schema/AI hypothesis/implementation or Git. All37AI U, staff feedback after build. Independent saved-section review passed at the content-list and source-scope limits.

<a id="consolidated-concept-navigation"></a>

## Consolidated concept navigation

**25 November 2026 — research consolidation.** Use the [shared candidate concept catalogue](../../concepts.md#consolidated-candidate-concept-catalogue) for working meanings and [overlapping-term decisions](../../concepts.md#overlapping-terms-and-consolidation-decisions). This area remains the owner of its detailed fields, source observations and logical mappings; the catalogue links rather than replaces them. Its recommended vocabulary does not rename historical source labels or approve tables, mandatory fields, permissions or implementation.
