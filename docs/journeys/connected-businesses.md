# Connected businesses

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="same-patient-connections-across-five-businesses"></a>

## Same patient connections across five businesses

**19 November 2026 — research synthesis, not an implementation or final permission matrix.** The question is how independently maintained records can form a useful patient history across clinic, hospital, laboratory, pharmacy and home care. A shared patient identity, a shared software supplier, a document exchange and acceptance of care are different relationships. This section owns the cross-business comparison; the linked area records continue to own detailed candidate fields and source mappings. Staff feedback remains deferred until after something is built. Unknowns stay open without becoming a current interview gate.

<a id="one-possible-patient-route"></a>

### One possible patient route

An entirely fictional person, Meera, attends a clinic. The doctor issues a laboratory request and prescription. The laboratory accepts the request, collects the sample and issues a report; the clinic separately receives and reviews it. A pharmacy supplies medicines against the prescription and records what was actually supplied. If the doctor refers Meera to a hospital, the hospital separately accepts the referral and records any admission and care. After discharge, an independently accepted home-care service uses relevant discharge instructions, records its own work and sends permitted updates to the responsible clinical team. Meera may obtain copies through each organisation or a supported patient-record channel.

This is an illustrative administrative route, not a clinical recommendation, observed local journey or compulsory order. A person can approach a hospital, pharmacy, lab or home-care service directly; not every route includes admission, a prescription or every business. Whether a specific test/service needs a doctor's request remains service- and rule-dependent.

<a id="what-passes-between-the-businesses"></a>

### What passes between the businesses

The following are candidate information groups to research, **not proposed database columns or universal mandatory document contents**. Each transfer requires the applicable authority, relevant scope and correct patient/version; delivery channels and actual organisational arrangements remain to verify.

