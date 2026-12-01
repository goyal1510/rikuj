# Relationships

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="relationships"></a>

# Relationships

<a id="first-conceptual-erd-organisation-facilities-and-people"></a>

## First conceptual ERD organisation facilities and people

**25 November 2026 — proposed conceptual design, expressly authorised by Jayant after the research/concept consolidation.** This is the first slice: organisations/parties, establishments/places, people and their work context, connected to [patient registration](../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration). It is not the whole hospital system. Earlier logical research and original source labels remain below; this new section is a design proposal informed by that research, not source-observed operating policy.

**Reading the diagrams:** boxes are concepts or meaningful associations, not decided tables. Arrows say “is related in this way”, not workflow order. Dotted arrows indicate a contextual/conditional link, not permission. To avoid inventing universal minimums or a rigid corporate tree, these conceptual ERD views use labelled relationship notation rather than fixed crow's-foot cardinalities. The relationship table states proposed meaning/multiplicity in words; exact scope and constraints remain reviewable. No columns, keys, types, SQL, RLS, database schema or migrations are defined.

<a id="view-one-operating-structure"></a>

### View one operating structure

```mermaid
flowchart TD
    PERSON["Person acting in an individual-party capacity"]
    PARTY["Party: organisation or individual"]
    RESPONSIBILITY["Operating responsibility: role, scope and period"]
    FACILITY["Clinical establishment: clinic or hospital"]
    SITE_USE["Facility use of a site"]
    SITE["Site or premises"]
    LOCATION["Meaningful room, ward or other location"]
    TEAM["Department or team"]
    SERVICE["Offered service and delivery context"]
    SESSION["Dated service session or availability context"]
    SUPPORT["Relevant establishment document and scope"]
    PERSON -.->|"can act as an individual party in context"| PARTY
    PARTY -->|"acts in a stated capacity through"| RESPONSIBILITY
    RESPONSIBILITY -->|"concerns"| FACILITY
    FACILITY -->|"uses a place through"| SITE_USE
    SITE_USE -->|"identifies the physical place"| SITE
    SITE -->|"can contain relevant locations"| LOCATION
    FACILITY -->|"has or is served by"| TEAM
    TEAM -.->|"covers relevant places"| SITE
    FACILITY -->|"offers or arranges"| SERVICE
    PARTY -.->|"undertakes delivery as stated"| SERVICE
    TEAM -.->|"delivers or coordinates"| SERVICE
    SERVICE -.->|"is delivered at relevant places"| LOCATION
    SERVICE -->|"has dated planning context where used"| SESSION
    FACILITY -.->|"is named in"| SUPPORT
    SUPPORT -.->|"may specify site or service scope"| SITE_USE
```

**Easy reading:** an organisation or individual runs a named clinic/hospital in a stated capacity. That establishment uses places. Teams deliver services at relevant places/times. The individual-party link reuses the human meaning in that capacity; it is not a global record join. A room, team, operating party and offered service remain different concepts. A document supports only its recorded subject, scope, issuer and dates; it does not automatically certify current service availability.

<a id="view-two-people-work-and-authority"></a>

### View two people work and authority

```mermaid
flowchart TD
    PERSON["Person"]
    PARTY["Engaging or participating party"]
    ENGAGEMENT["Work engagement and participating-party context"]
    ASSIGNMENT["Assignment: scope, place and period"]
    CONTEXT["Relevant establishment, team, site or service"]
    CREDENTIAL["Qualification or professional-register evidence"]
    CHECK["Credential check and dated result"]
    AUTHORITY["Local work authority and limits"]
    ACCOUNT["System-account association"]
    PERSON -->|"participates in"| ENGAGEMENT
    PARTY -->|"has a stated role in"| ENGAGEMENT
    PERSON -->|"holds particular responsibilities through"| ASSIGNMENT
    ENGAGEMENT -.->|"supports assignment where applicable"| ASSIGNMENT
    ASSIGNMENT -->|"applies within"| CONTEXT
    PERSON -->|"is the subject of"| CREDENTIAL
    CREDENTIAL -->|"can be reviewed through"| CHECK
    PERSON -->|"may have a documented scope under"| AUTHORITY
    AUTHORITY -.->|"is limited to relevant work context"| CONTEXT
    ASSIGNMENT -.->|"may rely on separately recorded"| AUTHORITY
    PERSON -.->|"may be associated with"| ACCOUNT
```

