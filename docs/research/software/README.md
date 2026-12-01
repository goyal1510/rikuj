# Software

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="software-selection-rollout-and-adoption"></a>

# Software selection, rollout and adoption

Operational entity synthesis: [Software evaluation/rollout/adoption](entities/evaluation-rollout-and-adoption.md); [entity index](../../domains/catalogue.md#operational-entity-group).

Candidate inventory and evidence/cost comparison accepted, 17 November 2026. The [project-credentials trace and first-tranche closeout](project-credentials-trace.md) are accepted at their stated evidence level. The [first consumables procurement tranche](../../domains/support-operations/procurement/issue-payment-closeout.md#first-procurement-consumables-tranche-closeout) is accepted with independent stock/payment balances retained. The initial research studies **how a facility chooses, pays for, changes and actually uses software**; the later explicitly authorised pre-development sections below add proposed application/navigation design without selecting a customer target. Buying an HMS, installing it, accepting contractual deliverables and staff routinely completing work are different outcomes.

<a id="settings-and-evidence-limits"></a>

## Settings and evidence limits

**Public:** JIPMER, Puducherry. Its **19 June 2023 EOI HISM/JIPMER/PY/2023**, associated **28 June 2023 corrigendum**, and **31 December 2025 rollout announcement** provide original procurement/transition evidence. They do not establish that the EOI resulted in the announced supplier arrangement. No award, signed contract, final scope, paid amount or completed acceptance was verified.

**Non-government rural comparison:** Jan Swasthya Sahyog (JSS), Ganiyari/Bilaspur, Chhattisgarh, a nonprofit hospital/community programme. Its own **2019–2020 annual report**, rather than only an implementer's website, describes Bahmni use, ongoing customization and an upgrade still planned after product release. This is direct institutional self-report, not an independent outcome audit or current operation check. JSS is **not a solo clinic**; its co-development partnership and resources cannot be assumed available to a small commercial practice. See [evidence comparisons and costs](evidence-comparison.md) for exact sources/pages, historical context and vendor limits.

The contrast is a large public procurement/rollout versus documented rural nonprofit use and change, **not a matched before/after test or comparative ranking of products**. No current JSS contract/budget or small-clinic switch record was verified. That gap remains visible rather than replaced with a sales testimonial.

<a id="candidate-inventory-decisions-parties-and-records"></a>

## Candidate inventory: decisions, parties and records

Candidates are distinctions for review, not database entities or detailed fields. Each row names the evidence foothold and the additional record needed; an absent record is not an assumed practice.

| Decision / candidate | Published foothold | People, evidence and unresolved boundary |
|---|---|---|
| Need/problem discovery | JIPMER EOI p. 4 says an HIMS was already in clinical use and improvement sought. JSS report PDF pp. 45–46/printed pp. 34–35 describes continuing use/customizations. | Facility sponsor, department users, IT and management need a problem statement and observed task baseline. A feature request is not demonstrated user need or savings. Identify who suffers delays/errors and who can authorize change. |
| Workflow and requirements | EOI ToR pp. 4–8 lists functional areas, including registration, scheduling, clinical departments and back-office work. JSS distinguishes templates/reports and billing/inventory change. | User/service owner and analysts need current workflow, requirements and exclusions, including paper work and exceptions. Listed module is not an adopted workflow. Confirm whose requirements were heard and who approves changes. |
| Budget and evaluation authority | EOI pp. 9–11 specifies qualification/scoring; p. 8 anticipates later technical/commercial proposals. | Sponsor, procurement/evaluation committee, Finance and competent signatory are distinct. Bidder turnover/prior-project value is **not JIPMER's budget or price**. Present approval/delegation, affordability and actual evaluation minutes remain unknown. |
| Vendor, product, implementer and licence | EOI seeks eligible agency; later PIB release names e-Sushrut/C-DAC. JSS names co-development with Thoughtworks and open-source Bahmni. | Product name, contracting organization, hosting/support party and authorized reseller/implementer differ. Need executed agreement, exact version, licence/subscription scope and ownership of configuration/data. Open source does not mean zero implementation/runtime/support cost. |
| Costs and commercial scope | EOI p. 8 specifies proposed development/operation periods, not contract price. Public vendor rate card is separately labelled in the comparison page. | Buyer/Finance needs licence, implementation, migration, integrations, hardware/connectivity, hosting, training/backfill, support, upgrades, messages/storage, taxes and exit costs. Published monthly unit is not total cost or proof of what a facility paid. |
| Modules, interfaces and service boundary | EOI pp. 4–8 requests functional/integration scope; JSS report PDF p. 45 describes linked records/lab/reporting/billing/inventory. | Department owners, IT and implementer need signed scope and interface responsibility/test evidence. ABHA linkage, laboratory exchange or billing capability on a list is not verified interoperability, matching or local deployment. Do not assume software replaces every register. |
| Data inventory, source custody and export | Product FAQ describes migration as export/import; this is guidance, not evidence of a particular JSS/JIPMER migration. | Records custodian, department owners and migration lead need source-system/register inventory, export permission, period/format/attachments, provenance and controlled copies. Vendor export file is not a verified complete or usable dataset. |
| Migration validation and identity | No signed local migration reconciliation verified. | Clinical/records users validate sample content and attribution; Finance validates open billing states; IT/implementer verifies technical transfer. Need counts plus issuer-scoped identity/visit links, attachments, timestamps, failed items and sign-off. A matching count cannot prove correct person, completeness or clinical validity. |
| Accounts, roles and access | EOI contains operational roles; no operative end-user access matrix verified. Vendor role claims remain claims. | Facility authorizer, HR/service owner and administrator need named role approvals, training access versus production, leavers/revocation and review evidence. Purchasing a seat is not authority to view/change every record; shared login is not verified adoption. |
| Configuration and change | JSS PDF p. 46 reports extra templates/reports and continued customization. | Clinical/administrative owners approve content/workflow; IT/implementer records version/change/test evidence. A configured template is not user acceptance or proof it suits every department/language. |
| Training and task competence | EOI p. 10 scores change-management/capacity-building experience and expert roles; PIB announces transition support. | Trainers, supervisors and actual users need attendance, task-based practice/assessment, shift coverage, job aids and support. Attending training or logging in is not the ability to finish an authorized task accurately. |
| Pilot and acceptance | No completed pilot, UAT, acceptance certificate or rejected-deliverable record verified. | Facility acceptance authority and representative users need test cases, defect disposition, agreed criteria and dated sign-off. Supplier demonstration, selection and contract acceptance do not prove operational readiness. |
| Phased rollout and paper coexistence | PIB announces institute-wide change effective 1 January 2026; JSS separates a released upgrade from planned local implementation. | Rollout lead and department managers need dates, enabled scope, shifts/users and unresolved defects. Define which record is authoritative during parallel paper/software work and who reconciles later entries. No local phase schedule verified. |
| Downtime and manual fallback | PIB acknowledges possible transition adjustments/delays; no executed local downtime procedure verified. | Service/IT owner, records staff and shift supervisor need authorized fallback, recovery and reconciliation exercise records. Do not infer downtime capability from cloud/on-premise labels or tell clinical staff how to triage. |
| Support incident and accountability | Bahmni FAQ describes implementation/support services; actual local tickets/SLA performance not inspected. | User reports task/impact; helpdesk tracks incident; clinical/department owner manages continuity; vendor/IT resolves within its authority. Need timestamps, workaround authorization, escalation, root cause, restore/retest and closure. A closed ticket is not necessarily restored user capability. |
| Upgrades and renewals | JSS reports an OpenERP 7→Odoo 10 change planned after the August 2019 release; EOI proposes long-running operation with SLA-linked payments. | Owner, vendor, users and Finance need compatibility/regression, retraining, backup/recovery, approval and renewal/price terms. A new version release is not a completed local upgrade; current versions remain unverified. |
| Exit, export or vendor switch | No signed local exit/export contract or completed switch record verified. | Facility/records owner needs access after termination, export scope/format/attachments, reconciliation, retention/deletion, cost, timing and alternate access. Data “ownership” language is not proof of an export that restores a usable patient/financial history. |
| AI discovery and adoption | Current EkaScribe vendor page offers documentation features; no local JIPMER/JSS AI adoption verified. | Buyer, clinician reviewer, privacy/records owner and Finance need intended use, evidence, source access, local language/task performance, review effort and runtime costs. An AI add-on is neither required for HMS adoption nor a replacement for record/authority checks. |

<a id="rural-and-smaller-facility-barriers"></a>

## Rural and smaller-facility barriers

JSS's report establishes a rural programme's active customization and a planned module upgrade; it does **not** quantify local power failure, internet quality, staff turnover, affordability or digital literacy. These are explicit investigation candidates, not findings attributed to JSS. Bahmni's implementation guidance calls for process/data/system and IT-skill assessment, which makes staff capability and support part of implementation rather than only installation.

The historical Sankara Nethralaya field study reports difficulties finding training time, data entry and unfamiliarity with computers (dated **2007–2008**, not today's prevalence). For a smaller clinic, seek direct evidence about owner-clinician versus front-desk decisions, leave/shift cover, language/input methods, devices, recurring cost, local assistance and reliable fallback. JSS's nonprofit co-development model and JIPMER's large-institution procurement criteria cannot be transplanted as a clinic buying checklist or normal budget. No unsupported claim that all rural staff resist software, or that cloud/open source removes these constraints, is made.

<a id="one-fictional-rollout-exception"></a>

## One fictional rollout exception

**FIC-SW-ROLLOUT-01**, an invented private clinic, is adopting registration and billing first. No named institution is claimed to have this incident. Assume approved users completed training attendance and a pilot, but the current export includes an old visit reference whose scanned attachment is missing. During an independently supervised task, the front-desk user cannot retrieve that visit's complete packet. Training completion and matching record counts did not establish successful migration or task competence.

The front-desk user logs the exact task/reference and missing attachment without creating a guessed duplicate. Records custodian checks authorized source inventory/export and issuer-scoped association; migration lead/vendor checks failed items and version; department owner determines what administrative work may continue under the approved fallback; clinician makes any clinical-information decision outside this research. Supervisor records competence/support need separately from vendor defect. Rollout/acceptance authority decides whether the affected workflow stays in pilot, is deferred or can resume; IT cannot silently certify clinical completeness.

For illustration only, assume an approved paper continuity record is used for the affected administrative task. Its owner records which original is authoritative and who later reconciles it; paper plus software entries are not two encounters or two charges. Separate records are needed for incident, authorized fallback, corrected export/attachment validation, user retest and acceptance decision. A vendor ticket saying “fixed” is not those five proofs. Final outcome remains **pending validated attachment and task retest**, with no safety or identity match inferred from paperwork. No operational recommendation is given to a real clinic.

<a id="comparing-ordinary-work-and-ai-claims"></a>

## Comparing ordinary work and AI claims

[Published original evaluations](measured-ai-evidence.md) compare Indian mixed-language speech, a separate Singapore staff workflow and conventional Indian outpatient forecasting. Local hypotheses remain U; vendor claims, benchmarks and measured workflow effects stay separate.

Research navigation: [AI and automation opportunities](../ai-and-product-hypotheses.md#software-evaluation-and-vendor-claims).

First compare ordinary staff observation, existing reports, task checklist, searchable records and deterministic migration/reference checks. Define task completion, missing/wrongly attributed information, duplicate/rework rate, active time, waiting, support load and total cost **before** evaluating AI. Candidate benefit must survive clinician/authorized staff review time, corrections and fallback work; neither typed-note speed nor a supplier testimonial establishes net benefit.

A narrow hypothesis is source-linked review assistance for an authorized synthetic migration/rollout packet: locate missing attachments, ambiguous references or unmatched task evidence and show the original source. It must not infer identity, clinical facts, permission, acceptance or task competence. Compare manual/checklist and simple rule matching with AI-plus-review on identical synthetic cases; count missed gaps, false alerts, wrong person/visit/version attribution, unsupported completions, correction effort and review minutes. No test/benefit result collected. Clinical scribe claims need a separate clinician-led evaluation of omissions, negation/speaker attribution, language/accent, factual errors and corrected-document time; this inventory gives no diagnosis/prescribing/triage advice.

Cost owner matters: record who pays supplier subscription, AI/runtime/API allowance/overages, hosting/integration, human review, staff backfill and incident/rework time. Published vendor pricing below does not establish who reimburses these at a named facility. Do not label self-hosted/open-source AI free or assume a scribe's advertised unlimited notes includes every integration/model/review cost.

<a id="recommended-first-artifact-and-review-checkpoint"></a>

## Recommended first artifact and review checkpoint

Recommend **JIPMER EOI Annexure II, “Format for Submission of Project Credentials,” PDF p. 15**, read with **evaluation/qualification pp. 9–11** and the **28 June 2023 corrigendum p. 1**, as the first bounded evaluation-artifact trace. It is an actual blank that separates agency claims, client evidence, prior project scope/value/status and dates, and can test the distinction between bidder experience and this hospital's needs/price. Read in visual order after review; do not design the architecture the form requests or contact its client references. It is not a software contract, UAT or adoption record.

Next later evidence should bridge evaluation to scope/acceptance and observed user work, not simply another feature catalogue. Missing award/contract and local rollout/migration/incident/exit records remain open. See [evidence/cost comparisons](evidence-comparison.md), [staff questions](../deferred-field-validation.md#software-selection-rollout-and-adoption) and [source register](../sources.md#software-selection-rollout-and-adoption-evidence). The candidate checkpoint is accepted; the [subsequent trace](project-credentials-trace.md) is ready for review. No signup, vendor contact, deployment, prototype, product target, implementation, commit or push.

<a id="first-software-adoption-tranche"></a>

## First software-adoption tranche

[Closeout](project-credentials-trace.md#first-software-adoption-tranche-closeout) is accepted at public-document research evidence level. Current local operation, EOI-to-award, migration/acceptance and commercial gaps remain open. See [remaining coverage and next scope](../history/research-log.md#research-ordering-history); the [housekeeping workforce candidate inventory](../../domains/support-operations/workforce/README.md) is now ready for review.

<a id="buyer-record-check-after-the-first-tranche"></a>

## Buyer-record check after the first tranche

[Cycle item 8](evidence-comparison.md#bounded-buyer-record-check-and-cycle-item-8) now returns for review. Scoped JIPMER institutional use self-report and one CAG audited deployment gap added; no complete linked award/acceptance/use/payment chain. JSS newer-report review status corrected, with planned upgrade outcome still unresolved. Optional buyer leads stop before award. No new entity, vendor pricing or AI assessment.

<a id="mmcsamt-downtime-lead-check"></a>

## MMC/SAMT downtime lead check

[One owning candidate outcome](mmc-opd-downtime-candidates.md) distinguishes backup/retrieval/access/review policy from the missing temporary-record, reconciliation and restored-use procedure/blank. MMC three-artifact outcome accepted; separately authorised finite NIC four-search follow-up accepted in the same owner, including malformed-query/incomplete-access limits. No suitable operating artifact obtained or detailed trace begun; all37 U unchanged.

<a id="small-facility-digital-readiness-report-candidate"></a>

## Small facility digital readiness report candidate

[One accepted bounded Sattva2022 field-report review](small-facility-digital-readiness-report.md) owns Karnataka45-response/15-interview methods and claimed private-facility software/hybrid/switching/support experiences, chart-base and advocacy limits. No observed purchasing/invoice/accepted service or current/general prevalence; accepted only as historical ARTIST/Karnataka respondent reports and consultancy interpretation, not actual verified buying/use or value. No deeper trace/comparator now.

<a id="patient-and-family-channel-use-empirical-discovery-access-outcome"></a>

## Patient and family channel-use empirical discovery access outcome

**20November2026 — access outcome only, no adopted study findings.** To distinguish public app capabilities from actual Indian patient/family use, the existing research chat ran exactly two root-preflighted query objects once: `India personal health records patient family shared phone qualitative study` and `India patient portal caregiver mobile records access primary study`, each with domains `pmc.ncbi.nlm.nih.gov`,`pubmed.ncbi.nlm.nih.gov`,`jmir.org`. No site tokens/extra queries. Saved study families, including TARA/women-EMR, Holloway2020, the outpatient-paper study and six-clinic NCD work, were excluded from repeat review.

One newly identified metadata candidate: *Electronic Health Records and Information Portability: A Pilot Study in a Rural Primary Healthcare Center in India*, search-surfaced2014/PMC4142510, no prior saved literal match. [Attempted primary full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4142510/) returned only a browser-check/reCAPTCHA page to the research chat. No challenge/redirect interaction, other host, DOI/copy hunt, direct retry or second family. One original open; second-open allowance unused. Root did not independently reopen it.

**Zero substantive full study pages/tables were inspected.** No method/sample/denominator, field dates, results, actual mobile/family workflow, adoption or benefits are adopted from title/abstract/search metadata. This is neither a negative study result nor evidence that these workflows lack published research. Patient/family use, shared-device/assisted access, language and changed-representative questions remain Open. This specific source/attempt is parked, not a fresh lead for another retry. No new hypothesis or local validation; all37AI U. No participant quote/name/medical value/individual record, account/contact/implementation or Git work. Staff feedback stays after build.

<a id="c-dac-mobile-consultation-proposal-and-access-evidence-limit"></a>

## C-DAC mobile consultation proposal and access evidence limit

**20 November 2026.** One query, `eSushrut patient portal laboratory report download mobile registration`, restricted to `cdac.in`, led to one original read: [C-DAC m-Consultation blog](https://www.cdac.in/index.aspx?id=blog_ni_m-Consultation). Peer and root read its public HTML. It describes a proposed COVID-era feature, not verified current operational help; substantive publication/revision date remains unestablished.

The proposal separates patient requests from health-worker-assisted requests and refers to local registration context. This distinguishes the person seeking care from the person initiating contact; it does not establish representative authority or a home-care business relationship. Its proposed prescription storage is not evidence of patient retrieval, recipient access or subsequent review. No inspected screens/forms or actual-use results establish cross-business record delivery, language/shared-phone handling or dependent access. Its local CR label is not equated with AIIMS transfer references, UHID or ABHA. Clinical and speech-recognition claims are not adopted.

The specific mobile-record-retrieval gap stays Open. This one-query/one-original pass is complete without follow-up links, retries, another family or a new field trace. No current deployment, benefit, permission model, app count or implementation is inferred. All37 AI hypotheses remain U; staff feedback stays after build.

<a id="outsourced-imaging-reporting-boundary"></a>

## Outsourced imaging reporting boundary

The [imaging-owned NHM comparator](../../domains/diagnostics/imaging/README.md#public-acquisition-and-outsourced-reporting-arrangement-comparator) adds one source-described arrangement where acquisition facility, reporting organisation, specialist and reporting location differ. This illustrates why a shared service does not imply a single employer, record custodian or application boundary. Exact source scope and unresolved access/report-return questions remain in that owner; no software split or current operation is inferred.

<a id="u-win-citizen-child-linkage-and-output-distinction"></a>

## U-WIN citizen child linkage and output distinction

**20 November 2026 — public manual, not a live account test.** [U-WIN citizen registration/appointment manual](https://uwindashboard.mohfw.gov.in/assets/pdf/Self_Registration_Module_U-WIN_SOP_v2_Apr_2024-1.pdf), PDF2 and12, describes mobile-account beneficiaries, selection of a registered mother/father/guardian when adding a child, and a separately stated relationship. The partial illustrated forms show Member Type, Mother/Father/Guardian, Full Name (As per Aadhaar), Date of Birth, Gender and Photo ID prompts; this is not a complete registration field inventory or a universal identity requirement.

PDF2 distinguishes booking published sessions/generating appointment slips from a downloadable vaccination acknowledgement. Its overview describes administered/due information but does not demonstrate staff recording, validation or certificate fields. PDF12 describes photo-ID checking at the appointment without showing a completed verification.

**Mapping limits:** mobile-account context, selected adult beneficiary, child beneficiary, declared relationship, booked service and generated copy are distinct. Selection does not prove phone ownership, legal representation, authorised proxy actions or current enforcement. Booking does not establish administration. Neither inspected page proves cross-centre record availability, edit rights, corrected relationships, actual download, receiving review, source-record custody or account access removal. Acknowledgement is the observed output term; no certificate trace is claimed.

**Inspection:** saved-dedupe followed by one official-domain query, one original read; cover and complete PDF2/12 inspected by peer, both substantive renders independently reviewed by root.21pages/2542244bytes, SHA256 `2a1297c1054d49a06fcc649a2421b0ec3ceb4c0e9dd5508b2e6442297cc88c9d`. Filename v2/Apr2024 is not an independently printed effective date or verified current edition. No illustrative personal values copied, portal/login/OTP or further pages followed. No clinical schedule, permission matrix, app count, implementation or AI hypothesis; all37U, staff after build.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Software lifecycle and AI evaluation; research only.** These **11 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../../domains/support-operations/working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Operational problem and affected users | Record the actual task and burden rather than assuming a product or application count. | Buyer, management, users, vendor, records custodian and evaluator |
| Candidate service, channel and integration boundary | Compare departmental, management and patient access purposes without choosing an app architecture. | Buyer, management, users, vendor, records custodian and evaluator |
| Supplier, terms, costs and scope period | Distinguish quote, contract, recurring costs and estimated migration or support effort. | Buyer, management, users, vendor, records custodian and evaluator |
| Rollout, training and accepted use | Separate installation, attendance at training and supported real use. | Buyer, management, users, vendor, records custodian and evaluator |
| Migration source, scope and reconciliation | Preserve source references, exceptions and acceptance evidence without implementing import logic. | Buyer, management, users, vendor, records custodian and evaluator |
| Export, exit and continuing access | Explain available copies, supported export and unresolved exit limitations. | Buyer, management, users, vendor, records custodian and evaluator |
| Automation or AI task and ordinary alternative | Compare a precise task with templates, lookup, deterministic checks or manual work. | Buyer, management, users, vendor, records custodian and evaluator |
| Evaluation, important errors and human review | Record relevant population, total reviewed effort, corrections and limitations; all37 local AI hypotheses remain U. | Buyer, management, users, vendor, records custodian and evaluator |
| Temporary interruption and fallback-work context | Explain affected site/service/channel, interruption period as known, separately authorised fallback source and responsible custodian; no downtime operating policy is chosen | Relevant service, software support and records custodian |
| Original capture and later entry context | Keep fallback/paper reference, original event/recorder and later transcription actor/time associated; do not convert entry time into event time | Original recording service and later recording function |
| Recovery comparison and remaining exceptions | Explain what was checked against already recorded patient/service/order/payment evidence, checked differences and unresolved duplicates or omissions; no automatic match, merge or posting rule | Relevant service, records and financial reviewers for their own facts |

**Practical-review addition —23 November 2026:** these three C concepts concern daily interrupted work and later re-entry, rather than a one-time migration or offline patient download. Acknowledging them does not prescribe offline software, a new app, automatic replay, an identification algorithm or staff authorisation. No fresh source was inspected. See [original-paper context](../../platform/records/README.md#practical-review-of-original-paper-and-later-entry) and the [two-setting exercise](../../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-review-one-small-clinic-and-one-hospital). Published feature claims and all37 untested AI hypotheses retain their earlier limits.

<a id="subsequent-field-approver-and-record-refinement"></a>

## Subsequent field approver and record refinement

**30 November 2026 — later explicit request.** The [authority owner](../../platform/access/field-access-review.md#field-level-authority-and-gap-refinement) now refines field profiles,20approval situations and34foundation/shared evidence contracts with13operational gap sets and24paper checks. The [exact clinical field overlay](../../platform/access/clinical-field-overlay.md#field-level-access-overlay-for-the-clinical-dictionary) partitions all437record-specific fields across68definitions plus22inherited group-field definitions and six common columns, using39documentary policy profiles. Dictionary fields/types/rules remain unchanged. No automatic permissions are generated from these labels.

Apply page/record/field/action/version/recipient rules together;190page mappings are not blanket grants over every listed bundle. Routine administrative capture, signed/source clinical revision, financial effect, approval, execution, outside claim and exact disclosed version remain distinct. The new contracts close the unexplained evidence/projection assumptions at proposed-design level, not every operational dictionary. Their conditional domain gates identify required refinement before the corresponding workflows.

**Current next work:** turn selected foundation/contact/actor/scope/authority contracts into exact logical records/types/requiredness/relationships in their existing owners; settle applicable domain policy and physical-design choices. No database/project/migration/application/hosting or automatic next phase is authorised. Current-law/actual staff authority is not asserted; staff feedback later and all37AI U.

## Extracted design reading path

These sections now have one canonical owner:

- [Audiences and boundaries](../../applications/audiences-and-boundaries.md)
- [Business comparison](../../applications/business-comparison.md)
- [Connected businesses](../../journeys/connected-businesses.md)
- [Patient and helper comparison](../../platform/records/patient-and-helper-comparison.md)
- [Pre development decisions](../../architecture/pre-development-decisions.md)
- [Navigation and page catalogue](../../applications/navigation-and-page-catalogue.md)
- [Access and personal work](../../applications/pages/access-and-personal-work.md)
- [Patients and contextual patient pages](../../applications/pages/patients-and-contextual-patient-pages.md)
- [Appointments and arrival](../../applications/pages/appointments-and-arrival.md)
- [Clinical care and specialist context](../../applications/pages/clinical-care-and-specialist-context.md)
- [Hospital care](../../applications/pages/hospital-care.md)
- [Laboratory and imaging](../../applications/pages/laboratory-and-imaging.md)
- [Pharmacy and stock purchasing](../../applications/pages/pharmacy-and-stock-purchasing.md)
- [Billing funding and accounts](../../applications/pages/billing-funding-and-accounts.md)
- [Home services](../../applications/pages/home-services.md)
- [Records coordination and document work](../../applications/pages/records-coordination-and-document-work.md)
- [People support and management](../../applications/pages/people-support-and-management.md)
- [Directories configuration and administration](../../applications/pages/directories-configuration-and-administration.md)
- [Conditional specialist destinations](../../applications/pages/conditional-specialist-destinations.md)
- [Patient and authorised helper surface](../../applications/pages/patient-and-authorised-helper-surface.md)
- [Conditional partner company and public surfaces](../../applications/pages/conditional-partner-company-and-public-surfaces.md)
- [Page action contracts](../../applications/page-action-contracts.md)
- [Page record mapping](../../applications/page-record-mapping.md)
- [Reporting and insights](../../applications/reporting-and-insights.md)
- [Reference and stack comparison](../../architecture/reference-and-stack-comparison.md)
- [Foundation contracts](../../architecture/foundation-contracts.md)
