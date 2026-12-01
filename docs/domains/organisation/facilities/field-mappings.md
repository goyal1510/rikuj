# Field mappings

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="registration-handoffs"></a>

# Registration handoffs

<a id="working-field-inventory-for-the-common-foundation"></a>

## Working field inventory for the common foundation

**23 November 2026 — first area, ready for review.** This working inventory uses saved research to identify information the common facility/organisation/location/department/staff flow needs. It is not an exact copy of one hospital’s forms and not a final schema, dictionary, permission matrix or mandatory-field list. It does not require proving how each Indian hospital operates.

**Evidence labels:** **S** = field concept observed in an inspected source record; original labels/pages remain in the linked owner. **D** = role, record or relationship described in source prose, with no complete field layout implied. **C** = practical candidate information proposed from the common workflow for review, not a claimed source field. Mixed labels state the distinction explicitly. The maintaining functions below are working responsibilities, not verified local delegations or final permissions. No field types, keys or backend names are selected.

Fields may repeat where the real-world information repeats: contacts, services, qualifications, engagements, assignments or permission documents. That is a relationship to understand, not a decision to create separate tables. An end date, status or private HR detail is not automatically required for every record.

<a id="organisation-and-operating-parties"></a>

### Organisation and operating parties

Sources: [party observations](entities/establishment-parties.md#observed-fields). A party may be an individual, company, trust or another body. Owner, operator and building owner are roles, not interchangeable names.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Party name and registered-name context | Identify the declared person/body; retain a different registered name where relevant | Party / administration | S/C; declared owner name observed; distinct registered/legal-name context is a working candidate, not verified legal identity |
| Ownership description and constitution context | Distinguish declared ownership from the organisation’s relevant constitution | Party / administration | S/C; source classification observed; constitution/evidence context is candidate information, not a legal determination or universal list |
| Public or trading name | Relate a brand to the party it represents | Administration | C; where different from party name |
| Operating responsibility | Identify which party runs which establishment | Operating party / management | D; relationship described, no separate operator box |
| Party correspondence address | Distinguish party address from care location | Party / administration | S; may differ from establishment address |
| Party telephone and mobile contacts | Contact the responsible party | Party / administration | S; repeated contacts may need separate purposes |
| Party email | Contact the responsible party electronically | Party / administration | S; no verified ownership inferred |
| Parent or group association when relevant | Explain related organisations without equating brand and legal party | Management / administration | C; optional for groups, not a universal hierarchy |
| Role and applicable period | Keep ownership/operator/signing changes understandable | Management / administration | C; record-specific dates and supporting documents |

<a id="establishment-or-facility"></a>

### Establishment or facility

Sources: [establishment observations](entities/clinical-establishment.md#observed-fields), [contact observations](entities/premises.md#establishment-contact-details). Facility is the named care establishment; do not automatically make the company, brand and branch the same thing.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Establishment name | Name the clinic/hospital being discussed | Declarant / administration | S; single-practitioner naming condition preserved |
| Establishment type description | Understand clinic, hospital or other setting context | Declarant / administration | S; source categories are not final product options |
| Medicine systems offered | Describe the systems of care offered | Clinical lead / administration | S; applicability and source ambiguity retained |
| Declared service categories | Describe offered outpatient/inpatient/diagnostic work | Clinical lead / administration | S; does not prove available service |
| Specialty/category description | Distinguish clinical breadth from service setting | Clinical lead / administration | S; not a department hierarchy |
| Declared bed total | Record the stated bed quantity in its context | Administration | S; only where applicable, not staffed/available capacity |
| Facility telephone/mobile and website | Identify public facility contact channels | Administration | S; website conditional, channel control unverified |
| Operating-party and site associations | Connect the establishment to who runs it and where | Management / administration | C; logical links, no fixed table/cardinality |
| Opening operating or closure period | Explain which facility profile applies at a time | Administration / management | C; planned opening differs from actual operation |

<a id="sites-premises-and-physical-locations"></a>

### Sites premises and physical locations

Sources: [premises fields](entities/premises.md#observed-fields), [ward/bed context](../../support-operations/dietary/diet-list-trace.md). An address is not proof of building ownership or a complete internal location plan.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Site name or description | Distinguish locations of the same operation | Administration | C; useful for branches and service locations |
| Full establishment address | Locate the place where care is offered | Administration | S; owner address remains separate |
| Village/town and taluka context | Retain applicable locality detail | Administration | S; not mandatory for every address presentation |
| District and state | Locate the site and its jurisdiction context | Administration | S; not a conclusion on applicable law |
| PIN code | Complete the postal location context | Administration | S; no validation format decided |
| Site telephone/mobile | Contact this location | Administration | S; shared and site-specific contacts may differ |
| Premises-use arrangement and evidence | Understand owned, leased, allotted or shared space | Operating party / administration | C; relevant arrangement and evidence, no legal conclusion |
| Internal location name and kind | Distinguish relevant ward, room, counter or bed | Local department / administration | S/C; ward/bed labels observed; general location inventory candidate |
| Location grouping and applicable period | Understand placement and later moves | Administration | C; optional grouping, not a mandatory floor/ward tree |

<a id="departments-teams-and-reporting-responsibility"></a>

### Departments teams and reporting responsibility

Sources: [department and location distinctions](relationships.md#organisation-facility-department-service-setting-and-payment-dimensions), [internal referral forms](../../../journeys/referrals-and-transfer/README.md#internal-department-referral-opinion-and-transfer-records). A department is an organisational function, not necessarily a room, specialty, registered facility or separate business.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Department/team name | Identify the requesting or responsible function | Department / administration | S; department/unit labels observed in operating records |
| Function or purpose | Explain what this team handles | Management / department | C; clinical, administrative or support context |
| Facility and site coverage | Show where the team works | Administration / department | C; may cover more than one location |
| Parent or coordinating team | Explain reporting/grouping where it exists | Management | C; optional, especially in a small clinic |
| Responsible person or function | Identify coordination responsibility | Management / department | C; not automatically every approval/access right |
| Team contact or routing point | Route relevant requests to the team | Department / administration | C; may reuse a site contact with a distinct purpose |
| Applicable period or change context | Explain rename, merge or responsibility change | Administration | C; keep meaningful history without a status design |

<a id="services-and-where-work-is-delivered"></a>

### Services and where work is delivered

Sources: [declared service details](entities/clinical-establishment.md#laboratory-and-diagnostic-detail), [service boundary](relationships.md#service-and-registration-scope). A service offering is not automatically a billable item, staff role or department.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Service description | Name the work offered | Clinical/service lead | S/C; declared scope observed; detailed offering candidate |
| Care setting description | Distinguish OPD, IPD, day-care, home or remote context | Service lead / administration | D; examples exist, no final classification or duration rule |
| Delivering department/team | Connect work to a responsible function | Service lead / department | C; shared services need not be duplicated as departments |
| Delivery site and relevant location | Show where that offering is delivered | Department / administration | C; relevant site/location relationship |
| Internal or external delivery arrangement | Distinguish own service from referred/contracted work | Management / service lead | D; arrangement concepts described; local details vary |
| Responsible operating party | Identify who undertakes that service | Management / arrangement owner | C; branding alone is insufficient |
| Availability scope limitations and period | Describe offered work and changes without claiming delivery | Service lead / administration | C; later scheduling/readiness records have their own purpose |

<a id="people-before-job-and-access-roles"></a>

### People before job and access roles

Sources: [person in charge](entities/establishment-parties.md#person-in-charge-and-qualifications), [doctor name/registration context](entities/doctor-credentials.md#registration-number-and-status), [staff entry records](../../support-operations/workforce/workforce-entry-to-exit-inventory.md). One human may be an owner, doctor, employee, visiting consultant and signatory in different relationships.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Person name | Identify the person across their responsibilities | Person / administration | S; name structure is not finalised here |
| Person or source-reference context | Distinguish similar names and source records | Administration | C; no UUID/public-ID convention or matching algorithm |
| Phone contact and purpose | Contact the person for the relevant work | Person / administration | C; distinguish personal and work use |
| Email contact and purpose | Contact the person electronically | Person / administration | C; distinct from an organisation contact |
| Correspondence address when needed | Support relevant engagement/administrative records | Person / HR function | C; purpose-specific, not automatically a public directory field |
| Identity evidence context when needed | Relate an engagement to its supplied identity evidence | Person / HR function | D; onboarding evidence described; no mandatory ID rule |

<a id="engagement-assignment-qualifications-and-local-authority"></a>

### Engagement assignment qualifications and local authority

Sources: [entry/assignment records](../../support-operations/workforce/workforce-entry-to-exit-inventory.md), [doctor credential fields](entities/doctor-credentials.md#observed-fields), [authority mappings](#verified-credentials-to-clinical-privilege). These are separate related record groups; the grouping below does not propose one table.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Engaging organisation or employer | Identify who engages the person | HR / engaging party | D; direct and agency routes differ |
| Engagement route and appointment context | Distinguish employee, visiting or supplied-worker arrangement | HR / management | D/C; route concepts described, no final enum |
| Appointment or contract reference | Identify the document establishing the engagement | HR / person | S; selected entry records, not universal contract fields |
| Post or designation | Describe the job held under that engagement | HR / appointing function | S; not the complete permission set |
| Joining date | Distinguish appointment from actual joining | Person / HR function | S; selected joining records |
| Engagement start/end and change reason | Understand the period and changes | HR / management | C; applicability depends on arrangement |
| Assigned site and department/team | Identify the person’s particular deployment | Department / administration | D/C; not determined by home address or employer alone |
| Assigned responsibility or scope | Explain what the person is responsible for there | Department / competent lead | D/C; not a final action/permission matrix |
| Assignment period and coordinating function | Explain temporary, shared or changed work | Department / administration | C; no automatic primary-assignment requirement |
| Temporary cover or supervision context | Explain who covers or supervises the assigned work | Department / competent lead | C; relevant to absences, trainees and limited scope |
| Qualification awarded | Describe the relevant professional award | Person / credential-checking function | S; awards may repeat |
| Awarding institution and year | Identify the source and timing of the award | Person / credential-checking function | S; separate from council registration |
| Professional registration reference and issuer | Identify the applicable professional register | Person / credential-checking function | S/D; number observed, issuer context described |
| Registration date and source status/validity | Understand the dated credential evidence | Credential-checking function | S/D; not a current status certification or universal renewal rule |
| Evidence checked source date and discrepancy | Distinguish declared credential from a recorded check | Credential-checking function | C; result does not itself grant hospital authority |
| Local authorised work scope and issuing function | Distinguish local authority from professional credentials | Competent local function | D/C; grant layout and detailed approval rules remain review points |
| Authority period limitations and supporting record | Understand restricted, changed or ended authority | Competent local function | C; not an implemented access/status model |
| System account association where needed | Distinguish a login from person, job and clinical authority | Account administration | C; technical permission design deferred |

<a id="establishment-permissions-and-supporting-documents"></a>

### Establishment permissions and supporting documents

Sources: [registration records](entities/establishment-registration.md), [document handoffs](#provisional-certificate-to-permanent-application). Record concepts apply when a relevant document exists; no current statutory checklist is asserted.

| Field concept | Meaning and purpose | Supplied or maintained by | Applicability and evidence |
| --- | --- | --- | --- |
| Document or application purpose | Distinguish request, acknowledgement, grant and revision | Applicant / receiving or issuing body | S/D; different records, not one permission status |
| Issuing or receiving authority | Identify who receives or issues this document | Document / administration | S; do not infer local delegation |
| Application receipt and grant references | Keep the separate document numbers distinct | Document / administration | S; matching/carry-forward not universally shown |
| Named party establishment site and scope | Connect the document to its stated subject | Document / administration | S/D; keep explicit scope and uncovered associations separate |
| Submission receipt signing and issue dates | Preserve different event meanings | Document / administration | S; source-specific fields, not one generic date |
| Validity or applicable period when stated | Understand the document’s recorded period | Document / administration | S; not every record has an expiry |
| Supporting attachment or evidence description | Identify what supports a declaration or grant | Applicant / administration | S/D; no file-storage or evidence-table design |
| Revision or replacement relationship | Understand a changed document without losing the prior context | Administration / issuing function | C; no universal reference-retention rule |

<a id="how-these-fields-become-a-mapping-review"></a>

### How these fields become a mapping review

**Practical review clarification —23 November 2026:** these are73 grouped information concepts, not73 atomic fields. For example, name, address, period and contact groups may need several separately explained values during later field-level refinement. The count is navigation, not proof of completeness. Keep the party’s declared/registered/trading-name purposes clear. Contacts and addresses belong to a stated subject and purpose; two parties/sites/people may share a value without becoming the same record. These refinements are C candidate reasoning, not newly inspected source fields. No required flags, final field names or storage choices follow.

Use the [common relationship map](relationships.md#working-relationships-for-the-common-foundation) and [first-area flow](README.md#first-area-workflow-and-data-review) to test each field: what record supplies it, what it describes, who maintains it, where it is used, and whether a change belongs to the person, organisation, assignment, location or document. Similar names and shared values do not automatically identify the same thing.

**Common foundation:** identifiable parties/facility/site, offered services, relevant people and their engagement/responsibility, plus applicable supporting records. **Conditional detail:** departments/subteams, internal wards/rooms/beds, multiple sites, visiting/agency/teaching arrangements, clinical scope and different registration documents. The appropriate detail depends on offered work; a small clinic need not invent a hospital hierarchy.

**First-area stopping rule:** we can explain the records, information, links, maintaining functions and common changes. Exact local ownership documents, actual active rosters, every state's live permission rules and a demonstrated handover are not prerequisites for completing this working inventory. Material review points are in the area README; payroll, patient records, charges and detailed authorisation rules belong to their later areas. All37 AI ideas remain untested; no new AI claim or implementation is introduced.

The historical registration handoffs below describe published form fields. Copying, system transfer, and mismatch handling in Jaipur remain open unless stated. The authorities and record lifecycle are in the [workflows](workflows.md).

<a id="establishment-name-and-address-to-certificate"></a>

## Establishment name and address to certificate

| From | To | Finding |
|---|---|---|
| Form 1 item 1, [establishment name](entities/clinical-establishment.md#establishment-name) | Form 2 item 1, name of the clinical establishment | Corresponding fields. How the authority prints the single-practitioner doctor-name alternative is open. |
| Form 1 item 2, [establishment address](entities/premises.md#establishment-address) | Form 2 item 2, address | Summarized into one address field. Establishment contacts are absent. The Form 5 submitter address is the owner's address and is not a substitute. |

[Forms 1 and 2, Gazette pp. 27(23)–27(26)](../../../research/sources.md#rajasthan-2013-rules-and-forms)

<a id="owner-and-person-in-charge"></a>

## Owner and person in charge

| From | To | Finding |
|---|---|---|
| Form 1 item 3, [owner name and contact](entities/establishment-parties.md#owner-name-and-contact) | [Form 5](entities/establishment-registration.md#receipt-number-and-completeness), submitter wording | Owner name and address are requested. Contacts and ownership classification are absent. Exact transfer is open. |
| Form 1 item 3 and item 3a, [person in charge and qualifications](entities/establishment-parties.md#person-in-charge-and-qualifications) | Form 2 items 3–4 | Owner and person-in-charge names correspond. The owner address, contacts, ownership classification, and person's qualifications have no separate certificate field. |

[Forms 1 and 2](../../../research/sources.md#rajasthan-2013-rules-and-forms) · [Amended Form 5](../../../research/sources.md#rajasthan-2015-amendment)

<a id="declared-medicine-services-and-type"></a>

## Declared medicine, services, and type

Form 1 items 5–7 ask about [systems of medicine](entities/clinical-establishment.md#systems-of-medicine-offered), [services and specialty](entities/clinical-establishment.md#services-and-specialty-category), and [establishment type](entities/clinical-establishment.md#establishment-type) with bed and diagnostic details. Form 5 omits these. Form 2 items 5–6 summarize system of medicine and type. It has no separate service list, specialty category, bed count, or diagnostic details. Treatment of multiple selections is open. [Forms 1 and 2](../../../research/sources.md#rajasthan-2013-rules-and-forms) · [Amended Form 5](../../../research/sources.md#rajasthan-2015-amendment)

<a id="receipt-number-to-provisional-registration-number"></a>

## Receipt number to provisional registration number

**Open.** Form 1 contains the signatory's declaration and execution details. Form 5 newly records [receipt and completeness](entities/establishment-registration.md#receipt-number-and-completeness). Its reference to “Form 1” identifies the form type. Form 2 newly records [the registration number and grant dates](entities/establishment-registration.md#provisional-registration-number-and-dates). Neither document prints the other's number. Form 5 lacks a separately labelled establishment name and site address. Form 2 omits completeness and the applicant's signature and signing date. A name and address match is insufficient to establish the link. [Form 2](../../../research/sources.md#rajasthan-2013-rules-and-forms) · [Substituted Form 5](../../../research/sources.md#rajasthan-2015-amendment) · [Staff question](../../../research/deferred-field-validation.md#receipt-to-certificate-link)

<a id="provisional-certificate-to-permanent-application"></a>

## Provisional certificate to permanent application

**Supported on the forms.** Form 2's [provisional number, issue date, and validity end date](entities/establishment-registration.md#provisional-registration-number-and-dates) correspond to the [Form 3 header](entities/establishment-registration.md#prior-provisional-grant-reference). The establishment signatory supplies them and encloses a copy of the provisional certificate. Form 3 asks for current declarations, so a difference from Form 2 requires explanation and appropriate evidence. [Forms 2 and 3](../../../research/sources.md#rajasthan-2013-rules-and-forms)

<a id="permanent-application-to-notice-and-certificate"></a>

## Permanent application to notice and certificate

| From | To | Finding |
|---|---|---|
| Form 3 filing and compliance evidence | Form 5 and [Form 4 notice](entities/establishment-registration.md#public-notice-objection-and-response) | Form 5 records receipt and completeness. Form 4 summarizes the application and standards for public review. Rule 6(2) calls for additional particulars. Neither form has a dedicated provisional number, and Form 4 has no receipt-number column. |
| Form 3 current particulars and [allowing order](entities/establishment-registration.md#authority-decision) | Form 6 [permanent registration](entities/establishment-registration.md#permanent-registration-number-and-dates) | Form 6 records the establishment, address, owner, person in charge, system and type, and assigns permanent number and dates. It omits provisional number, receipt number, evidence, and objection history. The authority's records are needed to reconstruct the link. |

[Forms 3, 4 and 6 and Rules 6 and 9](../../../research/sources.md#rajasthan-2013-rules-and-forms) · [Substituted Form 5](../../../research/sources.md#rajasthan-2015-amendment)

<a id="change-intimation-to-revised-certificate"></a>

## Change intimation to revised certificate

| From | To | Evidence and open points |
|---|---|---|
| Existing [provisional](entities/establishment-registration.md#provisional-registration-number-and-dates) or [permanent certificate](entities/establishment-registration.md#permanent-registration-number-and-dates) plus the establishment's written intimation and scheduled fee | Authority's Rule 12 revision | **Supported:** the existing certificate accompanies the written submission within one month of a qualifying change. The revised certificate incorporates the change. **Open:** intake identifier, receipt and decision record, register history, whether the number or validity is carried forward, and timing of issuance. |
| Changed [owner or operator](entities/establishment-parties.md#operator) and evidence of authority | Revised particulars | **Supported:** owner and person in charge are separate on Forms 2 and 6. A separate legal operator or internal manager field does not appear on those forms. **Open:** how Jaipur records a management-only change when the owner and named person in charge stay fixed. |
| [Person-in-charge appointment](entities/establishment-parties.md#person-in-charge-and-qualifications) and notification | Correction at renewal | **Guidance:** MoHFW FAQ Q26 describes this path where category is unchanged. **Open:** Jaipur's notice record, update date and evidence requirements, and whether a particular replacement is treated as an establishment management change under Rule 12. |

[Rajasthan Rule 12, printed p. 27(21)](https://rajswasthya.rajasthan.gov.in/admin/upload/act_rule/clinical%20estiblisment%20rule%202013.pdf#page=29) · [MoHFW FAQ Q25–26](../../../research/sources.md#ownership-management-and-renewal-guidance) · [Workflow](workflows.md#ownership-or-management-change)

<a id="qualification-to-professional-registration-and-verification"></a>

## Qualification to professional registration and verification

The doctor submits qualification evidence to the State Medical Council for scrutiny. The [qualification and awarding institution](entities/doctor-credentials.md#qualification-and-awarding-institution) can appear with the [individual registration number and status](entities/doctor-credentials.md#registration-number-and-status) in the authority's records. If a later [additional qualification](entities/doctor-credentials.md#additional-qualification-entry) is entered, trace its entry date independently of the degree award date. For the facility, keep the underlying document, official result and verification date distinct. Mismatch handling in the two named facilities is open. [National and Rajasthan sources](../../../research/sources.md#doctor-registration-and-workforce-evidence)

<a id="engagement-to-site-assignment"></a>

## Engagement to site assignment

The engagement evidence answers who contracted with whom and under what scope and dates. The site assignment answers where, in which unit or role and from when the doctor is expected to work. One instrument may support both. Keep the [person in charge](entities/establishment-parties.md#person-in-charge-and-qualifications) distinct if there is a separate designation. A Rajasthan public posting amendment supplies an example of changing the recorded site independently of the underlying appointment. The private records remain open. [Workforce evidence](../../../research/sources.md#doctor-registration-and-workforce-evidence)

<a id="verified-credentials-to-clinical-privilege"></a>

## Verified credentials to clinical privilege

NABH HRM.11(b)–(f) provides the hospital benchmark for credential verification and grant of admitting and care privileges. The facility decision links a practitioner to a defined clinical scope within the facility. The engagement and credential records are inputs. Evidence for a particular admission or procedure grant is the recorded scope decision, which may be in an appointment instrument if it actually records the authorised grant. The exact Jaipur document, issuer and access roles are open. [NABH HRM.10–11](../../../research/sources.md#doctor-registration-and-workforce-evidence)

<a id="approved-scope-to-roster"></a>

## Approved scope to roster

Site assignment, agreed or approved scope and availability inform the roster or schedule. Appointment or published consultation hours alone do not establish a particular shift, cover arrangement or authority to admit. The fictional workflow gives the relevant team the effective scope and schedule. The two facilities' internal release and change procedure remains open. [Clinic and hospital evidence chain](workflows.md#clinic-and-hospital-evidence-chain)

<a id="saved-evidence-navigation-check-18-november-2026"></a>

## Saved-evidence navigation check 18 November 2026

Accepted as saved-evidence learning/navigation synthesis only; no final entities/fields, current legal verification or complete case. Two representative routes checked through saved observations, mappings and source-register entries; no originals reopened or contemporary legal/adoption verification. The routes end at missing evidence where appropriate, not at an invented complete case.

**Establishment/site to registration.** Start at the [Form1 ordered index](field-observations.md#form-1), items1–2 → [name](entities/clinical-establishment.md#establishment-name) and [site address](entities/premises.md#establishment-address) → [certificate correspondence](#establishment-name-and-address-to-certificate). The [source register](../../../research/sources.md#rajasthan-2013-rules-and-forms) attributes these to Rajasthan GSR16, notification5June2013/Gazette6June, printed27(23)–27(26), PDF31–34. This is published declaration/certificate layout evidence. The [receipt-to-grant mapping](#receipt-number-to-provisional-registration-number) uses the **substituted2015 Form5**, not the original2013 acknowledgement: [GSR63 dated16March2015/published17March, printed95(6)/PDF48](../../../research/sources.md#rajasthan-2015-amendment). Form2 has no receipt number; Form5 lacks a separate establishment/site block. Thus receipt, declared site and issued grant remain unjoined for the real Jaipur examples. The [Form2-to-Form3 route](#provisional-certificate-to-permanent-application) does support an explicit prior-grant reference; [permanent notice/decision/certificate links](#permanent-application-to-notice-and-certificate) still require authority case records. Do not treat a public list row as the missing certificate or application.

**Doctor identity to available work.** This credential route concerns doctors practising modern medicine, with Rajasthan Medical Council evidence in its state scope; other medicine-system councils are not traced. Start at [credentials](entities/doctor-credentials.md) → [qualification/registration verification](#qualification-to-professional-registration-and-verification) → [engagement/site assignment](#engagement-to-site-assignment) → [privilege](#verified-credentials-to-clinical-privilege) → [roster](#approved-scope-to-roster). The [saved source register](../../../research/sources.md#doctor-registration-and-workforce-evidence) separates NMC2023 regulations5–8 (Gazette9–10), an August2026 **draft**, Rajasthan's18March2026 public posting correction, NABH sixth-edition January2025 HRM.10–11 (printed158), and Jaipur facility profiles. These are different regulatory, public-employment, benchmark and facility-assertion evidence; none is an executed private engagement/grant/roster. The [clinic/hospital chain](workflows.md#clinic-and-hospital-evidence-chain) is explicitly fictional, not an observed Urja/Monilek personnel file. [MMC policy evidence](../../../platform/access/evidence/README.md#direct-sources-and-version-limits) retains its own cover/header/revision discrepancies and missing actual grant/access specimens. The route ends with actual current assignment/cover, staff receipt of changed availability and patient/record acceptance unverified; qualification, permission, scheduling and attendance remain distinct. No hospital privileging structure imposed on a solo clinic.

## Extracted design reading path

These sections now have one canonical owner:

- [Dictionary](../dictionary.md)