**Easy reading:** one doctor remains one human while working at two places. The engagement explains the work arrangement; assignments explain the particular deployment. Credentials, their verification, local authority and a login answer different questions. A login is not a grant to treat patients or see every record. Agency/direct/visiting arrangements retain the actual parties and roles rather than forcing “one employer = one hospital”.

<a id="proposed-relationship-meanings-and-multiplicity"></a>

### Proposed relationship meanings and multiplicity

These are conceptual recommendations, not adopted database constraints. A place/party/person can exist as research/planning information before every association is known. Do not derive required-entry or care-access gates from the diagram.

| Relationship | Proposed meaning and repeatability | Unresolved policy or boundary |
| --- | --- | --- |
| Party ↔ operating responsibility ↔ establishment | A responsibility names the particular party, establishment, capacity and relevant period. Retain repeated roles/changes separately; one party may concern several establishments | Whether current ownership/operation has a single controlling party or several depends on the actual arrangement, not a global uniqueness rule |
| Establishment ↔ site-use context ↔ site | Each described association concerns an establishment's use of a place; several associations can explain multiple sites or shared premises | A branch name or second building does not decide legal establishment/registration scope; pre-opening/incomplete information may remain provisional |
| Site ↔ internal location | A place may have meaningful rooms/wards/beds, but a small clinic need not describe a full floor hierarchy | Nesting, naming scope, shared spaces and required detail remain later decisions; room labels are not globally unique |
| Department/team ↔ establishment/site/service | A team may serve several places/services; no formal department need be invented for a solo clinic | Independent outsourced service is not automatically an internal department; distinguish its operator/arrangement |
| Service offering ↔ operating party/place/team/session | The delivered service can be linked to the responsible operator and relevant context; repeated dated sessions remain separate from the offering | Offered work, available resources, a booking and actual performed work are not equivalent |
| Person ↔ individual-party capacity | When an individual operates/signs/pays in their own capacity, reuse the person meaning rather than inventing another human | This is conceptual reuse, not a universal identity store or an automatic join of work/care records |
| Person ↔ engagement ↔ participating party | A person may have several engagements; the engagement records the actual parties/roles and period supporting that arrangement | Agency employer, host hospital, contracting body and supervisor can differ; do not assume a single party has every role |
| Person/engagement ↔ assignment ↔ work context | One person or engagement may support several dated assignments; ending one assignment does not inherently end the others | Direct deployment, cover, supervision and accepted patient/task responsibility must not be inferred from a roster or account |
| Person ↔ credential ↔ check | Qualifications/register entries and dated checks can repeat and change without replacing the person | Evidence status, current regulatory applicability and local work grant are separate; no universal renewal/expiry rule |
| Person/assignment ↔ local authority | Record particular allowed work/limits and its context where documented; no grant is inferred merely from credential verification | Detailed approval/grant policy and action-level access are not decided in this first conceptual slice |
| Person ↔ account association | Associate accounts with the relevant person/context when needed | Number of accounts, identity provider, permissions and cross-organisation access remain open |
| Establishment/party/site/service ↔ supporting document | Preserve the document's named subject, scope, issuer and change/validity context | Application, acknowledgement, grant, copy and current applicability cannot be collapsed into one active flag |

<a id="information-purposes-and-evidence-trace"></a>

### Information purposes and evidence trace

The diagrams intentionally omit attributes. For later field-level refinement, use these existing primary owners rather than copying fields here:

