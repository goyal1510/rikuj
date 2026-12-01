# Ai and product hypotheses

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ai-and-automation-opportunities-index"></a>

# AI and automation opportunities index

Research navigation, **18 November 2026**. These are existing task assessments and ordinary-control comparisons, **not a ranked product roadmap**. Follow the task link to its full assessment, source context and questions. Detailed reasoning and form tables stay in owning traces. [Entity index](../domains/catalogue.md) · [Research plan](method-and-earlier-plan.md) · [Evidence-quality review](coverage-review.md).

<a id="reading-evidence-and-status"></a>

## Reading evidence and status

**U = untested by us; all 37 local task hypotheses remain U.** Proposed measures are not results. [Published related-task evaluations](software/measured-ai-evidence.md#links-to-existing-hypotheses-ordinary-baselines-and-staff-unknowns) are accepted with source/local limits and remain separate from these statuses. Vendor claims and fictional examples are not local tests.

Each row links one owning assessment with its ordinary baseline, authorized human review boundary and proposed total correction/error measures. Source-supported fields, current local applicability, measured task performance and demand are different questions. [Current research state](coverage-review.md) · [Health AI guidance](sources.md#health-ai).

<a id="patient-and-care-document-handoffs"></a>

## Patient and care-document handoffs

Entity context: [reception, nursing, discharge and home-care paired homes](../domains/catalogue.md#care-handoff-and-records-entity-group) link task/record boundaries while keeping each assessment below in its existing trace. No new assessment or benefit claim added.

| Existing task/area assessment | Ordinary baseline | Human review/decision boundary | Source evidence and local applicability | Evaluation status and proposed burden/error measures |
|---|---|---|---|---|
| [Returning-patient reference reading](../domains/patient-access/registration/returning-walk-in.md#ai-assessment-for-reading-prior-records) | Manual read and issuer-appropriate exact search or ordinary search with available particulars. | Staff verify issuer/number and record association; no merge/correction decision. | [SDMH starting evidence](../domains/patient-access/registration/returning-walk-in.md#published-starting-point) plus PHC comparison; actual SDMH search interface unknown. | **U** — Verified-result/escalation time; wrong-record/issuer readings, missed known matches, ambiguity retained. |
| [OPD note drafting](../domains/clinical-care/consultation/field-trace.md#ai-assessment-for-source-linked-drafting) | Clinician template and lookup of original dated notes/reports. | Clinician verifies each fact/source and signs; no invented order or clinical decision. | Published OPD blank/RML procedure; not one observed local packet. | **U** — Review/correction time; omissions, wrong patient/version/date, unsupported statements. |
| [Lab request reading](../domains/diagnostics/laboratory/field-trace.md#ai-assessment-for-source-linked-reading) | Scoped required-field checks, manual order lookup, verified structured transfer where available. | Intake/sending staff resolve identity/order conflicts; authorised receiver decides intake. | SJH 2020 v1.0 blank with elapsed validity; DDU/Rajasthan comparators separate. | **U** — Time to verified disposition; wrong patient/issuer/test readings, missed conflicts and ambiguous cases. |
| [Specimen-reference reading](../domains/diagnostics/laboratory/sample-handoff.md#barcode-and-rule-checks-before-ai) | Manual read; issuer-aware exact label/requisition/batch or barcode check. | Receiver verifies physical-sample association and disposition. | Published sample-handling instructions and ICMR rejection specimen; no observed local AI use. | **U** — Review time; missed mismatches, false alerts, unresolved cases correctly retained. |
| [Report delivery/version reconciliation](../domains/diagnostics/laboratory/report-release.md#ai-assessment-for-reconciling-delivery-records) | Exact report/version/recipient checks; structured status transfer. | Staff verify original/released version; lab/treating teams retain authorisation and clinical action. | [ICMR GCLP 2021 blank](../domains/diagnostics/laboratory/report-release.md#icmr-reporting-form-in-visual-order) and separate delivery instructions; actual receipt/error rates unknown. | **U** — Verification time; wrong version/recipient, false delivery confirmation. |
| [Pharmacy issue-mark reading](../domains/pharmacy/dispensing/dispensing-trace.md#exact-checks-before-ai) | Manual read/lookup; scoped prescription-line/pack reference and quantity rules. | Authorised staff resolve line/item/quantity and previous supply; no dispensing decision delegated. | ESIC published dispensing procedure and separate records; actual issue/receipt remains unverified. | **U** — Review effort; wrong line/item/quantity association, uncertain marks and disputed prior issue. |
| [Bed-allotment slip reading](../domains/hospital-care/admission/allotment-slip.md#rules-and-ai-assessment) | Manual read, missing-entry/date checks and authoritative exact lookup. | Office verifies original/reference; entitlement, cutoff and room availability remain human decisions. | AIIMS Mangalagiri allotment specimen; current local validity/application unresolved. | **U** — Review time; mistaken CR/room/date readings, ambiguity correctly flagged. |
| [Ward-receipt assessment transcription](../domains/hospital-care/admission/ward-receipt.md#rules-checklists-and-an-ai-hypothesis) | Receiving checklist and exact IPD-admission/destination/time comparisons. | Nursing staff verify original; no undocumented arrival, responsibility or acceptance inferred. | Safdarjung assessment blank; separate AIIMS receiving procedure, not joined actual care. | **U** — Review time; wrong identifier links, conflated timestamps, uncertainty retained. |
| [Shift pending-item draft](../domains/hospital-care/nursing/endorsement-trace.md#checklist-and-ai-assessment) | Approved handover checklist plus exact reference/version checks. | Nurse verifies every association/completion; no clinical ownership assigned by AI. | RML policy/AIIMS comparison; matching approved local blank not found. | **U** — Preparation/review effort; omitted pending items, wrong patient/version, unsupported completion. |
| [Discharge-summary draft](../domains/hospital-care/discharge/summary-trace.md#template-baseline-and-source-linked-ai-draft) | Approved local template/checklist and ordinary identifier/version/enclosure checks. | Author checks each source statement and approves; clinical/release decisions remain with authorised staff. | RML Annexure 21/procedure and separate AIIMS evidence; current local checklist unverified. | **U** — Total verification/correction time; omissions, wrong patient/date/version, unsupported content. |
| [Referral packet summary/check](../journeys/referrals-and-transfer/referral-slip-trace.md#ordinary-baseline-and-one-ai-hypothesis) | Authorised directory, contact log and checked packet checklist. | Clinical/records/recipient roles verify content, authority and actual receipt/acceptance. | MoHFW referral specimen and separate published transfer procedure; local directory/channel unknown. | **U** — Active review/correction time; missed/false omissions, wrong attribution, invented accepted/received states. |
| [Home-care administrative handover](../domains/clinical-care/home-care/referral-form-trace.md#structured-baseline-and-one-ai-reading-hypothesis) | Human intake/checklist, searchable text and exact reference/version/count checks. | Staff verify authority/service area; programme decides assessment, acceptance, team assignment and home-care attendance. | CanSupport public contact/referral form and programme statements; no attached clinical packet inspected. | **U** — Review/correction effort; role/episode/version errors, false acceptance/booking/arrival and missed items. |

<a id="money-and-supporting-packets"></a>

## Money and supporting packets

Entity context: [financial synthesis](../domains/catalogue.md#financial-entity-group) links [private policy/preauthorisation/claim](../domains/finance/private-insurance/entities/claim-and-settlement.md), [KASP entitlement](../domains/finance/public-schemes/entities/beneficiary-and-entitlement.md), [employer agreement/claim](../domains/finance/employer-arrangements/entities/agreement-entitlement-and-credit.md) and [receipt/allocation/refund](../domains/finance/self-pay/entities/receipt-allocation-and-refund.md). These are source-scoped research relationships; the assessments below remain untested/unmeasured, with no new opportunity, product model or authority to decide/pay.

| Existing task/area assessment | Ordinary baseline | Human review/decision boundary | Source evidence and local applicability | Evaluation status and proposed burden/error measures |
|---|---|---|---|---|
| [Refund-support reading](../domains/finance/self-pay/refund-form.md#rules-and-document-reading-ai-assessment) | Approved checklist/manual read; exact receipt/date/OPD-registration or IPD-admission references and arithmetic checks. | Staff verify entitlement, account-holder authority and settled evidence; no refund approval/payment. | Motherhood unversioned form inspected 17 Nov 2026; unit-specific process/checklist unverified. | **U** — Verification/correction time; wrong OPD-registration or IPD-admission/receipt, amount errors, missed reversal, false approval/payout. |
| [Collection/allocation reconciliation draft](../domains/finance/self-pay/collection-settlement.md#ordinary-control-and-narrow-ai-reading-hypothesis) | Compare bill/receipt applications, collection handover and remittance with ordinary matching. | Authorised staff verify records; no posting correction or clearance from a draft. | Goa CAG 2018–19 audit plus separate refund-form fields; current local registers/allocation unknown. | **U** — Total review/correction time; missed/wrong receipts, wrong admission, amount/date and false remittance/refund. |
| [Private preauthorisation packet check](../domains/finance/private-insurance/preauthorization-trace.md#human-reviewed-packet-check-hypothesis) | Manual checklist, deterministic fields/sums/version checks and verified structured transfer. | Humans verify clinical content, identity/signing authority and packet; no submit/cover/approval decision. | Dated HDFC ERGO generic specimen/Part C and selected policy; current accepted form unresolved. | **U** — Total verification/correction time; missed defects, false flags, wrong extraction, unsupported completeness. |
| [Private reimbursement attachment index](../domains/finance/private-insurance/reimbursement-trace.md#administrative-ai-comparison) | Manual checklist/spreadsheet, duplicate/reference/amount checks, verified structured transfer. | Staff verify identities/versions/recipient; no coding, deductions, signing or settlement. | HDFC ERGO Part A/B and selected terms; current acceptance and actual bank authority unverified. | **U** — Reviewer correction time; duplicate totals, wrong OPD-registration or IPD-admission/receipt, bill-versus-receipt and claimed-versus-paid errors. |
| [KASP registration-document reading](../domains/finance/public-schemes/registration-trace.md#validation-versus-document-reading-ai) | Source/list review, exact format/reference/duplicate checks and verified transfer. | Trained reviewer establishes identity/eligibility; no merge or exception authority inferred. | Dated Kerala beneficiary/registration screens and guidance; active local rule set/permissions need verification. | **U** — Correction/verification time; false matches/merges, missed mismatches, false rejection, source fidelity. |
| [KASP claim/query summary](../domains/finance/public-schemes/claim-settlement.md#narrow-ai-assessment) | Checklist, page/reference/amount reconciliation and verified claim/bank-allocation transfer. | Staff verify originals; no clinical amendment, deduction, bank change, submission or closure. | Kerala claim/query/settlement material; remittance, actual credit and allocation remain separate. | **U** — Reviewer correction time; missed defects, false completeness/payment, wrong IPD-admission/version/allocation. |
| [Employer bill/attachment reading](../domains/finance/employer-arrangements/form7a-trace.md#structured-baseline-and-narrowly-scoped-ai-check) | Employee/card/episode checks, attachment list, sums and duplicate checks. | Humans establish entitlement/certificate authority/deductions; no approval or credit inferred. | [SAC Form 7A source/version](../domains/finance/employer-arrangements/form7a-trace.md#source-identity-applicability-and-version-check), public-employer scope; current acceptance and actual credit unresolved. | **U** — Review/correction time; wrong patient/episode, duplicate expense, missed/false attachments, invented approval/credit. |

<a id="operations-evidence-and-governance"></a>

## Operations evidence and governance

Entity navigation: [reviewed operational homes](../domains/catalogue.md#operational-entity-group) cover procurement, equipment, nonclinical staffing, software evidence, safety actions and records disposition. Each assessment remains in its original trace; missing accepted work/readiness/closure evidence cannot be filled by a draft.

Related [records-release authority/custody/hold home](../platform/records/entities/release-authority-custody-and-hold.md) links source scope and missing permission/completion evidence; full release/retention assessments remain below in their original traces.

| Existing task/area assessment | Ordinary baseline | Human review/decision boundary | Source evidence and local applicability | Evaluation status and proposed burden/error measures |
|---|---|---|---|---|
| [Purchase-indent scan reading](../domains/support-operations/procurement/indent-trace.md#baseline-before-an-ai-reading-hypothesis) | Scoped item/PO/unit checks, verified conversions, arithmetic and order/accepted-receipt/invoice match. | Staff verify original specifications/payee; no invented code/conversion or payment decision. | AIIMS Bhubaneswar indent plus separate New Delhi procedure/audit; current local execution unverified. | **U** — Active review/corrections; missed/false mismatches, wrong item/unit attribution, invented conversions. |
| [Issue/invoice evidence reading](../domains/support-operations/procurement/issue-payment-closeout.md#ordinary-baseline-and-narrow-ai-hypothesis) | Checklist, exact order/accepted-receipt/invoice/issue refs, quantities and duplicates. | Human verifies current issue versus historical receipt; signatures do not fill missing quantities. | Actual issue/checklist specimens and published process; no completed stock/payment trail. | **U** — Review effort; omitted/misattributed facts, missed duplicates, false alerts, unsupported unit conversion. |
| [Return-to-duty evidence extraction](../domains/support-operations/workforce/return-duty-trace.md#ordinary-checks-before-ai) | Person/agency/site/leave/roster/attendance/service checklist and date/count checks. | Authorised staff decide return/cover/assignment; no performed work, wage or approval inferred. | Reviewed return/duty specimen and distinct employment/agency procedures; current adoption unverified. | **U** — Review/correction time; wrong worker/site/date, conflated approval/attendance, false completion and double count. |
| [Medical-record release packet check](../platform/records/release-form-trace.md#checklist-exact-record-lookup-and-bounded-ai-assessment) | Scope/authority checklist and hospital-scoped exact record lookup/version check. | Staff resolve identity/collector authority/release; AI cannot grant access. | Hinduja Mahim F590 and current instructions; no completed approval/collection record. | **U** — Verification/correction effort; wrong patient/episode/collector, false missing pages, wrong version or authority. |
| [Retention/hold document classification](../platform/records/retention-disposal-trace.md#inventory-and-rule-checks-versus-limited-ai-assistance) | Inventory/schedule-version/trigger/batch/hold reconciliation and ordinary date/reference checks. | Humans establish applicable rules and holds; no disposal/release clearance from age or silence. | ESIC Ludhiana proposal/notice and separate retention authorities; no completed authorised disposal evidence. | **U** — Review/correction time; missed holds, wrong record/date/class, false clearance, unresolved ambiguity. |
| [Equipment service-log reading](../domains/support-operations/equipment/service-report-trace.md#baseline-and-one-bounded-ai-hypothesis) | Exact asset/serial/WO/contract lookup, schedule/checklist and human reconciliation. | Authorised reviewer verifies entries; no fault diagnosis, fitness or return-to-service permission. | NHSRC Service Report blank and separate AIIMS tender; not executed service/readiness evidence. | **U** — Review/correction time; wrong asset/WO, missing/false attachments, invented times/status/permissions. |
| [Incident/follow-up narrative organisation](../domains/support-operations/incidents/incident-report-trace.md#structured-baseline-and-one-administrative-ai-hypothesis) | Structured prompts/checklist, exact references and reported-versus-investigated distinction. | Humans classify/investigate/assign/close; no severity, blame, access or scoring decisions. | DGHS first-edition blank; local adoption unknown; AIIMS stores/NQAS benchmark kept separate. | **U** — Review minutes/corrections; wrong person/fact, allegation promoted to finding, invented owner/effectiveness/closure. |

<a id="software-evaluation-and-vendor-claims"></a>

## Software evaluation and vendor claims

Related [software evaluation/adoption home](software/entities/evaluation-rollout-and-adoption.md) separates requested, accepted and actually used scope; the comparisons below remain unmeasured.

| Existing task/area assessment | Ordinary baseline | Human review/decision boundary | Source evidence and local applicability | Evaluation status and proposed burden/error measures |
|---|---|---|---|---|
| [Migration/rollout evidence review](software/README.md#comparing-ordinary-work-and-ai-claims) | Task checklist, existing reports/search and deterministic migration/reference checks. | Humans verify evidence, competence/acceptance and permissions; no inferred task completion. | Published buying/use evidence, not observed local rollout or measured tool need. | **U** — Review/rework/support time; missed gaps, false alerts, wrong person/OPD-consultation or IPD-admission/version, unsupported completion. |
| [Scribe capability and benefit evaluation](software/evidence-comparison.md#ai-discovery-capabilities-versus-benefit-and-who-pays) | Existing templates/dictation or ordinary checklist/rules for a defined task/version/language. | Clinician verifies facts and decisions; vendor output/claims do not supply approval or data permission. | Vendor feature/savings claims versus institutional use evidence; neither establishes local net benefit or payer. | **U** — Corrected-document/review minutes; omissions, speaker/negation/person errors, rework, support and full cost. |
| [Credentials/rollout proof reading](software/project-credentials-trace.md#jss-contrast-and-priceai-comparability) | Credential checklist, exact references/counts and ordinary task/evidence checks. | Evaluator verifies originals; no certification of eligibility/client proof/migration/competence/award. | JIPMER evaluation artifact and historical JSS self-report; supplier claims and current execution separate. | **U** — Total active review/rework minutes; missing facts, wrong attribution, false alerts; payer/runtime/support costs open. |

<a id="outsourced-waste-record-review"></a>

## Outsourced waste record review

| Owning task assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Collection-record reading and mismatch summary](../domains/support-operations/waste/annexure-ii-trace.md#baseline-and-one-human-reviewed-ai-hypothesis) | Structured duplicate records; exact HCF/date/vehicle/reference/period checks; category sums and counts versus kg; human original comparison. | Authorised reviewer checks every extracted value and evidence expectation; no automatic receipt, correction, permission, treatment or dispute decision. | CPCB 2025 visual blank and scoped guidance; AIIMS monthly contrast. Current local form/delegation/processing authority unverified. | **U** — Missed/false discrepancies, wrong links, decimal/unit/category errors, unsupported stage claims, total review/correction time and processing/support cost; no trial, savings or demand finding. |

<a id="imaging-paperwork-review"></a>

## Imaging paperwork review

| Owning assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Request/study/report reference and pending-paperwork summary](../domains/diagnostics/imaging/outpatient-workflow-trace.md#baseline-and-one-human-reviewed-ai-paperwork-hypothesis) | Exact issuer-scoped references, versions and expected artifacts; source-aware checklist and structured transfer/worklist checks. | Authorised human verifies originals/expectations; no image interpretation, consent/urgency decision, automatic correction, receipt/review or closure claim. | RML published X-ray process plus limited external-centre public access evidence; actual local forms and processing permission unverified. | **U** — Missed/false mismatches, wrong person/study/version joins, guessed references, CT/MRI scope errors, invented stages, total review/correction time and full processing/support cost. No trial, savings or demand result. |

<a id="ot-and-cssd-paperwork-review"></a>

## OT and CSSD paperwork review

| Owning assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Booking/change and set-history paperwork summary](../domains/hospital-care/surgery-and-cssd/ot-register-trace.md#ordinary-controls-and-one-ai-paperwork-summary-hypothesis) | Source-aware checklist, exact references/versions/units and structured resource-conflict checks where necessary data exist; separate original/replacement histories. | Staff verify originals and omissions; no slot, consent/readiness, release/use/return, discrepancy or care decision by AI. | Saideep visual blank and CSSD procedure references; exact current issue, custody layouts and processing authority unverified. | **U** — Total review/correction effort, omissions/false alerts, wrong person/admission/slot/pack/batch attribution, history erasure, units/counts and unsupported completion; full processing/support cost. No trial, savings or demand result. |

<a id="optional-website-content-maintenance"></a>

## Optional website content maintenance

| Owning candidate assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Translation/content-maintenance drafting](../domains/support-operations/public-enquiries/niq-trace.md#one-ai-hypothesis-and-ordinary-baseline) | Approved factual content table, bilingual templates/FAQ, clear form instructions/manual routing and page/change checks. | Authorised bilingual/professional reviewer verifies facts, purpose, version and applicable AI disclosure before any separately authorised publication; no promotional campaign, medical advice, patient messages or autonomous booking. | Original buyer brief, public clinic policy/pages and current official scope notes; local processing/publication authority and demand unverified. | **U** — Traced hypothesis, still untested/unmeasured: wrong time/location/channel/attribution, omitted caveats, invented claims, mistranslated negation, total bilingual review/correction effort and full cost. No trial, savings or paid-demand result. |

<a id="optional-doctor-recruitment-paperwork"></a>

## Optional doctor recruitment paperwork

| Owning candidate assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Application extraction and document-presence drafting](../domains/support-operations/recruitment/application-trace.md#same-ai-hypothesis-and-checklist-baseline) | Exact notice/enclosure checklist, manual source-linked document index and independent issuer/council verification. | Authorised HR/verifier checks every claim/page and flag; appointing authority decides eligibility/selection. No ranking, rejection, hiring, credential authenticity or clinical authority by AI. | Visually traced official blank and linked notice, distinct buyer tender and supplier statements; synthetic-first scope. Actual access/processing authority, workflow and paid demand unverified. | **U** — Wrong person/application/source/date, invented/omitted facts, false missing/present flags, unresolved evidence, errors remaining and total verification/correction effort plus full cost. No trial or benefit result. |

<a id="inpatient-medication-documentation"></a>

## Inpatient medication documentation

| Owning assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Document completeness and missing-reference draft](../domains/hospital-care/medication/medication-chart-trace.md#one-document-completeness-ai-hypothesis) | Structured chart/checklist and manual source/version/person/stay/line/reference checks; responsible-team clarification/verification. | Authorised reviewer checks all claims/links and applicability. Clinical meaning, due/given/omitted/stopped decisions, amendments and accepted pending owner stay with responsible team; no clinical recommendation or auto-filled entries. | Actual Safdarjung chart and dated procedure, separate narrative and RML policy contrast; current local version/access/authority unverified. Synthetic-first, no real records. | **U** — False missing/present flags, wrong person/stay/line/date/version, invented signatures/reasons, conflated supply/admin/handoff, remaining errors and total review/correction/verification effort plus full cost. No trial, safety/benefit or demand result. |

<a id="emergency-transfer-paperwork"></a>

## Emergency transfer paperwork

| Owning assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Paperwork completeness and attribution draft](../domains/hospital-care/emergency/handover-form-trace.md#one-paperwork-completeness-hypothesis) | Exact person/attendance/page/version references and attachment checklist; human sender/receiver reconciliation under applicable policy. | Authorised reviewer checks every claim/link; no identity merge, consent/clinical interpretation, transfer approval or invented receiving acceptance/signature. Responsible team retains decisions/authority. | Actual RML 2024 transfer blank/procedure; initial-register, current version, alias/correction and actual receiver gaps remain. Synthetic-first, no real records. | **U** — Omitted pages/attachments/caveats, wrong person/attendance/sender/receiver/version/time, false missing/present flags, invented acceptance/consent and total verification/correction/review effort plus full cost/residual errors. No trial or benefit result. |

<a id="environmental-cleaning-paperwork"></a>

## Environmental cleaning paperwork

| Owning assessment | Ordinary baseline | Human boundary | Evidence/applicability | Status and proposed measures |
|---|---|---|---|---|
| [Attributed paperwork summary and unresolved evidence](../domains/support-operations/cleaning/annexure-5-trace.md#one-paperwork-summary-ai-hypothesis) | Exact area/date/period/task/assignment/version references, approved checklist/marking guidance and human accepted-owner/recheck verification. | Authorised reviewer checks claims/references; no inferred missed work/harm, blame, accepted action/closure, invented signatures, autonomous notification/correction or hygiene/operational instructions. | Actual Gandhi 2022 blank and named observation/audit roles; local meaning/access/exception/closure authority absent. Synthetic-first, no real data or trial. | **U** — Omissions/contradictions, false missing/present flags, wrong area/period/date/task/worker/shift/role/version, signer-versus-verifier conflation and total verification/correction/review effort plus full cost/residual errors. No benefit or safety result. |

<a id="other-product-and-service-questions"></a>

## Other product and service questions

The [software evidence/cost comparison](software/evidence-comparison.md#published-cost-units-and-exclusions) and [buying/evaluation artifact](software/project-credentials-trace.md#eligibility-and-evaluation-with-evidence-types) document procurement, subscription/integration and rollout questions. They are evidence-linked research into selection/use and cost units, not an endorsed consulting service or validated business opportunity. Underlying runtime/API payer, review cost, current adoption and demand remain open.

The [optional website/enquiry candidate inventory](../domains/support-operations/public-enquiries/README.md) now adds an original buyer brief, named clinic public workflow/policy and seller-price observation. It does not establish paid adoption, customer value or a validated business opportunity. The [doctor-recruitment candidate inventory](../domains/support-operations/recruitment/README.md) now adds one actual direct-employer notice/blank, cancelled agency tender metadata and attributed supplier terms; neither mandate nor actual paid service is established. The [first website documentary closeout](../domains/support-operations/public-enquiries/niq-trace.md) is accepted; recruitment inventory and its [application closeout](../domains/support-operations/recruitment/application-trace.md) are accepted at documentary scope, without service/product commitment.

The [dialysis slot assessment](../domains/clinical-care/dialysis/slot-management-trace.md#ordinary-controls-and-ai-assessment) favors ordinary structured scheduling/availability checks and attributable manual notification as the baseline. It adds no AI hypothesis; adjacent speech/forecast studies do not validate this task. The [MCP transcription/control assessment](../domains/hospital-care/maternity-and-newborn/mcp-identification-trace.md#ordinary-controls-ai-assessment-and-clearing-uncertainty) likewise adds no hypothesis; local burden, authorized reviewer and correction benefit remain unmeasured.

<a id="maintenance-and-validation"></a>

## Maintenance and validation

Add a task only with an owning assessment, simpler baseline, human boundary, evidence/applicability and explicit status. Keep vendor claims separate from tests. When a study actually occurs, record inputs/authority, method, case denominators, errors caught versus remaining, total review/correction effort and limits in its owning trace before changing status. See [navigation conventions](method-and-earlier-plan.md#research-navigation-maintenance) and [walked paths](history/navigation-review.md#implemented-navigation-and-path-validation). No operational research area, implementation or trial is started by this index.