| Connection | Relevant information that may be shared | Who authors/maintains the source; what the receiver maintains | Separate completion evidence |
|---|---|---|---|
| Patient/reception → clinic or hospital | Necessary registration/contact details, local references, appointment/admission request and any appropriately supplied prior documents | Each organisation maintains its own registration history; patient-supplied statements/uploads remain attributable. A correction at one site is not an automatic overwrite everywhere. | Person matched, administrative request accepted and actual arrival/admission are different. [Patient concepts](../domains/patient-access/registration/entities/patient.md). |
| Clinic/hospital → laboratory | Selected test request, requesting doctor/organisation, patient/local reference and relevant authorised context; the lab adds its own order/sample references | Requesting clinician/source maintains the issued request; receiving lab maintains acceptance, collection, sample handling and resulting report history. | Sent request is not an accepted test, received sample or issued report. [Laboratory source fields](../domains/diagnostics/laboratory/entities/lab-report.md); [collection-centre handoffs](../domains/diagnostics/laboratory/independent-collection-centre-candidates.md#candidate-handoffs-and-exact-receiving-gaps). |
| Laboratory → patient and authorised clinical team | Released report, issuing laboratory, authorisation/signatory information, report/date/version and relevant source/order references | Laboratory maintains its issued report and amendments. Receiving team keeps an attributable copy and authors its own interpretation or next instructions. | Report released, delivered, opened and clinically reviewed remain separate. [Release evidence](../domains/diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence). |
| Clinic/hospital → pharmacy; pharmacy → patient/authorised care team | Issued prescription and relevant authorised patient/medicine context; separately the actual supply, quantity/partial supply and invoice where applicable | Prescriber/source maintains the prescription; dispensing business maintains its actual supply/return/invoice history. | Prescribed, supplied, administered and reported as taken are different facts. No permission to substitute treatment is inferred. [Prescription and supply](../domains/pharmacy/dispensing/entities/prescription-and-dispensing.md). |
| Clinic → hospital or another clinic | Referral, reason for referral, selected consultation notes/reports and relevant current instructions | Sending organisation maintains its referral and records; receiving organisation maintains its acceptance, local OPD attendance/IPD stay and its own clinical entries. | Referral sent is not acceptance, arrival or accepted responsibility. [Referral/receipt owner](referrals-and-transfer/entities/referral-and-receiving-acceptance.md). Its saved historical specimen is not a universal current adult form. |
| Hospital → home care or follow-up clinic | Relevant issued discharge summary, authorised instructions, referral/service request, selected reports and responsible contact information | Hospital maintains the discharge record and amendments. Receiving professionals/organisation maintain accepted service, assessment, assignment and subsequent care entries under their actual arrangement. | Discharge papers issued is not home-care acceptance, first attendance or confirmed follow-up. [Summary/version](../domains/hospital-care/discharge/entities/summary-departure-and-bed-readiness.md); [home-care acceptance](../domains/clinical-care/home-care/entities/referral-acceptance-and-attendance.md). |
| Home care → responsible clinic/hospital/doctor | Attributable service/progress entries, observations, handover, outstanding clarification and appropriately authorised supporting documents | The author and relevant care-record custodian retain their source entries; receiving clinical team maintains its review and any new instructions. An agency, independent professional and referral facilitator need not have identical custody. | Update sent is not read, acknowledged or acted upon. Actual care-plan/shift-form and redistribution evidence remain incomplete. [Independent home-care gaps](../domains/clinical-care/home-care/paid-independent-home-care-candidates.md#candidate-relationships-and-receiving-gaps). |
| Each business → patient or authorised payer/accounting recipient | Its own estimate/bill/receipt, payment/refund record and purpose-appropriate supporting evidence | Issuing business maintains its financial records; payer/accounting recipient maintains its own receipt, assessment and settlement evidence. | One patient journey does not establish one bill, balance, claim, creditor or posting authority. [Receipt/allocation owner](../domains/finance/self-pay/entities/receipt-allocation-and-refund.md). |

<a id="who-maintains-what"></a>

### Who maintains what

**Research interpretation:** separate the person who wrote a record, the person who clinically authorised it, the organisation/professional responsible for maintaining its source, the software host, and a recipient holding a copy. These may be different parties. Maintaining a source here means documentary responsibility; it is not a universal legal ownership or data-controller determination.

A recipient should be able to distinguish an institution-issued original/version, a received copy, a patient-uploaded scan and a locally written review. If a lab corrects a report, the new version and its relationship to the earlier report matter; silently replacing the receiving doctor's historical note would lose evidence. Notification, actual receipt and review of a correction are separate research needs. Patient-reported medicines and a doctor's current instructions also need their source/date retained; there is no evidence for a single automatically authoritative medicine list across these businesses.

Existing source owners distinguish [clinical authorship/access](../platform/access/evidence/README.md#published-authority-boundaries), [requester authority and source custody](../platform/records/entities/release-authority-custody-and-hold.md), and [sharing evidence stages](../platform/records/abdm-consent-request-trace.md#record-mappings-and-separate-evidence-stages). Hosting software, paying a bill or belonging to the same brand does not by itself establish clinical authorship, release authority or permission to see all records.

<a id="who-may-need-access-for-which-work"></a>

### Who may need access for which work

**Candidate purpose boundaries, not grants or a legal determination.** For each use, research the identifiable user, organisation/site, actual assignment or relationship, purpose, records/versions, period and applicable authority. A job title alone cannot answer access. Read, create, amend, sign, approve release, export and onward share are separate actions.

| People | Information relevant to their work to investigate | Boundary to retain |
|---|---|---|
| Reception/admission staff | Patient matching, contact/booking/arrival and necessary administrative/payment information | Reception access does not automatically include the complete clinical history. |
| Treating doctors and assigned nurses | Relevant authorised care history, reports, current instructions and their own care entries | Actual care relationship, clinical scope, assignment and sign-off differ; another site or past assignment does not settle access. |
| Laboratory staff and authorised report signatories | Relevant request/context, sample work and report history | Collection, technical work and report authorisation need not confer the same actions. |
| Pharmacist/pharmacy staff | Necessary prescription, patient and supply/stock/billing information for assigned duties | Stock/cashier work does not establish clinical authority or full chart access. |
| Assigned home-care professionals | Relevant accepted service/instructions, handover and patient information needed for their duties | Nurse, doctor, attendant, coordinator and independent contractor cannot be assumed interchangeable. |
| Billing/claims/accounts teams | Financial records and the specifically authorised supporting evidence needed for their task | Billing responsibility is not permission to alter clinical documents or access unrelated care history. |
| Owner/management | Appropriately scoped operational/financial reports; patient detail only for an established authorised purpose | Prefer suitable aggregates for management questions; an ownership title is not a universal patient-record grant. |
| Patient and appropriately authorised representative | Applicable patient copies, released documents, bills and scoped sharing choices | Identity and representative authority need separate verification. Shared phone, relationship, fee payment or account possession is not blanket access. Minors/incapacity and changing representatives remain open. |
| Software/vendor/support team | Explicitly authorised support/hosting work with appropriate scope and accountability | Technical access capability or a support account is not routine permission to read, export or disclose clinical records. |

The published institutional evidence is source-specific, and ABDM exchange rules are not a complete internal hospital permissions policy. Emergency access, public-health reporting, court/statutory requests, research use and other exceptional purposes need their own applicable authority; no bypass or universal consent rule for every Indian disclosure is settled here. [Saved privacy commencement and interpretation limits](../platform/records/release-form-trace.md#timing-sources-and-interpretive-limits) remain in force rather than a new general legal opinion.

<a id="how-the-applications-can-connect-at-a-research-level"></a>

### How the applications can connect at a research level

| Setting | Connection to investigate | What it does not establish |
|---|---|---|
| Departments of the same organisation | Authorised internal requests, records and departmental workspaces, potentially within one product | Every employee can see or change every department's record. |
| Independent businesses using the same software supplier | Explicit cross-organisation sharing with origin, recipient and authority preserved | A common vendor/login infrastructure creates a shared clinical organisation or blanket record access. |
| Businesses using different software | Permitted document exchange, patient-held copies or supported standards-based exchange; maintain source/reference/version and actual receipt | Every sender/receiver supports a live connection, the copies match, or care responsibility transfers automatically. |
| Patient portal or personal-health-record application | A patient-facing view of appropriately linked/available records and permitted sharing | The patient app replaces departmental software, source records, local references, all billing or assisted access. |

The [5August2025 MoHFW statement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2152537) describes ABDM health-record exchange between intended stakeholders after patient consent, distinguishes HIE-CM record exchange from UHI health-service interoperability, and describes sandbox/security validation. It is a government programme statement, not proof of any business's deployed connectivity or blanket rules for all other disclosure contexts. The [4April2024 official explainer](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2017129&lang=2&reg=48) describes records remaining with their originating organisations in the federated model. Its older portal instructions are not adopted as current operating instructions.

The inspected [NRCeS permanent6.5.0 profile list](https://nrces.in/ndhm/fhir/r4/6.5.0/profiles.html) separately describes consultation, prescription, diagnostic report, discharge summary, patient-uploaded historical documents and invoices. These are evidence of different exchange-document purposes, not our database design or universal mandatory fields. Selected prescription, discharge-summary, OP-consultation and lab-report profile introduction/key-element portions were read, not the entire conformance package or example payloads. The existing [edition/status conflict](../platform/records/abdm-identity-registry-and-sharing-candidates.md#source-editions-status-and-inspected-locators) remains unresolved; no claim of latest-version conformance is made. A home-care-specific completed exchange or retail supply exchange was not inspected in this pass; that is an evidence gap, not proof that no relevant standard exists.

ABHA identity/linking does not itself grant another organisation access. A local patient reference, OPD attendance/IPD stay, lab order/sample reference, document reference and invoice reference identify different things. HFR/HPR registry identifiers do not prove individual clinical assignment or licence scope. Matching the right person remains separate from authorising a particular recipient to access a particular record.

Clinical records, service discovery/booking and insurance claims/payment exchange should remain separate research paths. [NHCX source boundaries](../domains/finance/private-insurance/README.md#nhcx-exchange-and-claim-evidence-boundaries) cover claims messages, not proof of care acceptance, whole-chart access or actual funds. A clinical sharing permission does not automatically establish payer, employer, marketing or other secondary-purpose access.

<a id="failures-and-open-questions-retained-for-later-decisions"></a>

### Failures and open questions retained for later decisions

- **Wrong person or mixed identifiers:** a shared phone/name is insufficient evidence of a match; exact source references, disputed matches and correction responsibilities remain to research. No universal merge rule selected.
- **Unreceived or unread records:** request, scoped consent/authority, dispatch, technical receipt, authorised viewing, clinical review and accepted next work need separate evidence. Saved [ABDM trace](../platform/records/abdm-consent-request-trace.md) already distinguishes these stages; no new status engine is specified.
- **Changed or conflicting information:** source amendment/version, author/approval, recipient notification and review need traceability; a withdrawn prescription/report and its clinical implications cannot be settled by an app silently overwriting copies.
- **Expired/revoked sharing:** requested record-date range, access-validity period, downstream-use authority and retention are different. Withdrawal does not demonstrate that every downloaded/printed copy or original has been erased. Applicable duties/retention and exceptional access remain open, without universal time limits.
- **Unclear responsibility:** receiving a summary/report is not acceptance of care, treatment instructions, a service order or payment liability. Named receiving work, acknowledgement and clinical review are not verified by source-field mappings alone.
- **Devices and helpers:** shared phones, assisted counters, language/accessibility, offline copies, proxy change and lost-device exposure need task-specific research. No mandatory mobile app, ABHA requirement or automatic family access selected.
- **Coverage gaps:** actual cross-business sample journeys, validated access changes/removal, home-care form contents, closed-loop amendment delivery, live vendor compatibility, local adoption/cost/burden and care/financial outcomes remain unverified. Keep these open; staff feedback is later, after something is built.

**Evidence boundary:** two preflight-reviewed discovery query objects executed once: ABDM source/consent roles (official ABDM/PIB domains) and NRCeS clinical-document profiles. Read official PIB2025 statement and2024 explainer plus selected pinned6.5.0 profiles. The HIP/HIU guideline original returned403 this turn; only previously saved18November inspection and its dated24October2022 scope are reused, not a fresh original inspection or latest-law claim. No account, ABHA creation/linking, consent action, private record, installation, integration, care request, treatment recommendation, clinical data payload, new field/schema/API or implementation. All37AI hypotheses remain untested.


Research follow-through20November2026: [detailed clinic → outside lab/pharmacy → follow-up journey](detailed-clinic-laboratory-pharmacy-and-follow-up-journey.md#detailed-clinic-laboratory-pharmacy-and-follow-up-journey) composes ordinary work, field-owner mappings, exceptions, candidate access/software boundaries and existing AI hypotheses. It is fictional/source-linked, not an observed joined route or product design; detailed hospital/home-care extension remains later research.