| Concept group | Field-purpose owner and research basis | What later review must refine |
| --- | --- | --- |
| Party, establishment and supporting documents | [Setup working fields](field-mappings.md#working-field-inventory-for-the-common-foundation), with S/D/C distinctions and source-owned declaration/registration observations | Declared/legal/trading-name purpose, party capacity, scope and relevant periods; no universal statutory checklist |
| Place, team, service and session | [Setup fields](field-mappings.md#working-field-inventory-for-the-common-foundation), [availability clarification](#practical-review-of-offered-services-and-changed-availability), [session/booking fields](../../patient-access/registration/field-mappings.md#patient-registration-and-appointments-working-field-inventory) | Meaningful location detail, service operator, applicable availability context and source attribution |
| Person, engagement, assignment and authority | [Setup engagement/credential fields](field-mappings.md#working-field-inventory-for-the-common-foundation), [workforce continuation](../../support-operations/workforce/README.md#common-support-operations-working-field-concepts) | Role-specific evidence, direct/agency/visiting parties, context/period and uncertainty; no HR/payroll/access implementation |
| Patient role and local registration | [Patient conceptual view](../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration), [reception fields](../../patient-access/registration/field-mappings.md#patient-registration-and-appointments-working-field-inventory) | Locally attributed person particulars, issuing scope, reference purpose, related-person and contact-purpose information |

<a id="test-the-first-slice-with-the-two-fictional-settings"></a>

### Test the first slice with the two fictional settings

- **Nirmal Clinic:** Dr Asha is one person who can act as owner/operator in a stated capacity and practise under a work/authority context. The clinic is the establishment; its Ajmer premises and consultation room are places. Dr Farah's cover is an assignment/arrangement change, not a replacement clinic or person. No ward, parent company or formal department tree is required by this model.
- **Savera Hospital:** another party operates a separate establishment using its actual sites/locations. Teams can cover more than one relevant place. Meena's referral does not make Nirmal part of the hospital or grant the hospital access to every clinic record. The hospital's local registration is explained in the [patient view](../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration).
- **Ordinary changes:** moving a room, replacing a signatory, adding a service or ending one doctor's assignment changes the relevant association/context, not every related subject. Preserve the original/effective/source context; a universal event-storage model is not selected here.

<a id="decisions-left-for-the-next-design-slice"></a>

### Decisions left for the next design slice

1. Confirm the desired granularity of operating-party roles, site use and service delivery for the first selected workflow; avoid forcing all possible business arrangements into one mandatory hierarchy.
2. Refine individual fields and their source/uncertainty rules in a later dictionary; this design establishes meanings and connections only.
3. Resolve locally scoped registration identity/issuer and related-person/contact purposes using the [patient view](../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration), without adopting global identity or cross-business access.
4. Detailed permissions, authentication, clinical authority policy, patient matching/merging, exact cardinalities and lifecycle constraints remain unimplemented decisions.

**Boundary:** appointments, actual clinical work, inpatient stay, orders/results, bill/claim/payment, stock and specialty detail remain linked research, not diagrammed as complete ERD slices here. This first slice neither discards those areas nor restarts research. No database, code, migrations, hosting or live action; all37AI hypotheses remain U and staff feedback stays later.

<a id="working-relationships-for-the-common-foundation"></a>

## Working relationships for the common foundation

**23 November 2026 — logical research mapping, not an ERD.** These links explain the common operating model using the [working field inventory](field-mappings.md#working-field-inventory-for-the-common-foundation). They include source-supported distinctions plus explicitly proposed working relationships. They do not fix primary/foreign keys, tables, cardinalities, validation rules or approval policies. Repeat a relationship where the real organisation requires it; do not force a universal tree.

| Things connected | What the connection means | Common variation or change to retain |
| --- | --- | --- |
| Party ↔ facility | A person/body owns, operates, manages or signs for a named establishment in a stated capacity | Same party may fill several roles; roles can change without replacing the whole facility or person |
| Organisation/group ↔ related organisation/facility | Common ownership, management or brand context where relevant | Optional; common branding does not prove one legal operator, account or shared authority |
| Facility ↔ site/premises | The establishment uses a place to deliver some work | Single clinic may have one site; branches, shared premises and service locations need explicit associations when present |
| Site ↔ internal location | A meaningful room, counter, ward or bed sits in a physical context | Building/floor/wing structure is optional; a physical move is not automatically a new department |
| Department/team ↔ facility/site/location | A function works for or across defined organisational and physical contexts | One team can cover several locations; a shared room can host different services at different times |
| Service ↔ department/site/operating party | Identify what work is offered, who undertakes it and where | In-house, shared and outside arrangements differ; a service is not automatically a department, room or billing code |
| Person ↔ party role | An individual acts as owner, person in charge, signatory or another responsibility holder | One person can hold several capacities; appointing a replacement is a relationship change, not a new version of every related record |
| Person ↔ engagement ↔ engaging organisation | Explain why and under which arrangement the person works with the organisation | Direct employment, visiting, agency and trainee contexts may differ; a person can have more than one engagement |
| Engagement/person ↔ assignment ↔ site/team/service | Explain the particular work responsibility and period at a location or function | Shared deployment, temporary cover, supervision, reassignment and ending one assignment need not end every engagement |
| Person ↔ qualification/professional registration | Relate a person to an award or professional-register entry | Several awards/register entries can be relevant. Award, registration, check result and current professional status remain different |
| Person/assignment ↔ local authorised scope | Describe work that a competent local function authorises in that context | Credential alone does not establish local scope; limits, supervision and periods may apply. Detailed permission decisions remain later |
| Person ↔ system account | Associate work-related access with a person where access is needed | Account, employment, responsibility and clinical authority are distinct; no access matrix or account implementation chosen |
| Permission/supporting document ↔ named party/facility/site/service | Keep the document's declared subject, issuer, scope and dates clear | Application, receipt, grant and revision are different documents; prior/current links are recorded where supported, not assumed |
| Offered service ↔ people/resources/readiness information | Understand what must be considered before offering or changing the service | Declared beds, installed assets, assigned people, a published schedule and actual capacity differ; detailed attendance, occupancy and restoration workflows are downstream |

**Identity and naming review:** legal/declaration/trading names have different purposes. A facility is the named care establishment in this working review; a site is a physical place, a department is a function/team, and a room is a location. A branch label alone does not decide whether something is another establishment or another site of one establishment. Represent the real identity/scope when that organisation is described; this research chooses no universal legal or corporate hierarchy. Names, phone numbers and addresses need not be globally unique. Same values do not merge subjects, and shared branding does not imply shared account/access/permission.

**Changes to walk through during review:** a clinic adds a service; a team uses another room; a doctor covers two sites; a signatory/person in charge is replaced; one assignment ends while another continues; a relevant document is revised; a service or site is temporarily unavailable or closes. Retain the affected relationship, applicable period, stated reason and relevant supporting record as working concepts. This does not require choosing universal statuses or a database event model.

**Small clinic:** the same doctor can be owner/operator, person in charge and practising doctor, with one site and no formal department tree. Explain each responsibility without inventing extra people. **Hospital/group:** add the actual sites, teams, meaningful ward/room/bed locations, shared services and staff assignments. Multiple buildings, legal parties and teaching/agency arrangements are conditional details, not requirements for every customer.

**Review-ready boundary:** the information needed to explain this area is now collected in one working inventory and this map. The exact local organisation hierarchy and approval policies can vary; proving each site's actual permissions, handovers, qualified cover or staffing is not a research completion gate. Clinical service scope, HR/payroll detail and system permissions must still be reviewed in their own contexts before later design. Research only; no schema, implementation or current legal determination.

<a id="establishment-premises-and-roles"></a>

## Establishment, premises, and roles

[Establishment](entities/clinical-establishment.md), [premises](entities/premises.md), and [owner, operator and signatory](entities/establishment-parties.md) have separate referents. Form 1 associates declared values for the establishment, address, owner, and person in charge in one filing. It gives the signer a separate role. A filed application shows the values declared together. Premises tenure, legal operator, signing authority, and holder can require independent records. [Form 1, items 1–4 and declaration](../../../research/sources.md#rajasthan-2013-rules-and-forms)

<a id="authority-and-records"></a>

## Authority and records

The District Registering Authority is the public body under Act §10. For provisional registration, §10(2) provides for the District Health Officer or Chief Medical Officer to exercise the authority's powers as prescribed. The [registration records](entities/establishment-registration.md) distinguish acknowledgement, decision where applicable, certificate, and the authority's register under §37. They do not verify the filer or signer for either named Jaipur case. See [document handoffs](field-mappings.md). [Clinical Establishments Act §§10 and 37](../../../research/sources.md#central-clinical-establishments-act)

<a id="practitioner-engagement-and-authority-to-work"></a>

## Practitioner, engagement, and authority to work

The [professional record](entities/doctor-credentials.md) refers to the individual. An engagement connects that person to an operating party. Site assignment, designation as person in charge, a hospital privilege decision, and a roster each establish a different aspect of work. For the evidence and the people who supply and approve it, see the [workforce trace](workflows.md#clinic-and-hospital-evidence-chain).

<a id="change-intimation-and-certificate-revision"></a>

## Change intimation and certificate revision

A [change intimation](field-mappings.md#change-intimation-to-revised-certificate) refers to the existing certificate and provides the establishment's account of a change. The authority's [revised certificate](entities/establishment-registration.md#revised-certificate) records the resulting particulars. Preserve role and date changes separately from document issue dates. Jaipur's actual register linkage and handling of an individual role replacement remain open. [Ownership and management workflow](workflows.md#ownership-or-management-change)

<a id="service-and-registration-scope"></a>

## Service and registration scope

An [offered service](entities/clinical-establishment.md#services-and-specialty-category), a department that does the work, and a registered category may have different boundaries. Rajasthan Rule 7 addresses separate registrations for multiple classified categories and gives an exception for a lab or diagnostic centre that forms part of an outpatient or inpatient establishment. A service can be run as part of its host establishment or by a separate establishment occupying the same site. Establish who operates the service and the official category before drawing a conclusion. A premises or equipment approval and a professional registration have their own scopes. [Rule 7, printed pp. 27(19)–27(20)](https://rajswasthya.rajasthan.gov.in/admin/upload/act_rule/clinical%20estiblisment%20rule%202013.pdf#page=27) · [Diagnostic service comparison](workflows.md#adding-diagnostic-testing)

<a id="notice-objection-response-and-decision"></a>

## Notice, objection, response, and decision

The [permanent review records](entities/establishment-registration.md#permanent-review-records) connect the application and evidence to an authority notice entry. An objector can submit written reasons and evidence about that entry. The establishment can respond to the communicated objection. The authority decides the application and issues a certificate if it allows it. Actual matching keys, record access, and accepted objection evidence in Jaipur remain open. [Permanent registration workflow](workflows.md#permanent-registration)

<a id="earlier-provisional-grant-and-permanent-filing"></a>

## Earlier provisional grant and permanent filing

Form 3 explicitly refers to the provisional grant. The permanent certificate omits that reference. Whether Jaipur's register can link both grants directly, or show how the provisional grant is closed or displayed after permanent issue, remains open. [Provisional certificate to permanent application](field-mappings.md#provisional-certificate-to-permanent-application)

<a id="organisation-facility-department-service-setting-and-payment-dimensions"></a>

## Organisation facility department service setting and payment dimensions

**20 November 2026 — saved-source comparison, not a fixed classification or data model.** These dimensions answer different questions about clinic, hospital and connected-business work. A source may describe several together without establishing their equivalence. The linked owners retain exact labels, editions, jurisdiction and evidence limits; this section adds no category options, universal organisational hierarchy or actual organisation case.

| Dimension and plain meaning | What it connects; existing field or relationship owner | What remains uncertain or must stay separate |
|---|---|---|
| **Party, establishment and premises:** who acts, which care establishment is described, and where work occurs. | [Owner/person-in-charge/signatory/operator](entities/establishment-parties.md#observed-fields), [establishment name](entities/clinical-establishment.md#establishment-name) and [premises address](entities/premises.md#establishment-address) connect declared parties and locations in a filing. An owner address and an establishment address serve different purposes. | A shared brand/address does not establish legal operator, premises title, signing authority or a common clinical organisation. One party may fill several roles, but the actual relationship requires evidence. Application particulars, issued scope and current operation differ. |
| **Ownership, funding and clinical category:** who owns, where resources come from, and what kind of service scope is declared. | [Ownership classification](entities/establishment-parties.md#ownership-classification), [services/specialty category](entities/clinical-establishment.md#services-and-specialty-category) and [funding parties/purpose/use](../../finance/accounting/opening-funding-and-use-candidates.md#scope-parties-and-exact-missing-joins) have separate source meanings. Grant, borrowing and internally generated resources concern different obligations and purposes. | The Rajasthan form's Trust and Charitable boxes do not resolve legal constitution or their combined use. Funding source does not establish ownership, patient entitlement, accepted clinical scope or actual resource availability. A government programme example does not define all private or charitable services. |
| **Service, department and physical location:** what work is offered, which team/function handles it, and where an event happens. | [Service/registration boundary](#service-and-registration-scope), [ward receipt and assignment](../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md#ward-receipt-and-initial-assessment) and [diet-list ward/bed references](../../support-operations/dietary/diet-list-trace.md#patient-and-bed-columns) preserve different contexts. A referring department, receiving department, ward and bed are not interchangeable labels. | A named department is not a separately registered establishment or necessarily one room. A bed/location does not identify the person permanently or prove that a qualified team received them. Actual local department/site/ward associations and accepted responsibility remain open. |
| **Service setting, occasion and discipline:** how/where care is delivered, this particular activity, and the clinical field involved. | [Declared establishment types](entities/clinical-establishment.md#establishment-type), [ACTREC day-care scope](README.md#actrec-day-care-service-scope-and-unresolved-operating-records), [recurring dialysis occasions](../../clinical-care/dialysis/README.md#reused-definitions-and-remaining-evidence), [home-care receipt](../../clinical-care/home-care/entities/referral-acceptance-and-attendance.md) and [remote consultation](../../patient-access/registration/remote-outpatient-consultation-candidates.md#candidate-operating-path-from-readable-sources) supply separate examples. ACTREC publishes outpatient, inpatient and day-care contexts; that does not make its general OPD route a day-care procedure. | OPD/IPD/day-care, home and remote descriptions are not a harmonised enum, duration rule or specialty list. A repeated session is not automatically another admission. The Rajasthan2013 form's placement of Day Care under inpatient types does not prove overnight stay. Discipline, medicine system, setting, appointment, attendance and accepted service need their own source context. |
| **Internal, owned, managed, franchised or outsourced work:** which party undertakes which part of a service. | [NABL collection-centre relationships](../../diagnostics/laboratory/independent-collection-centre-candidates.md#operating-relationships-and-source-supported-duties), [paid home-care models](../../clinical-care/home-care/paid-independent-home-care-candidates.md#candidate-relationships-and-receiving-gaps) and [dental ceramic work](../../clinical-care/consultation/README.md#dental-ceramic-laboratory-administrative-work-comparator) distinguish organisational arrangements and work purposes. | NABL's specific definitions are not universal legal business categories. Branding/franchise, referral, outsourcing or staff matching alone proves neither employer nor patient contracting party, accepted work, report access or creditor. Dental ceramic work is not diagnostic specimen/report production. Actual agreements, scope, receiving evidence and settlement remain missing at their respective owners. |
| **Engagement, teaching role, clinical authority and duty:** how someone is connected to an organisation and what work they may and actually do. | [Engagement/site assignment](field-mappings.md#engagement-to-site-assignment), [privilege](field-mappings.md#verified-credentials-to-clinical-privilege), [roster](field-mappings.md#approved-scope-to-roster) and [dental student/faculty allocation and review](../../clinical-care/consultation/README.md#dental-college-opd-administrative-procedure-comparator) describe distinct relationships. | Employment, visiting engagement, student status, credential, allocation, software login and attendance do not establish the same authority or available cover. Teaching-hospital supervision statements do not define every clinic's hierarchy. Current grants, accepted assignments and actual performance remain unverified. |
| **Patient financial category, coverage and payment route:** how an institution categorises an account, who may fund care, and who pays whom. | [ACTREC patient-category source context](../../finance/self-pay/tariff-and-concession-candidates.md#primary-originals-editions-and-applicability), [insurance request versus reimbursement](../../finance/private-insurance/README.md#same-fictional-stay-through-two-paths) and [employer funding paths](../../finance/employer-arrangements/README.md#three-funding-paths-and-administrators) preserve separate institutions, agreements and decisions. | A Private patient label does not establish private facility ownership or insurance. General/category wording does not alone establish free care or scheme entitlement. Cashless/direct credit, patient-paid reimbursement, authorised amount, adjudication and actual payment differ; no universal eligibility, price or care gate follows. |
| **Software workspace, module, channel and personal record:** the work supported and the means of reaching it. | [Application terms](../../../applications/audiences-and-boundaries.md#terms-that-prevent-an-arbitrary-app-count), [patient portal/mobile/PHR purposes](../../../applications/audiences-and-boundaries.md#patients-portal-mobile-access-and-personal-records-are-different-questions) and [cross-business record custody](../../../journeys/connected-businesses.md#who-maintains-what) distinguish internal work, patient access and exchanged copies. | Departments, user roles and business types do not determine app count. Common software does not grant cross-organisation access; account possession does not establish representative authority. Source records, PHR copies, request/grant, recipient receipt and clinical review remain separate. No deployment, architecture or permission matrix is selected. |

Use these distinctions to read an unfamiliar source: establish which party/site/service/occasion its assertion concerns, then identify the applicable author, receiver and financial or record purpose. Do not turn a term from one dimension into proof of another. Current framework and facility-variant coverage remain partial; no all-India classification or completed operational model is claimed. All37 AI hypotheses remain U. Staff feedback remains after something is built; unknowns stay open without a current interview gate. No new source, legal/clinical rule, values, staff questions, application choice, implementation or Git work is introduced.

<a id="practical-review-of-offered-services-and-changed-availability"></a>

## Practical review of offered services and changed availability

**23 November 2026 — C, fictional walk-through reasoning.** The [two-setting review](../../../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-review-one-small-clinic-and-one-hospital) found no missing setup entity group. Make the existing offered-service → people/resources/readiness relationship explicit at the time of a booking or change: which service/site/session is affected, the stated limitation and period, responsible confirming function, and source of any revised arrangement. Declared services, professional credentials, staff assignment and a room do not prove a particular session can run. A covering doctor's engagement and scope remain separate from a changed booking and the actual consultation. Do not infer permissions or clinical readiness from these candidates.

A temporary clinic closure changes applicable service/session availability, not the identity of every patient or the existence of the organisation. A hospital can continue other services when one room/equipment unit is unavailable. This refines the existing14 relationships; it adds no fixed hierarchy, universal capacity rule or required field.
