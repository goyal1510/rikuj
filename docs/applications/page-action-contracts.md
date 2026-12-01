# Page action contracts

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="page-actions-records-and-proposed-authority"></a>

## Page actions records and proposed authority

**30 November 2026 — expressly requested documentary mapping.** This extends the190-page candidate catalogue with records used, writers and distinct view/change/approve/share responsibilities. It is a **C: proposed access and ownership design for review**, not installed permissions, current Indian law, observed staff authority, SQL/RLS, API code or migrations. Functional abbreviations below describe duties, not fixed job titles, new teams or a finished role hierarchy. A small clinic may combine duties in one person; a hospital may split them. Combination does not silently waive the action checks or any selected independent-approval policy.

**Reading order:** [scope and action rules](#scope-and-action-rules) → [functional capacities](#functional-capacity-legend) → [record bundles and source owners](#record-bundles-and-coverage-status) → [all-page action mapping](page-record-mapping.md#all-page-record-and-action-mapping) → [approval and sharing decisions](#approval-sharing-and-separation-of-duties) → [worked allow-deny checks](#paper-access-and-ownership-checks). [Dashboard/KPI/report/insight contracts](reporting-and-insights.md#dashboards-kpis-reports-and-insights) extend the reporting rows without claiming a measured or implemented dashboard.

<a id="evidence-and-design-boundary"></a>

### Evidence and design boundary

The saved [staff authority study](../platform/access/evidence/README.md#published-authority-boundaries) distinguishes credential/clinical scope, individual record view/entry/alteration, authorship and external release in one institution's dated policies. The [records-release owner](../platform/records/entities/release-authority-custody-and-hold.md#request-and-authority) distinguishes request, claimed relationship/ID, source selection, approval, actual release and receipt. These support separating actions; their committees, sign-off periods, retention durations and named approvers are **not** copied into our product as universal rules. No current legal/clinical authority conclusion or actual grant is established. Existing field/source owners are retained; no fresh regulatory source search is needed to propose this mapping.

<a id="scope-and-action-rules"></a>

### Scope and action rules

1. **View (V)** means allowed projection of relevant records/fields for the stated job and purpose. It is not a right to every field on a patient/party/person, every linked attachment, all sites, export or external disclosure. Identity particulars, clinical narrative, sensitive HR, financial detail and audit evidence need independently restricted projections. Lists, counts, autocomplete, previews, reports and downloads must obey corresponding scope.
2. **Change (C)** means the stated create/entry/correction/action against the named owning records. It never means unrestricted SQL update, deletion, modification of system audit columns, replacement of source evidence or rewriting a signed clinical note. Revisions/addenda/financial correction paths preserve the original and actual actor; exact technical mechanism is later design.
3. **Approve (A)** is a separately attributable decision such as clinical sign-off, report release approval, financial approval or access grant. Where shown, the function is eligible **only with a current applicable delegation/scope**. Recording a payer's outside decision is not approving that decision locally. A dash means this page introduces no approval action, not that a related workflow needs no approvals.
4. **Share (X)** means copy/export/publication to a recipient beyond ordinary authorised navigation. The X contracts below name both the initiating/issuing function and checks. A page supporting a request does not thereby allow disclosure. Internal links recheck the target's access; forwarding a link does not extend authority.
5. **Proposed default: no action is permitted without an applicable explicit authority/grant; unlisted functions/actions do not inherit permission.** The function labels below are eligible duties, not actual grants. Access needs an active actor/account, enabled contracted service where applicable, relevant business/facility/site scope, job/action authority and record-purpose relationship; clinical actions additionally require appropriate individual clinical scope. A department, source reference, shared phone, owner title, roster, council registration, account login or database schema cannot establish all of these.
6. **Proposed multi-site default for review:** a full combined record spanning sites requires authority for all restricted site portions. A user with one site's scope may see a separately authorised limited projection, not the unrestricted combined record. The projection must be explicitly designed; silently dropping restricted facts can mislead clinical/financial interpretation. Group aggregate authority, if separately granted, does not grant identifiable drill-down. Independent operators remain separate even at the same premises.
7. Patient/helper/partner contexts require an applicable subject/relationship/purpose and permitted versions. A patient-facing account is not a staff clinical writer. A claimed parent/spouse/guarantor/contact/collector relationship is not blanket representative authority. Specific minor/guardian, incapacity, sensitive-record and exceptional-access policy remains unresolved; do not invent a universal age threshold or relationship rule.
8. Requesting, recording evidence, verifying it, deciding and executing are distinct actions. Unknown authority/source remains explicitly unverified; preserve a supplied record without claiming it accepted or authorising the disputed action. These are application-action gates, not instructions to deny or postpone clinical care. Emergency/exceptional access needs a separate purpose/time/review policy before implementation; no automatic bypass is chosen.
9. A service/automation actor, integration or AI output receives no general access from its technical credentials. Its permitted purpose/record/action limits, attribution and human review must be specified. Actual system writer, clinical author/performer, decision maker and recipient are separate.

<a id="functional-capacity-legend"></a>

### Functional capacity legend

Every capacity below needs the scope checks above; abbreviations are compact documentation labels, **not production permission strings**. A listed viewer can see only the row's limited data needed for that job. `+` lists potentially eligible functions, not automatic grants to their union. `SELF` and `EXT` are separate from staff roles.

| Code | Function and boundary |
| --- | --- |
| ENTRY | Access gateway user; may view only public sign-in/help material until authorised |
| SELF | Signed-in person managing their own non-clinical account/preferences; does not establish a patient relationship |
| REG | Patient registration/administrative particulars function |
| IDREV | Designated registration correction/identity-review function; no automatic merge authority |
| SCHED | Appointment/arrival/service-schedule coordination |
| CLIN | Authorised clinical contributor for the record/service, not every employee called doctor |
| CSIGN | Specifically authorised clinical signer/decision maker within individual scope |
| NUR | Authorised nursing contributor for accepted care responsibility |
| ADMIT | Admission/stay administration |
| WARD | Assigned ward/care coordinator; limited administrative/care-routing projection |
| COL | Laboratory collection/receipt/custody function |
| LAB | Analytical laboratory work/result-entry function |
| LAUTH | Authorised laboratory report reviewer/signatory/release-decision function |
| IMG | Imaging acquisition/scheduling function |
| IAUTH | Authorised imaging report author/reviewer/signatory |
| PHARM | Authorised pharmacy dispensing/supply function |
| STORE | Stock custody/receipt/count/issue function |
| BUY | Purchasing preparation/co-ordination function |
| BILL | Charge/estimate/bill/funding-packet preparation function |
| CASH | Actual collection/receipt/cash custody function |
| FPOST | Authorised financial posting/allocation/reconciliation function |
| FAPP | Delegated financial approval function; amount/action/site/period limits must be selected |
| HOME | Home-service coordinator; limited required clinical/operational projection |
| FIELD | Assigned competent professional for the particular home/field task |
| CUST | Records/document custodian and release executor; custody alone does not approve disclosure |
| RAPP | Delegated record-disclosure decision function with applicable authority basis |
| COORD | Scoped information-request/referral/partner-work coordinator |
| HR | Authorised workforce/engagement/attendance function; sensitive employee/pay fields separately scoped |
| SERVICE | Equipment/facilities/support-service function for assigned work; not generic clinical access |
| LEAD | Authorised workload/allocation lead for a specified function, not universal supervisor access |
| MGMT | Specifically scoped management aggregate/report viewer; identifiable detail and export separate |
| CONFIG | Delegated configuration maintainer; no clinical/signing/financial authority from configuration power |
| ACCESS | Delegated account/access approver or provisioner, with request/decision/execution separated |
| GOV | Designated audit, data stewardship or indicator/report-definition governance function |
| PAT | Authenticated patient or explicitly authorised representative, within subject/action/purpose limits |
| EXT | Authorised external partner acting on the specific accepted relationship/work item |
| OPS | Our company's service operations; no default patient-chart access |
| SUPPORT | Specifically authorised time/purpose/customer-limited support assistance |
| PUB | Approved public-content maintainer/publisher, separate from clinical staff authority |

<a id="record-bundles-and-coverage-status"></a>

### Record bundles and coverage status

A bundle is a reading/writing shorthand, not a new aggregate table, shared patient master or all-or-nothing permission. **D** identifies exact proposed clinical-dictionary definitions; **F** foundation conceptual records/boundary contracts; **C** existing research concepts whose detailed logical/action model remains incomplete. Each mapping row narrows the bundle to its named operation/subset. This makes gaps visible instead of inventing detailed tables for every sidebar page.

| Bundle | Named records used and status | Existing primary owner |
| --- | --- | --- |
| IDENT | D `person`, `patient_record`, `source_association`; F issuer-scoped identifier, purpose-specific contact/related-person association and correction evidence | [Patient/registration foundation](../domains/patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration); [dictionary](../domains/clinical-care/dictionary/README.md#clinical-erd-data-dictionary) |
| BOOK | D `service_session`, `appointment_request`, `appointment`, `appointment_session_link`, `attendance`, `appointment_attendance_link`; F offered service/site | [Reception workflow/fields](../domains/patient-access/registration/README.md#patient-registration-and-appointments-workflow-review) |
| CARE | D `clinical_contact`, `clinical_participation`, `anatomical_target`, `finding`, `clinical_assessment`, `assessment_finding_link`, `finding_target_link` | [Clinical dictionary](../domains/clinical-care/dictionary/README.md#clinical-erd-data-dictionary) |
| PLAN | D `plan_version`, `plan_item_intent`, `plan_item_version`, `plan_revision_link`, `plan_intent_replacement_link`, `plan_item_target_link`, `plan_assessment_link`; C structured prescription/order semantics beyond reviewed slice | [Clinical ERD](../domains/clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-conceptual-erd-three-connected-views) |
| WORK | D `performed_work`, `work_plan_link`, `work_target_link`, `work_evidence_link`, `work_specimen_link`; C specialist actual-work detail | [Performed work dictionary](../domains/clinical-care/dictionary/plans-and-work.md#performed_work) |
| EVID | D `evidence_version`, `evidence_revision_link`, `contact_evidence_link`, `assessment_evidence_link`, `review_evidence_link`, `clinical_review`, `assessment_review_link`, `plan_review_link`; F storage object | [Evidence/review dictionary](../domains/clinical-care/dictionary/evidence-and-review.md#evidence_version) |
| DECIDE | D `scoped_care_decision`, `plan_item_decision_link`, `work_decision_link`, `decision_evidence_link`, `decision_communication_link`, `communication` | [Care-purpose decision dictionary](../domains/clinical-care/dictionary/decisions-and-communication.md#scoped_care_decision); legal/access authority is a separate foundation contract |
| NEXT | D `follow_up_item`, `follow_up_plan_item_link`, `handoff_record`; C detailed coordination/task/conversation/assignment states | [Clinical continuation dictionary](../domains/clinical-care/dictionary/plans-and-work.md#handoff_record) and [cross-business handoffs](../journeys/connected-businesses.md#same-patient-connections-across-five-businesses) |
| STAY | D `inpatient_stay`; C allocation, physical movement/ward receipt, nursing assignment, discharge-summary/departure/bed-readiness operational detail | [Hospital stay workflow](../domains/hospital-care/admission/README.md#hospital-stay-and-discharge-workflow-review) |
| MEDADMIN | C nursing/medicine-order/administration/clarification records; D related PLAN/WORK/EVID only where applicable | [Inpatient medicines](../domains/hospital-care/medication/README.md); no complete medication-administration schema claimed |
| LABREC | D `specimen`, `specimen_custody`, `specimen_derivation_link`, applicable WORK/EVID; C accepted request/item/accession/test/result/report-release detail | [Laboratory](../domains/diagnostics/laboratory/README.md), [report release](../domains/diagnostics/laboratory/report-release.md) |
| IMAGE | C request/study/acquisition/report/release and external archive links; D applicable WORK/EVID/review | [Imaging](../domains/diagnostics/imaging/README.md) |
| SUPPLY | D `product_definition` and applicable WORK/EVID; C prescription/supply line/return/fulfilment and retail transaction context | [Pharmacy](../domains/pharmacy/dispensing/README.md) |
| STOCK | C product/batch/location balance/movement/count/discrepancy; D product/device definitions when relevant | [Procurement and inventory](../domains/support-operations/procurement/README.md) |
| PURCHASE | C indent/order/version/receipt/supplier return/credit/invoice acceptance | [Procurement](../domains/support-operations/procurement/README.md) |
| MONEY | D `estimate_version`, `estimate_plan_item_link`, `estimate_charge_link`, `charge_item`, `charge_work_link`, `bill`, `bill_item`, `bill_item_charge_link`, `collection`, `payment_allocation`, `refund_request`, `refund_decision`, `refund_payout`, `refund_request_collection_link`, `refund_payout_collection_link`; C adjustments/full ledger/settlement/close outside slice | [Financial synthesis](../domains/finance/self-pay/README.md#charges-funding-payments-and-reconciliation-workflow-review) and [dictionary](../domains/clinical-care/dictionary/README.md#clinical-erd-data-dictionary) |
| FUND | C arrangement/policy/scheme/beneficiary evidence, verification/preauthorisation/claim/query/payer decision and partner receivable context | [Funding-route owners](../domains/finance/self-pay/README.md#common-flow-and-parallel-funding-routes); not new generic coverage/claim SQL tables |
| HOMECARE | C request/assessment/accepted arrangement/schedule/assignment/service occurrence/cover; D applicable CARE/PLAN/WORK/NEXT | [Home care](../domains/clinical-care/home-care/paid-independent-home-care-candidates.md) |
| DEVICE | D `product_definition`, `device_unit`, `device_use`, `device_custody`; C maintenance/restoration/rental obligation detail | [Clinical dictionary](../domains/clinical-care/dictionary/specimens-and-devices.md#device_unit), [support inventory](../domains/support-operations/working-inventory.md#support-operations-working-inventory) |
| RELEASE | C requester/authority verification, permitted selection, disclosure decision/execution/recipient receipt, custody/hold/correction work; D referenced EVID/communication, not a substitute for disclosure authority | [Records custodian/release owner](../platform/records/entities/release-authority-custody-and-hold.md) |
| PEOPLE | F person, engagement, site/service assignment, credential/check/local-scope decision; C detailed attendance/payroll interfaces | [People/authority foundation](../domains/organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people) |
| SUPPORTREC | C equipment/facility/service request, work/restoration, incident/grievance and separate custodians | [Support operations](../domains/support-operations/working-inventory.md#support-operations-working-inventory) |
| SETUP | F party/operating responsibility, establishment, site/site use, department/service/session and their scope/evidence; C approved rate/template/code configuration | [Setup](../domains/organisation/facilities/README.md#first-area-workflow-and-data-review) |
| IAM | F account/actor, current action/scope grant, delegation, representation, support access, change/removal evidence; C final policy/provisioning/session model | [Authority distinctions](../platform/access/evidence/README.md#published-authority-boundaries); dictionary `@actor` is a boundary, not implemented IAM |
| PERSONAL | C own preferences, notifications, saved views and minimal help request | [Software user/purpose research](audiences-and-boundaries.md#candidate-user-and-purpose-map) |
| EXCHANGE | C scoped request/payload/version/delivery/acknowledgement/retry/exception and connection metadata | [Cross-business connections](../journeys/connected-businesses.md#same-patient-connections-across-five-businesses) |
| ANALYTICS | C metric/report definition/version, scoped aggregate/query/run/as-of, saved selection/export, human-reviewed insight provenance | [Reporting contracts below](reporting-and-insights.md#dashboards-kpis-reports-and-insights); not approved analytics tables or a BI deployment |
| COMPANY | C customer/service agreement/onboarding/support/usage/incident/support-access records; limited IAM/EXCHANGE | [Application boundary comparison](navigation-and-page-catalogue.md#compare-applications-without-multiplying-products) |
| PUBLIC | C approved public facility/service/location content and enquiry/request; link to BOOK only after accepted processing | [Public surface comparison](navigation-and-page-catalogue.md#compare-applications-without-multiplying-products) |

`D` means dictionary-defined, not database-backed; `F/C` do not mean nonexistent knowledge. Retained source forms and conceptual research can explain their purpose without a completed field/constraint design. No all190pages→68tables claim is made. Shared person/evidence/communication links are always purpose-scoped; associating an existing record is itself a checked write, never implicit permission to all of its other associations.

<a id="disclosure-contract-legend"></a>

### Disclosure contract legend

| X code | Who can request/execute, what can leave, and approval boundary |
| --- | --- |
| X0 | No copy/export/publication from this page proposed. Authorised internal navigation still checks target. Owning page may expose a separately approved disclosure path |
| XR | Authorised treating/source function or CUST may request; RAPP decides the exact permissible subject/items/version/recipient/purpose with source authority; CUST or explicitly delegated issuer executes. Recipient/expiry/withdrawal/future-access policy and authority basis must be resolved. Downloading an issued copy cannot be assumed reversible |
| XF | BILL/CASH/FPOST may issue only applicable permitted bill/receipt/statement/payment evidence to the entitled recipient; sensitive/payer/external scope and unusual financial disclosure require delegated decision. This is neither a full-chart release nor a right to disclose bank/HR details |
| XP | PAT views/downloads only information explicitly permitted for that subject/representative purpose and released by its source owner. Patient-requested outward sharing follows the applicable selected sharing authority; app account alone cannot authorise every copy |
| XE | COORD/EXT supplies or receives only the authorised bilateral request/packet/version. External supplier response is not authorisation to receive unrelated chart/other partners' work. Clinical/disclosure approval still uses XR where needed |
| XA | GOV or specifically delegated report exporter may export the permitted projection/run after selected disclosure/export policy; MGMT view alone is not export authority. Identifiable export needs its own basis and recipient/selection controls, not automatic deidentification |
| XC | CONFIG/ACCESS/GOV exports only authorised configuration/audit evidence for the stated purpose with restricted personal/security detail; no raw secrets, password/token dump or clinical data implied |
| XS | SELF/PAT/OPS may supply the minimum support evidence; SUPPORT/OPS may forward only an approved minimised selection. Accessed chart content cannot be casually pasted into tickets, logs or messages |
| XU | PUB may publish approved non-sensitive public content; an independent publishing decision may be required by selected policy. Clinical record and enquiry personal data are excluded |

<a id="approval-sharing-and-separation-of-duties"></a>

### Approval sharing and separation of duties

These are **recommended design boundaries**, not current configured rights. The named function must be mapped to an accountable delegated individual/service scope before implementation. Approval records, effective dates, exceptions and source decisions are F/C gaps where not covered by the clinical dictionary. Do not represent a clinical disclosure/access approval as `scoped_care_decision`; that dictionary record captures a particular care-purpose statement, not universal legal authority or IAM.

| Action | Proposer / fact writer | Eligible decision / executor | Proposed boundary and remaining policy choice |
| --- | --- | --- | --- |
| Routine patient particulars and disputed identity | REG records reported facts; IDREV reviews a conflict | IDREV delegated administrative decision; source writer executes permitted correction | Define routine versus disputed correction and proof handling; no merge/deletion algorithm or automatic dependent-record rewrite |
| Arrangement, capacity override and arrival | SCHED/REG records its own step | Service/schedule delegate for exception; receiver records actual receipt | Define changes/cancellation/no-show evidence separately; do not make a booked clinician the automatic actual contributor |
| Clinical entry/signature/addendum | Actual competent CLIN/NUR/performer or attributable recorder | Applicable authorised author/signer; cover/countersign requirements only if selected for that scope | Self-authorship/signature can be legitimate; do not impose universal two-person clinical signing. No admin overwrite of author/source |
| Treatment decision and patient statement | Clinician records recommendation; actual stating person/source capacity retained | Clinical authority and subject/representative authority separately evaluated | Recording refusal/uncertainty does not prove authority or impose a universal care gate |
| Laboratory/imaging release | Competent drafter prepares exact version | LAUTH/IAUTH delegated scope signs/approves; authorised issuer releases to approved recipient | Technician/collector cannot approve by role label alone; amendments preserve old/new and route new review |
| Clinical packet/shared copy | Treating/requesting function proposes narrow selection | RAPP applies applicable basis/restrictions; CUST/delegated issuer executes and records recipient/receipt | Source sign-off is not disclosure approval. Whether one person can hold both disclosure duties depends on selected policy; no copying one hospital's approver list |
| Rate override, posted correction, refund, payment or bank/payee change | BILL/CASH/FPOST prepares actual source/basis; requester supplies evidence | FAPP delegated financial decision; authorised posting/payout executor separate action | Recommend independent approval for sensitive changes. Exact actions/limits, sole-operator exception path and compensating review unresolved; no silent self-approval default |
| Purchase/stock disposition | BUY/STORE/PHARM prepares own evidence | Delegated procurement/stock decision plus FAPP for monetary effects | Physical disposal, stock correction, supplier credit and payment/refund need their own evidence; not one approval flag |
| Staff clinical scope versus system access | Credential verifier/clinical lead proposes scope; access requester names actions/site | Clinical delegate grants practice scope; ACCESS approves/provisions account rights under separate delegation | Grant requester must not self-elevate; employment/credential/roster cannot automatically grant clinical or system powers |
| Support access | SUPPORT requests named purpose/time/customer/action scope | Separately delegated customer/platform authority decides; provisioner records execution/expiry/removal | No permanent support super-user or casual impersonation; extraordinary assistance details remain open |
| Export/report publication/metric definition | Report owner proposes definition or export selection; SELF saves personal view | GOV/business data owner approves definition/disclosure within delegated policy; authorised exporter executes | Metric formula/benchmark change is not a personal display preference. Saved view cannot widen source scope; scheduled delivery must recheck recipient authority |
| Retention/hold/recovery/destruction | CUST/GOV proposes item/class/action with evidence | Applicable delegated records/stewardship authority; approved executor records actual action | No current retention interval or legal basis selected; recovery is distinct from destructive disposition; neither uses a generic admin delete right |

**Revocation/change proposal:** re-evaluate future requests when duty/site/representation/service/delegation changes or expires; terminate corresponding sessions/cached access/undelivered links as selected policy requires. Existing downloaded copies are not automatically recalled. Preserve action history, signed evidence and actual facts after a worker leaves; ending a site assignment need not end other valid assignments. Cache invalidation, active upload/download, scheduled reports and in-flight approved work need explicit technical/operating contracts before implementation.

<a id="paper-access-and-ownership-checks"></a>

### Paper access and ownership checks

These are **documentation examples**, not executed access tests. Each grant/assignment is explicitly assumed; unknown grants are not invented. Their purpose is to check that the proposed map can distinguish allow from deny and an unresolved decision.

| Case | Proposed allowed action under stated assumed scope | Denied or unresolved action; what would permit it |
| --- | --- | --- |
| Clinic receptionist registers Asha | With REG scope for clinic A, create local patient facts, appointment request and arrival; use allowed contact purpose | Cannot edit clinical assessment, mark report reviewed or export entire chart. Appropriate clinical/source/disclosure authority is separate |
| Doctor and note recorder differ | With clinical scope and care relationship, Dr Rao signs their own attributable note; recorder captures with actual source author | Recorder cannot become performer/signer from `created_by`; corrected note uses authorised addendum, not user-profile admin edit |
| Same doctor covers two sites | Assumed assignments/clinical scope at A and B permit the relevant site work | A-only staff cannot view unrestricted A+B combined record. A limited A projection needs explicit design/authority; no implicit union. Exact combined-record policy remains proposed |
| Collector versus report authoriser | Assumed COL records collection/custody; assumed LAUTH reviews/releases that lab's correct version | COL cannot sign report by uploading it. Outside report authorship remains outside; clinic CLIN records separate review |
| Payer desk prepares packet | Assumed BILL/funding scope views minimal claim/service/amount and requests selected clinical evidence | Cannot silently send full chart or approve payer outcome. Need XR selection/authority and delegated submission; actual payer decision recorded as external |
| ₹1000 refund request | Assumed requester records source collection and requested amount; FAPP separately decides; executor records confirmed payout | Requester cannot assume approval, change payee and mark credit based on a button. Selected independent-check policy and confirmed evidence required; no entitlement inferred |
| Home-care allocation changes | HOME may propose cover; competent FIELD sees necessary assigned work and records own acceptance/service | Changing schedule cannot rewrite prior performer or assert next professional accepted care. Clinical scope and accepted handoff still required |
| Helper books, but lacks medical-record authority | Assumed booking-purpose representation permits appointment request | Cannot download released clinical report solely from spouse/shared phone/paid-by relationship. Need applicable subject/action authority; no universal consent/age rule chosen |
| Independent partner receives report version | Assumed recipient/relationship scope permits that exact released selection and receipt evidence | Cannot browse patient's other-business records or obtain amendment without separately permitted new selection/delivery; sending new report needs source authority |
| Owner sees finance dashboard | Assumed MGMT aggregate scope permits totals and defined comparison | Cannot open individual clinical/HR content, approve own payout or export identifiable contributors without those separate rights |
| Company support receives issue | Assumed OPS ticket scope permits minimal diagnostic facts and access request | Patient reference in ticket is not support chart access. Explicit customer/purpose/time/action assistance and separate approval/provisioning required |
| Permission ends while report/link waits | Previously accepted request/history remains attributable | Future scheduled report/download/send cannot rely only on old saved scope; evaluate current recipient/access and selected in-flight completion policy |
| Signed clinical version later amended | Authorised source author/signatory creates attributable correction/version; clinical reviewer reviews exact changed version | Custodian or dashboard refresh cannot overwrite old facts or retroactively assert prior recipient reviewed the amendment |
| Failed duplicate request/payment retry | Authorised actor can request retry/status check against same operation/source evidence | No second collection, actual work or release solely from retry. Idempotency/confirmation/side-effect policy remains a required contract |

<a id="completion-and-remaining-design-decisions"></a>

### Completion and remaining design decisions

All190catalogue pages now have an explicit read/write/function/decision/disclosure mapping, with D/F/C coverage and source-owner links. This is a proposed documentary policy contract, not190implemented permission checks or a finished per-field production access matrix. Dashboard/KPI/report/insight requirements now extend the reporting mappings; they were not already complete in the earlier research.

Before physical setup, decide: accountable people/delegates behind functions and site/purpose scope; routine versus exceptional correction; applicable source/disclosure/representative authority; clinical signing/cover; financial source/approval/independent checks; approved multi-site projection policy; support/time/expiry/revocation and export rules; exact field projections and source-state transitions; ownership of incomplete domain records; metric definitions/data-quality/time/freshness contracts and which are feasible from actual captured facts. Fixed role names, dot permission identifiers, allowed status values, policy configuration storage and enforcement/transactions are later implementation design. Hosting remains end phase, staff feedback later and target open.

**Subsequent authorised refinement:** [field-level authority and gap contracts](../platform/access/field-access-review.md#field-level-authority-and-gap-refinement) now address the named projection/decision evidence questions as proposed design. Exact remaining foundation/operational dictionary and physical decisions are listed there. No broad new source hunt, mandatory staff interviews, new migrations, schema creation, implementation or live action follows automatically.
