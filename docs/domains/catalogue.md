# Catalogue

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="entity-research-index"></a>

# Entity research index

Find a concept below, follow its owning summary to the **exact observed field table and mapping/workflow**, then read the source/version and original pointer. Tables stay in their owning traces. Start with the [consolidated candidate catalogue](concepts.md#consolidated-candidate-concept-catalogue); source-specific navigation is preserved below. This is not a final data dictionary. [Connected operations map](../journeys/clinic-and-hospital.md) · [four saved-evidence navigation walks](../journeys/navigation-walks-and-exact-evidence-gaps.md#navigation-walks-and-exact-evidence-gaps) · [Current coverage/gaps](../research/coverage-review.md) · [Task hypotheses](../research/ai-and-product-hypotheses.md).

[Two-setting practical review](../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-review-one-small-clinic-and-one-hospital) follows the same fictional patient through all six areas and links each field/relationship refinement to its existing owner. Three daily-interruption C concepts were added; other findings clarify existing concepts rather than adding entity groups.

<a id="proposed-clinical-erd-data-dictionary"></a>

## Proposed clinical ERD data dictionary

**30 November 2026 — later explicit authorisation.** The [dictionary in the existing field owner](clinical-care/dictionary/README.md#clinical-erd-data-dictionary) now specifies proposed `snake_case` field names, logical types, R/C/O requiredness and UUID/reference/association rules for all40named ERD concepts.28explicit association definitions cover the many-to-many relationships; all70ERD edges map to actual defined fields/links. These68logical definitions are not an approved final physical table count.

Every definition inherits the [six common columns](../platform/data/common-columns.md#common-columns-inherited-by-every-record), including `public_id`. The [subject/provenance/time/amount field groups](../platform/data/reusable-field-groups.md#reusable-subject-provenance-timing-and-amount-fields) apply only where explicitly assigned; there is no hidden generic payload or mandatory central case. Referenced actors/facilities/sites/parties/storage objects have named [boundary contracts](../architecture/reference-boundaries.md#external-reference-contracts), not invented live accounts or new IAM tables.

Earlier purpose-only research/ERD sections remain their historical scope. The dictionary now makes proposed names/types/requiredness explicit, while [physical-design gates](clinical-care/dictionary/validation.md#worked-fixture-checks-and-remaining-physical-design-gates) retain UUID/public-reference generation/uniqueness, foundation scopes/actors, vocabularies, exact physical precision/FKs/indexes, history/access and deeper subsystem details. No SQL, migration, database, ORM/UI, hosting or live operation.

<a id="clinical-conceptual-erd-extension"></a>

## Clinical conceptual ERD extension

**30 November 2026 — current proposed design, expressly authorised.** The [connected clinical ERD](clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) extends the earlier administrative/person/registration slice. It lives in one existing clinical relationship owner; the underlying field/source owners remain authoritative for their observations and detailed candidates.

| View | Design route | What it separates |
| --- | --- | --- |
| Access and actual care | [View one](clinical-care/consultation/entities/opd-consultation-and-note.md#view-one-access-and-actual-care) | Request, appointment, attendance, actual clinical contact, primary stay context and actual participants |
| Clinical work | [View two](clinical-care/consultation/entities/opd-consultation-and-note.md#view-two-findings-plans-performed-work-and-review) | Findings/targets/assessment; exact evidence/review; plan intent/versioned item; actual work/fulfilment; follow-up and handoff |
| Supporting links | [View three](clinical-care/consultation/entities/opd-consultation-and-note.md#view-three-supporting-links) | Source/derived specimens, physical device/use/custody, scoped care decisions/communication and separate estimates/charges/bills/allocations/refunds |

[Four case checks](clinical-care/consultation/entities/opd-consultation-and-note.md#four-walkthrough-checks-against-the-diagrams) cover the existing dental revision/partial-course example, eye targets, rehabilitation sessions and specimen diagnostics. Four Mermaid ER panels use explicit proposed multiplicities, with explanatory scope and open constraints. They are not final tables/FKs, a complete all-specialty schema or an implemented workflow. Unresolved target identity, event granularity, revision mechanics, requiredness, permissions and financial authority stay in the [open refinements](clinical-care/consultation/entities/opd-consultation-and-note.md#open-refinements-and-next-boundary).

The earlier walkthrough delivered before this ERD extension; its historical “before extension” boundary below does not prohibit this later explicit work. Six shared metadata columns remain agreed, original field/source observations unchanged, all37AI hypotheses U and staff feedback later. The later proposed field-level dictionary is now linked above; further refinement/physical design remains separate. No migrations, database, application or hosting.

<a id="worked-clinical-slice-dental-and-transfer-tests"></a>

## Worked clinical slice dental and transfer tests

**26 November 2026 — current concrete candidate design.** The [dental worked case](clinical-care/consultation/README.md#dental-clinical-slice-worked-case) links local patient/attendance, dated chart/target findings, plan/item/version, actual work, evidence/decision/communication, financial records and unfinished care. [Ten groups/70field-purpose rows](clinical-care/dental-field-purposes.md#dental-clinical-slice-field-purposes) and [15candidate logical associations](clinical-care/consultation/entities/opd-consultation-and-note.md#dental-slice-relationships-and-boundaries) explain what information means and where it belongs; they are not physical table/column counts or a complete clinical ERD/dictionary.

The fictional case preserves performed A1/B1history when future B2is revised to B2r, keeps a cancelled slot separate from clinical work, reconciles₹5,500collection−₹1,000confirmed refund=₹4,500bills, and leaves the deferred clinical stage unfinished. [Transfer tests](clinical-care/consultation/README.md#transfer-tests-against-other-clinical-structures) reuse common meanings for eye care and rehabilitation while identifying additional specimen derivation/custody relationships. No universal tooth analogy or one specialty form for all services.

Original source/field observations and earlier82/15/42coverage snapshots stay unchanged; all new slice detail is C. Numbering terminology, exact atomic fields/types, stable revision mechanics, clinical/representative authority, local permissions and financial basis remain explicit review decisions. This is a walkthrough before ERD extension/physical design, not an implemented workflow. Six shared metadata columns remain applicable to eventual entity tables.

<a id="shared-entity-table-columns"></a>

## Shared entity table columns

[Proposed logical types and requiredness](../platform/data/common-columns.md#common-columns-inherited-by-every-record) are now specified by the later dictionary; the earlier decision and open generation/format choices below remain preserved.

**25 November 2026 — explicit user decision.** Every entity table will include these **six** shared columns. This is a design convention for future tables, not a migration or a claim that each conceptual catalogue row becomes a table. Names below use snake_case.

| Column | Agreed purpose | Detail still to decide |
| --- | --- | --- |
| `id` | Internal UUID identifying the entity record | UUID version and generation strategy remain unspecified in this new design |
| `created_at` | When this record was created in the system | Exact timestamp type, trusted clock/write mechanism and default behaviour will be decided in physical design |
| `created_by` | Actor responsible for creating this record | Actor reference/type, including user, automation/system and any future import attribution, remains to be designed |
| `updated_at` | When this record was last updated in the system | Initial value and update mechanism will be decided in physical design |
| `updated_by` | Actor responsible for the last update | Same actor-reference convention as `created_by`; initial value remains to be defined |
| `public_id` | Separate externally usable record reference | Format, generation, uniqueness scope, stability and allocation policy remain open; no prefix or numbering pattern chosen |

**Meaning boundaries:** `created_at`/`updated_at` describe system-record timing, not appointment time, clinical event time, document issue date or an external source's original timestamps. Likewise the actor performing/attributing a record write need not be the doctor, source-document author, patient, payer or person who requested the work; their business roles remain separately meaningful. The last-update columns do not by themselves preserve a complete change history. An ID is a reference, not proof of permission to access the record.

**Recommendation for later physical design, not yet finalised:** represent audit timestamps as timezone-aware instants with a consistent UTC storage convention, translating only for display; avoid display-formatted date strings as stored audit times. No exact type or implementation has been selected here. No soft-delete, tenant, version or additional shared column is added by this decision; later workflow-specific fields remain a separate design discussion.

<a id="first-conceptual-design-slice"></a>

## First conceptual design slice

**25 November 2026 — later explicit authorisation after consolidation.** [Organisation/facility/people views](organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people) and [patient-registration view](patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration) now propose conceptual relationships using the meanings below. They retain multiplicity/authority/identity questions explicitly; original field inventories and source observations are unchanged. The later clinical ERD extension is linked above; further subsystem ERDs, atomic dictionary fields, SQL schema, permissions and implementation remain later work.

<a id="using-the-baseline-to-find-entities-fields-and-mappings"></a>

## Using the baseline to find entities fields and mappings

Current working inventories: [Facility and organisation](organisation/facilities/README.md#first-area-workflow-and-data-review), [Patient registration and appointments](patient-access/registration/README.md#patient-registration-and-appointments-workflow-review), [OPD consultation and clinical capture](clinical-care/consultation/README.md#opd-consultation-and-clinical-capture-workflow-review), [Hospital stay and discharge](hospital-care/admission/README.md#hospital-stay-and-discharge-workflow-review), [Charges funding and payments](finance/self-pay/README.md#charges-funding-payments-and-reconciliation-workflow-review), [Support operations and management](support-operations/working-inventory.md#support-operations-working-inventory). Their field groups distinguish source-observed S, source-described D and common candidate C concepts. Area6’s added detail is entirely C and links to its existing source owners. These are review material, not table/column counts.

Start at the [32-step operating baseline](../journeys/clinic-and-hospital.md#consolidated-clinic-and-hospital-research-baseline), choose the relevant step, then follow its field owner. The [coverage review](../research/coverage-review.md#consolidated-baseline-coverage) distinguishes documented evidence, partial coverage and open questions. This section is research navigation; the first proposed conceptual ERD slice is linked above. Physical schema, field types and mandatory constraints remain later work.

| What you want to understand | Where the information belongs | Reading rule |
| --- | --- | --- |
| A real-world concept, such as a person, establishment, stay, specimen or report | Existing entity home below, or the area's candidate inventory where no home exists | A source-named record is not automatically a separate table; do not create a new home just to fill an assumed model |
| An exact field label, visual group, unit, date mask or signature prompt | The owning inspected form/screen trace linked from the baseline and entity home | Preserve original source wording, edition, page and ambiguity. A blank space does not establish mandatory entry; a printed format is not tested validation |
| A field's connection to another record or concept | Existing field-mapping, relationship or workflow section beside that trace | State whether the association is printed, described by a procedure, our analytical interpretation, or unknown. Similar names, adjacent pages and matching-looking numbers do not prove linkage |
| Who supplies, signs, checks, receives or may access it | Source-specific role/authority observations in the owner | Named role, actual delegation, software permission and performed work differ. Do not derive a final role/access matrix from a signature box |
| Which organisation maintains it or shares a copy | Source/record-custody and software-boundary owners | Author, employer, host, custodian, recipient and payer may be different. A common vendor or selected family relationship does not establish access authority |
| What is missing | The explicit gap in the same owner and the single current coverage review | Separate uninspected fields from unknown current adoption/actual execution. Keep source-access failures parked; do not convert them into evidence of operational failure |

**Example reading paths, without duplicating fields:** [establishment filing](organisation/facilities/field-observations.md) → [application/certificate mappings](organisation/facilities/field-mappings.md); [patient/references](patient-access/registration/entities/patient.md) → [source-specific associations](patient-access/registration/field-mappings.md#reading-patient-references-in-three-source-contexts); [lab request](diagnostics/laboratory/field-trace.md) → [sample acceptance/rejection](diagnostics/laboratory/sample-handoff.md) → [report version/delivery](diagnostics/laboratory/report-release.md). These are navigation paths across evidence, not actual connected records or product flows.

Do not build a second field dictionary here. If an area has only a described register/procedure, retain that record purpose and mark the uninspected fields unknown. Research can later inform a reviewed dictionary and mapping design; none is finalised now. All37 AI hypotheses remain untested; staff feedback stays after build.

<a id="six-starting-concepts"></a>

## Six starting concepts

| Concept and owning home | Meaning and boundary | Start-to-source route |
|---|---|---|
| [Patient](patient-access/registration/entities/patient.md) | Person versus booker, contact and payer; OPD consultation and IPD admission are separate activities; issuer-specific references do not prove identity. | [Patient/reception learning inventory](patient-access/registration/README.md#candidate-inventory) → [two saved evidence routes](patient-access/registration/field-mappings.md#saved-patient-identity-navigation-check-18-november-2026): NIC registration/output association and SDMH patient/booker versus separate Hinduja release roles; no universal patient master or verified identity/authority. |
| [Clinic/hospital: clinical establishment](organisation/facilities/entities/clinical-establishment.md) | Facility distinct from premises, parties, practitioner and registration; declared services do not prove accepted scope. | [Accepted setup learning inventory](organisation/facilities/README.md#candidate-inventory) → [two saved-evidence routes](organisation/facilities/field-mappings.md#saved-evidence-navigation-check-18-november-2026): establishment/site-to-registration and doctor-to-available work;2013/2015 form versions and regulatory/benchmark/fictional evidence remain distinct. |
| [Lab request](diagnostics/laboratory/entities/lab-request.md) | Issued requested work versus advice, intake and specimen acceptance. | [Laboratory learning inventory](diagnostics/laboratory/README.md#candidate-inventory) → [two saved request/sample/report-recipient routes](diagnostics/laboratory/field-trace.md#saved-laboratory-request-sample-and-report-recipient-navigation-check-18-november-2026); SJH elapsed-validity, ICMR national-blank and missing actual association/receipt limits retained. |
| [Lab report](diagnostics/laboratory/entities/lab-report.md) | Result versus issued version, release, delivery, receipt and clinical review. | [Report fields](diagnostics/laboratory/report-release.md#icmr-reporting-form-in-visual-order) → ICMR GCLP 2021 Annexure 5 PDF p69; [late discharge result](hospital-care/discharge/summary-trace.md#late-report-after-first-version-receipt). |
| [Bill](finance/self-pay/entities/bill.md) | Charges versus estimate, receipt, allocation, approval and refund. | [Refund-request bill fields](finance/self-pay/refund-form.md#form-in-displayed-visual-order) → Motherhood unversioned web form; [audit records](finance/self-pay/collection-settlement.md#records-and-roles-supported-by-the-source) → historical CAG Goa route, no itemised-bill blank. |
| [Payment](finance/self-pay/entities/payment.md) | Transfer/attempt versus receipt, credit and episode allocation; directions/payer roles differ. | [Receipt/transaction prompts](finance/self-pay/refund-form.md#form-in-displayed-visual-order) and [cash/card-bank/refund layers](finance/self-pay/collection-settlement.md#cash-cardbank-and-refund-evidence) → distinct original form/audit evidence. |

<a id="second-entity-group"></a>

## Second entity group

[Planned-discharge learning inventory](hospital-care/discharge/README.md#candidate-inventory) → [two saved summary/version/recipient and departure/readiness routes](hospital-care/discharge/summary-trace.md#saved-discharge-version-recipient-and-departure-readiness-navigation-check-18-november-2026); document receipt, money, departure, readiness and onward acceptance remain distinct, not a joined stay or universal gate.

[Inpatient medication-record learning inventory](hospital-care/medication/README.md#candidate-records-roles-and-boundaries) → [two saved instruction/supply/entry routes](hospital-care/medication/medication-chart-trace.md#saved-inpatient-instruction-and-administration-boundary-navigation-check-18-november-2026); source history, attributed current instruction, actual received supply, administration claim/action and unfinished-work acceptance remain distinct.

[Same-ward nursing learning inventory](hospital-care/nursing/README.md#candidate-inventory) → [two saved assignment/pending-report routes](hospital-care/nursing/endorsement-trace.md#saved-nursing-assignment-and-pending-report-navigation-check-18-november-2026); roster/census, patient/work assignment, communication receipt and accepted unfinished work remain distinct, with no actual taking-over chain.

[Admission/ward-reception learning inventory](hospital-care/admission/README.md#candidate-inventory) → [two saved recommendation/allocation/receiving routes](hospital-care/admission/allotment-slip.md#saved-admission-allocation-and-ward-reception-navigation-check-18-november-2026); person/stay/location, allocation/occupancy/readiness and actual receipt/assignment stay distinct, no completed admission or universal rules.

[Outpatient supply learning inventory](pharmacy/dispensing/README.md#candidate-inventory) → [two saved prescription/issue routes](pharmacy/dispensing/dispensing-trace.md#saved-prescription-supply-and-reported-issue-navigation-check-18-november-2026); instruction, reported item/unit/quantity, actual handover, stock, money and administration stay source-scoped, not a universal ledger.

[OPD documentation learning inventory](clinical-care/consultation/README.md#candidate-inventory) → [two saved note/request/result routes](clinical-care/consultation/field-trace.md#saved-opd-instruction-and-result-navigation-check-18-november-2026); consultation/note, instruction/issue, report/version/receipt/review and prescription/supply/administration remain source-scoped. No final field set or actual clinical chain.

These paired concepts share one primary summary where their distinction is clearest. Each section links exact observed fields or published stages; the original tables remain in their current traces.

| Owning home and concept sections | Observed-field/source path | Cross-area correspondence and limit |
|---|---|---|
| [OPD consultation and clinical note](clinical-care/consultation/entities/opd-consultation-and-note.md): [consultation](clinical-care/consultation/entities/opd-consultation-and-note.md#opd-consultation), [note](clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-note) | [Header](clinical-care/consultation/field-trace.md#header-in-form-order) and [clinical entries](clinical-care/consultation/field-trace.md#clinical-entries-in-form-order) → Meghalaya sheet p1; separate RML PMR SOP, 18 April 2024. | Person, OPD registration, clinical activity and its document are distinct. Advice is not automatically an issued lab request/prescription or IPD admission. |
| [IPD admission and bed allocation](hospital-care/admission/entities/ipd-admission-and-bed-allocation.md): [admission](hospital-care/admission/entities/ipd-admission-and-bed-allocation.md#ipd-admission), [allocation/occupancy](hospital-care/admission/entities/ipd-admission-and-bed-allocation.md#bed-allocation-and-occupancy) | [Allotment fields](hospital-care/admission/allotment-slip.md#slip-in-visual-form-order) → undated Mangalagiri private-ward blank p1; [nursing assessment](hospital-care/admission/ward-receipt.md#relevant-fields-in-visual-order) → Safdarjung PDF p185, surrounding manual dated 2021. | CR, UHID and IP NO have no verified equivalence. Room assignment, physical receipt, assessment and actual bed occupancy are not one event. |
| [Specimen/sample and rejection](diagnostics/laboratory/entities/specimen-and-rejection.md): [material/movement](diagnostics/laboratory/entities/specimen-and-rejection.md#specimen-identity-and-movement), [rejection/notification](diagnostics/laboratory/entities/specimen-and-rejection.md#rejection-record-and-notification) | [Identifiers/timing](diagnostics/laboratory/sample-handoff.md#identifiers-sites-and-timing), [rejection fields](diagnostics/laboratory/sample-handoff.md#icmr-specimen-rejection-record-in-form-order) → ICMR GCLP 2021 Annexure 4 PDF p68; separate dated SJH and Rajasthan sources. | Material, label/barcode, requisition, receiving disposition and report differ. Recollection linkage and notification receipt remain local questions. |
| [OPD prescription and dispensing](pharmacy/dispensing/entities/prescription-and-dispensing.md): [prescribed instruction](pharmacy/dispensing/entities/prescription-and-dispensing.md#prescription-and-prescribed-line), [actual supply](pharmacy/dispensing/entities/prescription-and-dispensing.md#dispensing-and-actual-supply) | [Published ESIC stages](pharmacy/dispensing/dispensing-trace.md#esic-procedure-in-published-order) and [cross-record comparison](pharmacy/dispensing/dispensing-trace.md#cross-record-map) → 2025 hospital SOP PDF pp123–124; separate NFC dated evidence. | No matched ESIC HIS field list/blank. Prescribed, saved, handed over, billed and stock-deducted quantities cannot be equated. |
| [Referral and receiving acceptance](../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md): [referral document](../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md#referral-document), [acceptance/receipt](../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md#receiving-acceptance-and-actual-receipt) | [PHC fields](../journeys/referrals-and-transfer/referral-slip-trace.md#blank-in-visual-order) → MoHFW 2005 Annexure 2 PDF p29; separate named EWS IPD-transfer procedure. | Intended hospital/clinic does not establish acceptance, transport, arrival, receiving registration or packet acknowledgement; no universal referral form assumed. |

[Accepted bounded caregiver diagnostic completion/return review](diagnostics/laboratory/caregiver-diagnostic-completion-and-return-study.md) reuses patient/OPD-attendance, request/test/report, accompanying person, service/receiving and source-record concepts. Structured logs and participant accounts remain source-scoped, without new field contracts, family authority or matched complete chain.

<a id="financial-entity-group"></a>

## Financial entity group

[Private-insurance learning inventory](finance/private-insurance/README.md#candidate-inventory) → [two saved policy/site/request and claim/settlement routes](finance/private-insurance/preauthorization-trace.md#saved-policy-site-request-and-claim-settlement-navigation-check-18-november-2026); entitlement, active network arrangement, financial decision, received evidence/money and case allocation remain separately unverified.

[KASP learning inventory](finance/public-schemes/README.md#candidate-inventory-across-the-journey) → [two saved member/site/package and claim/payment routes](finance/public-schemes/registration-trace.md#saved-kasp-member-site-package-and-claim-payment-navigation-18-november-2026); source roles/versions differ from current eligibility, actual scoped decisions and received credit/allocation.

[Employer-arrangement learning inventory](finance/employer-arrangements/README.md#candidate-inventory) → [two saved beneficiary/site/credit and claim/payment routes](finance/employer-arrangements/form7a-trace.md#saved-employer-beneficiary-site-credit-and-claim-payment-navigation-18-november-2026); direct credit, employee reimbursement and insurance retain separate authority/recipient/period, with actual entitlement, received decision and credit/allocation unverified.

[Self-pay collection/allocation/refund learning inventory](finance/self-pay/README.md#candidate-inventory) → [two saved collection/custody and refund-execution routes](finance/self-pay/collection-settlement.md#saved-self-pay-collection-allocation-and-refund-navigation-check-18-november-2026); money receipt, correct purpose/entity/period/allocation and accepted close remain distinct, no actual patient account or ledger design.

Reviewed financial concepts have **scoped primary homes by payment model**. A shared label such as beneficiary, approval or claim is not proof of shared entitlement, a common key, actual record transfer or identical completion evidence. Detailed field tables, versions and fictional arithmetic stay in their existing primary traces. [Bill](finance/self-pay/entities/bill.md), [payment](finance/self-pay/entities/payment.md), [hospital/clinic](organisation/facilities/entities/clinical-establishment.md) and [party/role](organisation/facilities/entities/establishment-parties.md) homes are reused.

| Reviewed concept group | Primary home by model | Observed-field/source and completion boundary |
|---|---|---|
| Beneficiary/policy/entitlement evidence | [Private policy/insured person](finance/private-insurance/entities/policy-and-beneficiary.md); [KASP beneficiary/entitlement](finance/public-schemes/entities/beneficiary-and-entitlement.md); [employer employee/card entitlement](finance/employer-arrangements/entities/agreement-entitlement-and-credit.md#employee-and-beneficiary-entitlement-evidence) | Insurer Part A/member/policy versus dated BIS/TMS family/member versus MCF/SAC card/dependency evidence. [SBI Policy B group insurance](finance/private-insurance/entities/policy-and-beneficiary.md#employer-associated-group-insurance) stays a separate policy/enrolment comparison, not direct credit or KASP. No verified cross-model member/eligibility crosswalk. |
| Preauthorisation request/decision/query | [Private insurer](finance/private-insurance/entities/preauthorisation.md); [KASP request/query](finance/public-schemes/entities/authorisation-claim-and-settlement.md#scheme-preauthorisation-and-query) | March 2021 insurer request/Part C differences versus dated hospital/PPD screenshots. Request, receipt, query/response and decision are different; missing current letter/receipt artifacts remain missing. Employer credit authority is linked below, not a policy preauthorisation form. |
| Claim/assessment/settlement evidence | [Private claim](finance/private-insurance/entities/claim-and-settlement.md); [KASP claim/accounting](finance/public-schemes/entities/authorisation-claim-and-settlement.md#claim-assessment-and-query); [employee-paid employer claim](finance/employer-arrangements/entities/agreement-entitlement-and-credit.md#employee-paid-claim-assessment-and-credit) | Older insurer Part A/B, baseline/newer scheme/payer screens and separate SAC certificates have different actors/authority. Assessment, advice, instruction, actual recipient credit and allocation remain distinct. Examples are linked, not combined. |
| Receipt/allocation/refund | [Receipt/allocation/refund evidence](finance/self-pay/entities/receipt-allocation-and-refund.md), reusing [bill](finance/self-pay/entities/bill.md) and [payment](finance/self-pay/entities/payment.md) | Motherhood unversioned request and historical Goa collection audit; actual receipt/allocation/refund-decision/execution specimens mostly unverified. Claimant reimbursement does not create a second hospital receipt. |
| Employer–hospital agreement/credit authorisation | [Employer agreement/credit](finance/employer-arrangements/entities/agreement-entitlement-and-credit.md#hospital-agreement-and-credit-authorisation) | MCF 2023/2024 instructions and Hinduja hospital comparison, no executed matching agreement or inspected MCF Forms 15/9. Recognition, employee eligibility, episode authority, hospital acceptance and paid credit are different facts. |

Current accepted versions, eligibility decisions, agreement/delegation, actual matching/receipt and payment allocation remain evidence gaps rather than invented fields. Estimate/deposit handling and detailed account corrections are still mainly in the self-pay traces. This synthesis does not close those adjacent records or expand their rules. [Two financial paths inspected](../research/history/navigation-review.md#financial-entity-synthesis-and-two-paths) records the requested navigation/content checks; no fresh external-source campaign or payment trial occurred.

[Accepted limited daily cash handover audit](finance/self-pay/daily-cash-handover-audit-candidate.md) reuses bill/receipt/allocation, custody, account/period and exception-review concepts; source report contents are prose, not a new schema or completed close.

<a id="care-handoff-and-records-entity-group"></a>

## Care handoff and records entity group

[Medical-record learning inventory](../platform/records/README.md#candidate-inventory) → [two saved request/release and retention/hold routes](../platform/records/release-form-trace.md#saved-record-request-release-and-retention-hold-navigation-18-november-2026); source authority, selected version, actual recipient receipt and disposition completion remain separately unverified.

These five paired homes synthesize reviewed reception, nursing, discharge, home-care and record-custody concepts. Existing patient, OPD/IPD, facility, referral and report homes are reused. Detailed forms/cases remain in their primary traces; source setting and actual activity are never joined merely by similar labels. [Two inspected chains](../research/history/navigation-review.md#care-handoff-and-records-synthesis-and-two-chains) records the review boundary.

| Owning home and concept sections | Exact evidence path and source/version | What remains distinct or unverified |
|---|---|---|
| [OPD request/arrival/queue/handoff](patient-access/registration/entities/request-arrival-and-handoff.md): [request/confirmation](patient-access/registration/entities/request-arrival-and-handoff.md#appointment-request-and-confirmation), [arrival/registration/queue](patient-access/registration/entities/request-arrival-and-handoff.md#arrival-registration-and-queue) | [SDMH preferred dates](patient-access/registration/field-mappings.md#preferred-dates), [Jaipur scenarios](patient-access/registration/README.md#scheduled-first-arrival-and-returning-walk-in) and separate ABDM registration-token example; no substantive web-form/process version established. | Confirmation is not arrival/consultation; local queue/matching/doctor handoff artifacts and permissions remain unknown. |
| [Ward receipt/nursing assignment/pending work](hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md): [receipt](hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md#ward-receipt-and-initial-assessment), [assignment/endorsement](hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md#nursing-assignment-and-endorsement), [pending work](hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md#pending-work-and-completion-evidence) | [Safdarjung assessment](hospital-care/admission/ward-receipt.md#relevant-fields-in-visual-order), PDF p185, surrounding manual 2021; separate AIIMS Delhi 2024 receipt procedure; [RML 2024 endorsement](hospital-care/nursing/endorsement-trace.md#published-stages-roles-and-checks), pp88–89, versus AIIMS 2021. | Source institutions differ. No matched patient-level assignment/acceptance blank or completed pending-work record; policy/control signatures do not prove taking over a patient/task. |
| [Discharge summary/version/departure/readiness](hospital-care/discharge/entities/summary-departure-and-bed-readiness.md): [summary/version](hospital-care/discharge/entities/summary-departure-and-bed-readiness.md#summary-authorship-content-and-version), [receipt/departure](hospital-care/discharge/entities/summary-departure-and-bed-readiness.md#paper-receipt-and-actual-departure), [readiness](hospital-care/discharge/entities/summary-departure-and-bed-readiness.md#bed-readiness-and-downstream-records) | [RML Annexure 21 fields](hospital-care/discharge/summary-trace.md#annexure-21-in-visual-order), pp161–162, issue 01/18 April 2024; separate [AIIMS 2021 receipt/departure/bed instructions](hospital-care/discharge/summary-trace.md#what-policy-and-other-records-add), PDF pp35–36. | Signed summary/version, received selection, physical departure, vacated and ready bed require separate evidence; no complete current local record chain observed. |
| [Home-care referral/acceptance/attendance](clinical-care/home-care/entities/referral-acceptance-and-attendance.md): [request](clinical-care/home-care/entities/referral-acceptance-and-attendance.md#referral-and-intake-request), [acceptance/assignment](clinical-care/home-care/entities/referral-acceptance-and-attendance.md#assessment-acceptance-and-assignment), [attendance](clinical-care/home-care/entities/referral-acceptance-and-attendance.md#actual-attendance-and-setting-variations) | [CanSupport seven-field form](clinical-care/home-care/referral-form-trace.md#visible-form-in-actual-visual-order), observed 17 November 2026, no substantive version; institutional programme and separate HWC/Portea comparisons. | No inspected CanSupport internal assessment, acceptance, consent, assignment or actual attendance record. Programme description/booking is not delivery. |
| [Records release/authority/custody/hold](../platform/records/entities/release-authority-custody-and-hold.md): [request/authority](../platform/records/entities/release-authority-custody-and-hold.md#request-and-authority), [custody/release/receipt](../platform/records/entities/release-authority-custody-and-hold.md#custody-selection-release-and-receipt), [hold conflict](../platform/records/entities/release-authority-custody-and-hold.md#preservation-hold-and-release-conflict) | [Hinduja Mahim F590 fields](../platform/records/release-form-trace.md#visible-labels-in-visual-order), one-page unversioned blank; separate [ESIC Ludhiana 2024 notice](../platform/records/retention-disposal-trace.md#primary-artifact-and-visual-sequence). | Requester/collector authority, approved selection/version, external receipt and actual holds are unresolved. Neither relationship nor payment permits release; pending copies do not automatically establish a legal hold. |

[Accepted bounded patient-held outpatient paper study](../platform/records/outpatient-paper-handover-study.md) reuses patient/OPD-attendance, document/source/version, custody and receiving-responsibility concepts. Aggregate paper assessments add no new entity/field contract or matched local chain; all findings stay in the medical-records owner.

[Accepted limited bed-clearance evidence/access outcome](hospital-care/discharge/bed-clearance-audit-candidate.md) extends the existing summary/departure/readiness home with a scoped composite endpoint only; no new bed-status dictionary, verified capacity or receiving chain.

<a id="operational-entity-group"></a>

## Operational entity group

[Staff-authority learning inventory](../platform/access/evidence/README.md#saved-authority-learning-inventory-18-november-2026) → [two saved credential/scope and record-action routes](../platform/access/evidence/README.md#saved-credentials-scope-and-record-action-navigation-18-november-2026); no new entity, current grant, access matrix or accepted individual assignment.

[Workforce learning inventory](support-operations/workforce/README.md#candidate-inventory-one-role-family-two-employment-routes) → [two saved engagement/cover and pay/credit routes](support-operations/workforce/return-duty-trace.md#saved-workforce-engagement-cover-and-pay-credit-navigation-18-november-2026); engagement, qualified assignment/received cover, pay approval/correction and actual worker credit remain distinct.

[Equipment learning inventory](support-operations/equipment/README.md#candidate-lifecycle-and-responsibility-evidence) → [two saved identity/service and work/verification routes](support-operations/equipment/service-report-trace.md#saved-equipment-identity-service-and-work-verification-navigation-18-november-2026); reported work, competent verification, accepted user responsibility and operational readiness remain separately unverified.

[Procurement learning inventory](support-operations/procurement/README.md#candidate-inventory) → [two saved request/receipt/stock and supplier-payment routes](support-operations/procurement/indent-trace.md#saved-procurement-request-receipt-stock-and-supplier-payment-navigation-18-november-2026); request, accepted custody, consumption, supplier payable and received credit/allocation remain separate.

This completes **navigation/synthesis for the reviewed research**, not India healthcare discovery, current operational validation or an exhaustive entity dictionary. Five compact homes and a disposition section reuse organisation/party, payment and record concepts while preserving source-specific contracts, people/roles and unresolved acceptance. Narrow fields remain in their primary traces rather than becoming a page for every candidate. [Three inspected evidence walks](../research/history/navigation-review.md#operational-synthesis-and-three-evidence-walks).

| Owning home / paired concepts | Exact source/field path | Linkage and completion boundary |
|---|---|---|
| [Procurement request/stock/issue/supplier invoice](support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md) | [Bhubaneswar request](support-operations/procurement/indent-trace.md#main-form-pdf-page-1)/[consumables annexure](support-operations/procurement/indent-trace.md#annexure-1-pdf-page-2); [Gorakhpur issue fields](support-operations/procurement/issue-payment-closeout.md#gorakhpur-issue-voucher-in-visual-order), PDF p9; separate older New Delhi manual and 2022 checklist. | Request/order, arrival/accepted stock, departmental custody/consumption, claimed/sanctioned amount and supplier credit differ. No verified common adoption, current receipt blank/delegate or actual supplier settlement. |
| [Equipment asset/service/readiness](support-operations/equipment/entities/asset-service-and-readiness.md) | [NHSRC §6.6 fields](support-operations/equipment/service-report-trace.md#printed-visual-order), printed p37 / PDF p55; programme §3.4 PDF p40 and separate AIIMS tender dated 20 September 2024. | Unit/serial/cover, work, tests/verification, customer acknowledgement and authorised readiness differ. Repeated response label, missing use authority and absent completed tests/acceptance remain unresolved. |
| [Nonclinical engagement/assignment/return/attendance](support-operations/workforce/entities/engagement-assignment-return-and-attendance.md) | [JIPMER leave-return blank](support-operations/workforce/return-duty-trace.md#blank-in-visual-order-and-signature-roles), undated p1; separate June 2016 housekeeping EOI and limited PGIMER/CMC evidence. | Direct employment versus agency nominee; authorised assignment versus declaration/presence/accepted work/payment. No complete current engagement/payroll/contract or deployment/attendance record. |
| [Software evaluation/rollout/adoption](../research/software/entities/evaluation-rollout-and-adoption.md) | [JIPMER Annexure II](../research/software/project-credentials-trace.md#annexure-ii-in-visual-form-order), EOI 19 June 2023 p15 with 28 June corrigendum; separate JSS 2019–2020 institutional self-report and vendor comparisons. | Declared credentials/evaluated/shortlisted/awarded/implemented/accepted/actually used remain distinct. Migration/training/UAT/acceptance/current support and measured benefit unverified. |
| [Incident/investigation/action/verification](support-operations/incidents/entities/incident-investigation-action-and-verification.md) | [DGHS first-edition specimen](support-operations/incidents/incident-report-trace.md#specimen-in-visual-order), printed pp17–18 / PDF pp26–27; separate AIIMS stores circular and NQAS benchmark. | Reported explanation versus RCA; assigned versus accepted/implemented/effective/closed. Row 15 narrative and chapter conclusion do not supply missing closure signatures or local access/delegation. |
| [Record disposition/hold extension](../platform/records/entities/release-authority-custody-and-hold.md#disposition-selection-and-execution) | [ESIC Ludhiana notice](../platform/records/retention-disposal-trace.md#primary-artifact-and-visual-sequence) and [custody/disposition trace](../platform/records/retention-disposal-trace.md#evidence-path-from-custody-to-disposition), October 2024. | Reuses records-release/custody/hold home. Selection/notice, actual publication/objections, exclusions/final authority and executed destruction are not interchangeable; no inspected completion or verified cited schedule. |

[Accepted bounded rural PHC team-responsibility study](support-operations/workforce/team-responsibility-and-record-coordination-study.md) adds empirical questions about assigned versus taken-up work, changed availability and record custody to existing people/assignment/record concepts. It supplies no new entity definition, field contract, clinical privilege or completed local chain; findings remain in the one workforce owner.

[Accepted bounded Sattva small-facility digital-readiness review](../research/software/small-facility-digital-readiness-report.md) reuses organisation/decision-maker, tool/adoption, source record, support/training, authority and payment concepts; self-reports supply no new field contract, verified purchase or complete actual-use chain.

<a id="other-existing-entity-homes"></a>

## Other existing entity homes

Facility setup also has [premises](organisation/facilities/entities/premises.md), [establishment parties](organisation/facilities/entities/establishment-parties.md), [registration](organisation/facilities/entities/establishment-registration.md) and [doctor credentials](organisation/facilities/entities/doctor-credentials.md). Reuse these; a hospital entry is not duplicated here.

<a id="inventories-still-without-synthesized-homes"></a>

## Inventories still without synthesized homes

Some concepts remain in workflow/form traces rather than separate entity pages. The table distinguishes intentional granularity from missing source evidence; it does not claim that every candidate has complete field or mapping coverage.

| Area inventory | Concepts still mainly found in workflow/form traces |
|---|---|
| [Diagnostics](diagnostics/laboratory/README.md#candidate-inventory) and [pharmacy](pharmacy/dispensing/README.md#candidate-inventory) | Lab label/container grouping, dispatch/batch/custody/acknowledgement and pharmacy stock/batch/line-level partial-supply corrections. Request/report/specimen and prescription/dispensing homes already exist. |
| [Referral/transfer](../journeys/referrals-and-transfer/README.md#candidate-inventory) | Transport request/crew/booking/departure/arrival and itemised packet movement/acknowledgement. Referral acceptance and home-care intake/attendance now have scoped homes; actual logistics records remain unverified. |
| [Procurement](support-operations/procurement/README.md#candidate-inventory) and [equipment](support-operations/equipment/README.md) | Procurement and equipment now have paired homes above. Fine-grained unit/specification, goods-hold/return, parts/standby/custody and tests remain in their exact traces; current local artifacts/authority are still missing. |
| [Software adoption](../research/software/README.md) | Software now has a paired home above. Detailed scoring/cost-unit/site/change/exit findings stay in traces; actual rollout/task competence and sustained use still need evidence. |
| [Nonclinical workforce](support-operations/workforce/README.md) | Workforce now has a paired home above; fine-grained roster/credential/attendance/service and invoice/wage evidence remains in the source trace. Nursing patient/task assignment stays separate. |
| [Records](../platform/records/README.md) and [safety](support-operations/incidents/README.md#candidate-inventory) | Disposition extends the records home and incident/action verification has a home above. File/batch/hold details and risk/action/effectiveness prompts remain in original traces; actual authority/completion remains unverified. |

[Exact missing fields/mappings and four checked routes](../research/history/navigation-review.md#consolidation-audit-18-november-2026) distinguish source gaps from intentional page granularity. The [current review](../research/coverage-review.md#material-unstudied-scopes-and-variants) owns unstudied operations and variants.

<a id="biomedical-waste-candidates-awaiting-inventory-review"></a>

<a id="biomedical-waste-records-and-scoped-trace"></a>

## Biomedical waste records and scoped trace

The [accepted inventory](support-operations/waste/README.md) reuses setup occupier/authorisation and establishment/party/premises homes, plus workforce, procurement and incident/action navigation. The [visual collection-record trace](support-operations/waste/annexure-ii-trace.md#fields-in-visual-order) keeps HCF identity, count/kg, signature/receipt and treatment proof distinct. No separate entity page or formal model created; actual local linkage and acceptance remain open.

<a id="diagnostic-imaging-candidates"></a>

## Diagnostic imaging candidates

[Imaging request/acquired study/report home](diagnostics/imaging/entities/request-study-and-report.md) reuses patient, OPD and lab request/report distinctions while preserving imaging-specific scope. [Exact published steps/actors](diagnostics/imaging/outpatient-workflow-trace.md#published-steps-in-page-order) distinguish process-mentioned particulars from absent blanks, scan versus request/person references, signed report/version, image availability, dispatch, receipt and later review. No universal identifier, specimen rule transfer or formal data model established; current local execution remains unverified.

<a id="ot-scheduling-and-cssd-candidates"></a>

## OT scheduling and CSSD candidates

[OT slot/set/return home](hospital-care/surgery-and-cssd/entities/slot-set-and-return.md) links the [exact visual blank](hospital-care/surgery-and-cssd/ot-register-trace.md#blank-in-visual-form-order) and published CSSD record stages. It reuses patient/admission, stock/asset and custody distinctions; template signatures are not case acceptance, and original/rebooked slots and original/replacement pack histories remain separate. Current specimens, actual sign-off/use/return and discrepancy authority stay open; no universal identifier or full surgical model established.


[Owning candidate inventory](hospital-care/surgery-and-cssd/surgery-anaesthesia-recovery-candidates.md) extends the existing OT/CSSD home with Safdarjung assessment/consent, team/checklist, performed-note/anaesthesia and recovery candidates. No duplicate entity; list, arrival, assertion, performance, receipt and bill source remain separate. Candidates approved; [p11 sign-out observed fields](hospital-care/surgery-and-cssd/sign-out-checklist-trace.md#whole-page-and-observed-sign-out-fields-in-visual-order) and [record relationships](hospital-care/surgery-and-cssd/sign-out-checklist-trace.md#record-relationships-and-narrative-roles-and-timing) are accepted with their source/legibility limits. Elapsed validity and obscured lower first/second columns remain explicit; 37 U unchanged.

<a id="optional-website-and-enquiry-candidates"></a>

## Optional website and enquiry candidates

[Candidate inventory](support-operations/public-enquiries/README.md) reuses facility/party, professional credentials, person/booker/request, procurement/adoption and records concepts. Listing/profile, page/update/approval, enquiry/channel/purpose/recipient, requested versus confirmed appointment and vendor agreement/renewal/exit remain candidates. The [printed-order NIQ and completion-proof trace](support-operations/public-enquiries/niq-trace.md) now extends the accepted inventory. No formal entity model or universal identifier introduced; public information, actual availability, receipt and paid demand are distinct.

<a id="doctor-recruitment-support-candidates"></a>

## Doctor recruitment support candidates

[Candidate inventory](support-operations/recruitment/README.md#candidate-records-roles-and-handoffs) reuses doctor credentials/engagement, parties, workforce and procurement rather than creating a formal entity model. Vacancy/approval, applicant/claims/evidence, application/receipt, screening/verification, selection/offer, release/joining/site and later clinical privileges stay separate. Outside mandate, candidate permission, referral/source/duplicate conflict and fee/accepted service are candidates, not established records or paid demand. Inventory accepted; [actual printed-order application trace](support-operations/recruitment/application-trace.md#pages-1-to-4-in-actual-form-order), [distinct declarations](support-operations/recruitment/application-trace.md#distinct-declarations-on-pages-5-to-7), [employer NOC](support-operations/recruitment/application-trace.md#employer-noc-on-page-8) and [checklist](support-operations/recruitment/application-trace.md#page-9-checklist-in-its-own-order) now support documentary closeout review.

<a id="inpatient-medication-record-candidates"></a>

## Inpatient medication-record candidates

[Candidate inventory](hospital-care/medication/README.md#candidate-records-roles-and-boundaries) reuses patient/admission, note/prescription/dispensing, nursing pending work and safety homes. Medicine order and authorised version/change, supply/stock custody, administration attestation, omission/clarification and accepted pending ownership remain separate candidate concepts. Public blank, recorded care and observed care are distinct. Inventory accepted; [medicine order/administration home](hospital-care/medication/entities/medicine-order-and-administration.md) → [visual chart fields](hospital-care/medication/medication-chart-trace.md#blank-in-visual-order) and [missing evidence](hospital-care/medication/medication-chart-trace.md#what-the-chart-does-not-record-explicitly). No formal model or universal mandatory field list introduced.

<a id="emergency-arrival-and-responsibility-candidates"></a>

## Emergency arrival and responsibility candidates

[Candidate inventory](hospital-care/emergency/README.md#candidate-records-roles-and-boundaries) reuses patient/arrival, admission/ward receipt, transfer acceptance and records custody. Temporary versus verified identity, emergency/CR/UHID/IPD references, entrance versus team/packet receipt, recorded disposition, receiving acceptance and later correction remain separate candidates. Inventory accepted; [emergency reference/packet/acceptance home](hospital-care/emergency/entities/emergency-reference-packet-and-acceptance.md) → [p55 visual fields](hospital-care/emergency/handover-form-trace.md#page-55-in-visual-form-order) and [p56 continuation](hospital-care/emergency/handover-form-trace.md#page-56-in-visual-form-order). Initial assessment/register and current-authority gaps remain explicit. No new formal model, shared identity key or mandatory field list.

<a id="environmental-cleaning-exception-candidates"></a>

## Environmental cleaning exception candidates

[Candidate inventory](support-operations/cleaning/README.md#candidate-records-roles-and-handoffs) reuses workforce assignment/attendance, records authority and safety verification while keeping waste custody and CSSD release separate. Area/period/task, recorded work, signing role, observation/finding, notified recipient, accepted action and later recheck/closure remain distinct. Inventory accepted; [cleaning entry/exception home](support-operations/cleaning/entities/cleaning-entry-and-exception-follow-up.md) → [exact Annexure 5 visual fields](support-operations/cleaning/annexure-5-trace.md#actual-blank-in-visual-order) and [hypothetical handoff boundaries](support-operations/cleaning/annexure-5-trace.md#existing-homes-and-hypothetical-handoffs). Actual follow-up artifact/current local meaning/access/authority remain open. No formal model, mandatory field list or hygiene/safety conclusion.

<a id="setting-variations-without-new-entities"></a>

## Setting variations without new entities

The [bounded Jaipur OPD comparison](../research/comparisons/jaipur-opd-handoff.md) reuses patient/booker, request/arrival, local/source references, OPD and referral/custody homes. Channel, separate booker, optional identifier/type, registration actor and packet/recipient relationships vary by source; no new entity or mandatory schema accepted. [JSS rural/distributed evidence](../research/comparisons/jss-rural-distributed-care.md) remains a separate dated comparison, with its unavailable template/permissions gap retained.

<a id="staff-authority-policy-extension"></a>

## Staff authority policy extension

[Bounded staff access and clinical-authority study](../platform/access/evidence/README.md) extends existing credential/engagement and records-release homes. No new entity; individual grants, current scope, authorization specimens and change/removal receipts remain unverified. Policy statements do not select product roles or permissions.

<a id="dialysis-scheduling-and-attendance-candidates"></a>

## Dialysis scheduling and attendance candidates

[Accepted inventory](clinical-care/dialysis/README.md#candidate-records-roles-and-relationships) reuses person, facility, staff, asset, custody and payer definitions. The [owning slot fields](clinical-care/dialysis/slot-management-trace.md#slot-fields-in-visual-order) and [machine/booking/history relationships](clinical-care/dialysis/slot-management-trace.md#machine-slot-booking-and-history-relationships) are accepted with source limits; no new entity page. Local attendance/exception, clinical-delivery and payer linkage remain missing.

<a id="maternity-newborn-and-civil-birth-record-candidates"></a>

## Maternity newborn and civil birth-record candidates

[Accepted inventory](hospital-care/maternity-and-newborn/README.md#candidate-entities-and-record-boundaries) reuses person/party/admission/custody homes. The [mother reference fields](hospital-care/maternity-and-newborn/mcp-identification-trace.md#mother-reference-benefit-and-bank-prompts), [child record fields](hospital-care/maternity-and-newborn/mcp-identification-trace.md#birth-record-and-child-references) and [facility/referral fields](hospital-care/maternity-and-newborn/mcp-identification-trace.md#facility-register-date-and-referral-prompts) are accepted with source limits. No universal mother–baby key, separate maternity entity page or inferred receiving/civil completion.

<a id="blood-centre-and-component-record-candidates"></a>

## Blood-centre and component-record candidates

[Accepted candidate inventory and source roles](diagnostics/blood-services/README.md#candidate-records-roles-and-links) distinguish patient/sample/request, component/unit, supplier, stock/batch, storage/de-reserve and receiving/administration records. Reuses existing person/party/custody/operational homes; no new entity page. [Patient/supplier/unit/request fields](diagnostics/blood-services/storage-request-trace.md#patient-reference-group), [de-reserve fields](diagnostics/blood-services/storage-request-trace.md#conditional-de-reserve-group) and [blood-bank action fields](diagnostics/blood-services/storage-request-trace.md#blood-bank-action-group) are accepted with source limits. Hospital case record /requesting doctor terminology replaces our earlier generic candidate label.

<a id="facility-planning-and-commissioning-candidates"></a>

## Facility planning and commissioning candidates

[Accepted setup extension](organisation/facilities/planning-and-commissioning-inventory.md#candidate-records-and-genuinely-new-distinctions) reuses the starting owner/operator/premises/service/people concepts. Adds service brief versus resources, plan/completion/as-built distinctions, capacity/post versus ready bed/rostered person, equipment acceptance, utility/support readiness, financial-head scope and project opening authority. Actual [Delhi readiness-related letter](organisation/facilities/planning-and-commissioning-inventory.md#strongest-obtainable-next-artifact-and-open-questions) is now traced in [visible particulars](organisation/facilities/dfs-project-correspondence-trace.md#visible-particulars-in-page-order) and [requested-item relationships](organisation/facilities/dfs-project-correspondence-trace.md#requested-items-provenance-and-conditional-path), accepted with source limits. No new entity page or joined opening chain.

<a id="workforce-entry-to-exit-candidate-extension"></a>

## Workforce entry to exit candidate extension

[Owning lifecycle inventory](support-operations/workforce/workforce-entry-to-exit-inventory.md#candidate-records-fields-actors-and-unresolved-relationships) reuses people, engagement, assignment, credentials, authority/access, attendance, invoice/payment and custody homes. JIPMER project-staff blanks are a scoped core, with separate clinical-post initial joining and MMC ordinary-employee policy. [Normal-hospital gaps and employment types](support-operations/workforce/workforce-entry-to-exit-inventory.md#employment-types-and-remaining-normal-hospital-gap) remain explicit; inventory is accepted with source-fit limits. The [project/funder/remuneration/duration fields](support-operations/workforce/rec12-inclusion-request-trace.md#project-funding-remuneration-and-duration-group), [person/PI attribution](support-operations/workforce/rec12-inclusion-request-trace.md#joining-person-and-sender-attribution-group) and [enclosure relationships](support-operations/workforce/rec12-inclusion-request-trace.md#enclosures-and-record-relationships) are accepted with source-fit limits; no accepted system entry or paid salary inferred. No new entity page.

<a id="inpatient-dietary-and-meal-service-candidates"></a>

## Inpatient dietary and meal-service candidates

[Accepted inventory and record distinctions](support-operations/dietary/README.md#candidate-records-roles-and-relationships) reuse patient/admission/ward, staff/party, stock, billing and custody homes. Deoghar actual DIET LIST printing specimen, national public-hospital guidance, separate JIPMER service account and contractor tender stay distinct. [Ward/date and person/bed fields](support-operations/dietary/diet-list-trace.md#ward-and-date-fields-in-visual-order), [diet-header spans](support-operations/dietary/diet-list-trace.md#diet-grouped-headers-and-blank-shapes) and [change/receipt mappings](support-operations/dietary/diet-list-trace.md#mapping-and-evidence-gaps) are accepted with source limits; no accepted change, actual serving or paid claim inferred. No new entity page.

<a id="linen-laundry-custody-and-reconciliation-candidates"></a>

## Linen laundry custody and reconciliation candidates

[Accepted inventory](support-operations/linen/README.md#candidate-records-meanings-labels-and-links) reuses stock/assets/ward/party/service-payment/custody homes. AIIMS revised-tender transportation blank, Saideep policy and separate Patna piece-price schedule retain their own scope. [Date/item/quantity fields](support-operations/linen/transport-record-trace.md#date-time-item-and-quantity-fields-in-visual-order), [receipt/delivery attribution](support-operations/linen/transport-record-trace.md#received-and-delivered-attribution-fields) and [record relationships](support-operations/linen/transport-record-trace.md#field-to-record-relationships) are accepted with source limits; no actual movement, stock closure or paid service established. No new entity page.

<a id="facility-utilities-and-engineering-candidates"></a>

## Facility utilities and engineering candidates

[Owning candidates and observed fields](support-operations/utilities/README.md#obtainable-records-and-documented-actors) extend premises, asset/service/readiness, workforce, procurement and incident homes. CHC Barbil's actual complaint-log blank/own manual, separate historical ESIC contractor certification and Saideep utility plans retain their own scope. [New distinctions](support-operations/utilities/README.md#candidate-meanings-and-relationships) separate repair asset from affected service/location, fault from planned shutdown, allocation from accepted responsibility and repair from restoration/user acceptance/closure. No new entity page; inventory accepted with source limits. The [identity/serial fields](support-operations/utilities/complaint-log-trace.md#serial-equipment-location-and-complaint-fields), [event clocks](support-operations/utilities/complaint-log-trace.md#complaint-and-resolved-date-time-fields), [attribution](support-operations/utilities/complaint-log-trace.md#reporter-and-resolver-attribution-fields) and [record mappings](support-operations/utilities/complaint-log-trace.md#field-to-record-relationships-and-separate-comparator) are accepted with source limits; later continuing-problem evidence preserves the resolution assertion without claiming accepted responsibility or restored service.

<a id="patient-feedback-and-grievance-candidates"></a>

## Patient feedback and grievance candidates

[Owning candidate records and observed fields](support-operations/grievances/README.md#candidate-records-observed-fields-and-gaps) use AIIMS Bathinda's actual public form, charter and 20 August 2026 committee order; Saideep is the sole separately scoped process comparator. Reuse patient/case, bill/refund, records authority, workforce and incident homes. Complainant versus patient/authorized recipient, response receipt versus satisfaction, and individual resolution versus survey/quality analysis remain distinct. Inventory approved; [identity/contact fields](support-operations/grievances/bathinda-form-trace.md#identity-and-contact-fields-in-visual-order), [conditional category/attendant fields](support-operations/grievances/bathinda-form-trace.md#category-submitter-patient-reference-and-relation-fields), [status-panel distinction](support-operations/grievances/bathinda-form-trace.md#separate-empty-status-panel) and [record mappings](support-operations/grievances/bathinda-form-trace.md#field-to-record-mapping-and-authority-gaps) are accepted with source limits. No new entity page.

<a id="service-tariff-package-and-concession-candidates"></a>

## Service tariff package and concession candidates

[Owning inventory](finance/self-pay/tariff-and-concession-candidates.md#candidate-records-fields-actors-and-relationships) extends existing bill/payment/refund, payer/agreement and admission/category homes. ACTREC-published TMC 2026/previous tariff editions plus its OPD/IPD instructions distinguish published code/category figures from applied price, package scope, approved concession and paid amount. Printed/index/metadata dates, currency/operative scope, rate/discount authorization and old-bill transition rules remain explicit gaps. Inventory approved; [header grouping](finance/self-pay/tariff-grid-trace.md#observed-header-grouping-and-row-structure), [exact selected rows](finance/self-pay/tariff-grid-trace.md#exact-selected-rows-and-six-category-cells), [embedded units/dashes](finance/self-pay/tariff-grid-trace.md#embedded-units-dash-blank-and-zero-meanings) and [record/authority relationships](finance/self-pay/tariff-grid-trace.md#observed-fields-to-record-and-authority-relationships) are accepted with applicability limits. No duplicate billing entity page.

<a id="adult-icu-admission-handover-and-transfer-candidates"></a>

## Adult ICU admission handover and transfer candidates

[Owning records/roles and actual checklist](hospital-care/icu/README.md#candidate-records-observed-labels-actors-and-gaps) extend existing patient/admission/bed, nursing assignment, medication, transfer, discharge and authority homes. Safdarjung's listed 2025 adult ICU policy, separately dated nursing manual/transfer checklist and discharge policy retain their own scope; SCTIMST external-transfer consent is the sole comparator. Referral, authorized admission, arrival, accepted team/nurse responsibility and accepted destination/packet remain distinct. Inventory approved; [nine checklist items](hospital-care/icu/transfer-checklist-trace.md#all-nine-items-in-visual-order), [completer/receiver attribution](hospital-care/icu/transfer-checklist-trace.md#completer-and-receiving-nurse-attribution), [missing context](hospital-care/icu/transfer-checklist-trace.md#missing-identity-destination-clocks-and-references) and [record relationships](hospital-care/icu/transfer-checklist-trace.md#preceding-procedure-and-record-relationships) are accepted at the general-nursing/adult-ICU/source-date limits; later report receipt preserves the original deficit without implying review/task acceptance. No clinical criteria/priority tool or new entity page.

<a id="death-documentation-mortuary-custody-and-civil-registration-candidates"></a>

## Death documentation mortuary custody and civil registration candidates

[Owning candidates and actual preservation-request blanks](hospital-care/death-and-mortuary/README.md) reuse person/admission, unknown identity, discharge/death summary, records/representative authority/hold and civil-registration homes. AIIMS Gorakhpur request/forwarding is not mortuary receipt or release; MCCD, report/notification, Registrar entry and issued civil certificate remain separate. Sole civil comparator is existing Rajasthan research with its date/layout/refetch limits. Candidates approved; [p14 observed fields](hospital-care/death-and-mortuary/non-mlc-preservation-request-trace.md#observed-fields-in-printed-order), [record mappings](hospital-care/death-and-mortuary/non-mlc-preservation-request-trace.md#relationships-and-reused-record-homes) and [fictional CR correction history](hospital-care/death-and-mortuary/non-mlc-preservation-request-trace.md#one-fictional-request-with-a-cr-discrepancy-during-preparation) are accepted with request/custody/civil-event limits. No duplicate entity; 37 U unchanged.

<a id="patient-transport-and-ambulance-administration-candidates"></a>

## Patient transport and ambulance administration candidates

[Owning inventory and actual journey-claim blank](../journeys/referrals-and-transfer/ambulance-administration-candidates.md) reuse patient/admission/transfer acceptance, vehicle asset/readiness, workforce assignment and financial homes. CRH SOP plus separate allowance form; NHM programme page is the sole comparator. A claim row is not dispatch, receiving handover, trip completion, vehicle availability or payment. Candidates approved; [observed journey fields](../journeys/referrals-and-transfer/ambulance-duty-claim-trace.md#observed-journey-fields-in-printed-order), [four role/date blocks](../journeys/referrals-and-transfer/ambulance-duty-claim-trace.md#four-review-roles-dates-and-signature-space), [record mappings](../journeys/referrals-and-transfer/ambulance-duty-claim-trace.md#record-mappings-and-missing-evidence) and [overnight clarification](../journeys/referrals-and-transfer/ambulance-duty-claim-trace.md#one-fictional-overnight-journey-linked-claim-preparation) are accepted at source/purpose/date/attribution limits. Source/date/form-purpose gaps retained; no duplicate entity or new AI hypothesis.

<a id="abdm-identity-registry-and-consent-based-sharing-candidates"></a>

## ABDM identity registry and consent-based sharing candidates

[Owning source editions, candidates and lab-report route](../platform/records/abdm-identity-registry-and-sharing-candidates.md) reuse existing patient/person, facility/operator/premises/registration, doctor credentials, lab-report and release/representative-authority definitions. SOURCE HIP/HIU, care-context and FHIR names are documentary terms, not new research entities. Identity, linking, consent grant and actual receipt/authorized access/audit remain separate. Candidates approved; [request nesting](../platform/records/abdm-consent-request-trace.md#observed-nested-request-fields-and-group-membership), [status/artefact context](../platform/records/abdm-consent-request-trace.md#observed-consent-status-and-artefact-context) and [evidence mappings](../platform/records/abdm-consent-request-trace.md#record-mappings-and-separate-evidence-stages) are accepted with their source and execution-evidence limits. 37 U unchanged.

<a id="hospital-empanelment-and-renewal-candidates"></a>

## Hospital empanelment and renewal candidates

[Owning inventory and existing definitions](finance/private-insurance/hospital-empanelment-and-renewal-candidates.md#reuse-existing-definitions): applicant/operator/site, payer/administrator/authority, evidence packet, decision/agreement/listing and renewal/exit are distinct research candidates. Candidates approved; [A placeholders/clauses](finance/private-insurance/model-agreement-scope-trace.md#party-reference-and-authority-placeholders) and [two-branch version history](finance/private-insurance/model-agreement-scope-trace.md#one-fictional-operator-two-branches-and-a-preserved-request-history) accepted at historical/draft/source-scope limits. No new definitions; draft/execution and requested/agreed scope remain separate.

<a id="counter-registration-and-registration-queue-candidates"></a>

## Counter registration and registration-queue candidates

[Owning NIC inventory and next screen](patient-access/registration/nic-registration-queue-candidates.md) reuse patient, reception/attendance, consultation/note and financial homes. Local-person references, attendance, appointment/request, clinic token and registration-queue entry are distinct; generated output is not counter delivery or doctor acceptance. Candidates approved; [output fields](patient-access/registration/nic-opd-output-trace.md#observed-output-fields-in-visual-groups), [handoff mappings](patient-access/registration/nic-opd-output-trace.md#field-and-responsibility-mappings) and [original/reprint/later-attendance history](patient-access/registration/nic-opd-output-trace.md#one-fictional-returning-person-history) accepted with source/clip/reference/history/receipt limits. No reference-persistence algorithm, doctor receipt or new definitions/schema.

<a id="patient-medicine-issue-record-candidates"></a>

## Patient medicine-issue record candidates

[Owning inventory and next output](pharmacy/dispensing/patient-issue-record-candidates.md) reuses prescription/dispensing, patient, stock and financial homes. Kerala Ayurveda/ISM patient issue versus material transfer and Rajasthan billing/ordered-dispensed controls retain separate contexts. Candidates approved; [report fields](pharmacy/dispensing/patient-issue-report-trace.md#observed-report-fields-in-visual-order), [handoff mappings](pharmacy/dispensing/patient-issue-report-trace.md#field-and-responsibility-mappings) and [partial-supply mock](pharmacy/dispensing/patient-issue-report-trace.md#fictional-partial-supply-history-with-separate-supporting-evidence) accepted with K/source/date/language and mock-history limits. Unit/instruction/receiver and actual stock/payment joins remain questions.

<a id="monthly-workforce-pay-candidates"></a>

## Monthly workforce pay candidates

[Owning source-scoped inventory](support-operations/workforce/monthly-pay-candidates.md) reuses employment/attendance/party/payment homes. Routine NHM monthly salary preparation is distinct from project inclusion, public-employee master inputs, agency bill settlement and individual wage credit. Inventory accepted; [separate IFMS review/revert fields](support-operations/workforce/ifms-salary-revert-trace.md#main-control-observed-employee-level-fields) and [bill/reference/status context](support-operations/workforce/ifms-salary-revert-trace.md#parent-bill-period-reference-and-status-context) accepted with undated Initial-draft/state-software limits. Draft controls add a monthly type; readable payslip/adopted practice, accepted correction/payment and worker-credit joins remain missing.

<a id="facility-finance-and-accounting-close-candidates"></a>

## Facility finance and accounting-close candidates

[Owning private-family inventory](finance/accounting/README.md) extends existing bill/payment, allocation, supplier invoice and workforce homes to custody, bank/Tally reconciliation, advances and review/close. SRDCH2022 procedures and sole reused Goa audit retain different settings. Inventory approved with these limits; [ACC-10 sequence, mentioned contents and fictional unexplained-credit trace](finance/accounting/bank-reconciliation-procedure-trace.md) accepted at source-procedure limits. Procedure trace, not inspected BRS fields; account/period/authority/close gaps remain.

<a id="independent-laboratory-and-collection-centre-candidates"></a>

## Independent laboratory and collection-centre candidates

[One owning inventory](diagnostics/laboratory/independent-collection-centre-candidates.md) reuses request/specimen/report, facility party/site, staff and billing homes. NABL recognition template versus operating guidance and one commercial invitation remain separate; actual acceptance/access/settlement gaps persist. Inventory and five-search outcome approved at their limits; provisional JITM text only, no retries.

<a id="independent-community-pharmacy-business-candidates"></a>

## Independent community-pharmacy business candidates

[One owning PMBI inventory](pharmacy/dispensing/community-pharmacy-business-candidates.md) reuses party/site/registration, staff, prescription/dispensing, stock and billing/finance homes. Reference application/checklist and operating terms are not executed approval/licence, POS UI, stock receipt or settlement. Scheme incentive versions conflict; inventory approved. [A PDF7 source-terms/procedure trace](pharmacy/dispensing/supplier-expiry-return-terms-trace.md) accepted after recorded-outgoing/payment-evidence corrections, with separately evidenced fictional receipt/return/credit and no actual operating layouts.

<a id="paid-independent-home-care-operations-candidates"></a>

## Paid independent home-care operations candidates

[One owning inventory](clinical-care/home-care/paid-independent-home-care-candidates.md) adds Apollo terms/service family and sole Sunlife business-model comparator to existing home-care/workforce/record/finance homes. Source consent/platform/independent-professional/payment claims differ from actual authority, shift/attendance, received handover and bank credit. No operating blank obtained; candidates accepted at stated limits.

[OT→recovery→receiving ward/ICU bounded candidate outcome](hospital-care/surgery-and-cssd/surgery-anaesthesia-recovery-candidates.md#recovery-to-receiving-unit-bounded-discovery--18november2026) adds no new entity/field: no verified recovery blank after five searches, five-search outcome approved; same-manual NM1108a follow-up found no linked/obtained public blank, with fragment/section mismatch limits recorded in its owning outcome.

[Empirical handover candidate E1](hospital-care/surgery-and-cssd/surgery-anaesthesia-recovery-candidates.md#empirical-indian-perioperative-handover-candidate--18november2026) is study-level selection evidence, not a new routine receiving form, accepted-task field or validated local AI assessment. JMMCRI blank lead closed at inspected-link limits.

[E1 full methods/selected administrative findings](hospital-care/surgery-and-cssd/measured-perioperative-handover-evidence.md) distinguish patient-associated study entries from staff/handovers, information communicated from accepted tasks, and duration categories from total effort. Full review accepted after wording corrections; Indian-affiliated, actual study hospital/recruitment setting unconfirmed. No new field/entity or local AI validation.

<a id="census-and-operating-return-candidates"></a>

## Census and operating-return candidates

[Candidate inventory](../platform/records/census-and-operating-return-candidates.md) reuses patient/stay/ward/facility/record-authority concepts. No new entity or accepted daily movement/bed-capacity field definition. Candidates approved; [selected C1 trace](../platform/records/community-hospital-operating-return-trace.md) distinguishes printed aggregate fields from mock movement/cutoff/authority/version evidence; trace accepted at historical/source-field and conditional-example limits.

<a id="opd-downtime-and-restored-source-candidates"></a>

## OPD downtime and restored-source candidates

[MMC/SAMT bounded lead outcome](../research/software/mmc-opd-downtime-candidates.md) reuses patient/OPD, source identifiers, record/version/custody, staff authority and billing/allocation homes. No temporary-reference crosswalk, paper/digital precedence, reconciliation field or restored-use acceptance established; MMC outcome accepted; finite NIC outcome accepted at malformed-query/incomplete-access limits, with no suitable operating artifact obtained.

<a id="remote-outpatient-consultation-candidates"></a>

## Remote outpatient consultation candidates

[One eSanjeevani candidate record](patient-access/registration/remote-outpatient-consultation-candidates.md) reuses patient/OPD, helper authority, clinician/organisation, source identity/token, record/version/custody, referral/receipt and payment homes. Queue, clinician contact, issued document and accepted onward work differ; no new entity/schema, current local use or detailed field trace. Candidate evidence accepted only at legacy-text/public-FAQ/programme-model/access limits; channel remains incomplete.

<a id="management-decision-action-and-review-candidates"></a>

## Management decision action and review candidates

[One AIIMS commissioning-progress candidate family](organisation/facilities/management-decision-action-review-candidates.md) reuses organisation/roles, source meeting/item/version, resources, action and review concepts. Explicit reference and report noting do not prove accepted ownership, spending, independent verification or closure. M1/M2/M3 selection approved; completed source-field/reference case and chronology in the same owner establish formal expectation, institution-published progress and recorded report consideration, and are accepted at stated scope/date/version/authority/result limits. No new entity, universal governance structure or signature rule.

<a id="staff-health-work-status-and-cover-candidates"></a>

## Staff health work-status and cover candidates

[One CMC staff-health source home](support-operations/workforce/staff-health-work-status-and-cover-candidates.md) reuses person/employment, confidential care record, work-status communication, credentials/privileges, roster/cover and access concepts. Named records are not inspected fields; employer role does not imply clinical-record access, and exposure/absence implies no automatic work/pay/privilege/access outcome. H evidence accepted only at public service/procedure/record-name level; no controlled policy, usable blank/current disclosure mandate or accepted-cover chain. No further CMC trace/retry, new entity or role matrix.

<a id="opening-funding-budget-and-use-candidates"></a>

## Opening funding budget and use candidates

[Accepted bounded commercial Jupiter Dombivli candidates](finance/accounting/commercial-project-funding-and-commissioning-candidates.md) reuses issuer/operator/site/project, funder/borrower/recipient, purpose/period/use and resource acceptance concepts. Same-name/brand/security is not verified allocation, and planned/fitted-out/operational beds differ; no new entity schema.

[One AIIMS Bhopal/PMSSY candidate record](finance/accounting/opening-funding-and-use-candidates.md) reuses organisation/project/site, funding approval/purpose, recipient/agency, period/ledger/use/payment and resource acceptance concepts. Approval scope and institutional-period grant use are not one closed project balance; no borrower/debt/charity entitlement or new schema inferred. F1/F2 accepted only at historical capital-approval-description and institution-period audited grant-use scope; no deeper trace/example/current-cost inference/funding hunt.

[Clinical-care decision/representation candidate](../platform/records/clinical-care-consent-candidates.md) reuses existing person/episode, authority, source/version, attributed action and receipt concepts; no usable blank fields, new schema or universal kin authority established.

[UP108 transport/handover candidate](../journeys/referrals-and-transfer/up-108-transport-handover-candidates.md#actors-associations-and-missing-receiving-work) reuses person/episode, referral/receipt, workforce/vehicle readiness, attributed action and record/version homes. Dispatch/trip/unit/patient/payment references and record recipient/care receiver remain distinct; no new entity or schema.

[Dated session-change candidate](patient-access/registration/session-change-notice-candidate.md) reuses doctor engagement/scope/roster and appointment/arrival/receipt homes. An issued hospital-hours instruction and copy list do not prove qualified cover, staff/patient receipt or a consultation; no new entities or fields.

<a id="proposed-logical-foundation-dictionaries"></a>

## Proposed logical foundation dictionaries

**30 November 2026:** three existing owners now specify the logical foundation without changing the68clinical definitions: [organisation/work/service dictionary](organisation/dictionary.md#logical-organisation-people-and-service-dictionary), [contacts/identifiers/patient associations](patient-access/contact-and-identifier-dictionary.md#logical-contacts-identifiers-and-patient-association-dictionary) and [identity/access/decision/disclosure dictionary](../platform/access/dictionary.md#logical-identity-access-approval-and-disclosure-dictionary).54proposed definitions/417additional field rows inherit Common+Provenance; not54selected tables or a full all-domain schema. Original person/local registration/source evidence reused. Each field has logical type/R-C-O/reference/policy and record-level conditions. [Integration/backend contracts](../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint) own bootstrap, ownership, queries/commands and remaining physical/domain decisions. No new entity files, SQL or implementation.

## Extracted design reading path

These sections now have one canonical owner:

- [Concepts](concepts.md)
- [Specialty coverage](specialty-coverage.md)
