# Monthly pay candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="monthly-workforce-pay-candidates"></a>

# Monthly workforce pay candidates

Monthly pay connects an employee's approved terms, attendance and leave to a particular month's calculation, approval and payment. The saved sources now distinguish that recurring process from merely adding a person to payroll. They do **not** yet provide a matched monthly salary bill/payslip, bank instruction and worker-credit record.

**18 November2026 - accepted at NHM programme/public-master-form limits after completed navigation validation.** Main source: NHM's routine monthly salaried-staff process, especially direct SHS/DHS contractual employment; sole new employment-setting comparator: AIIMS Rishikesh's public employee master-input blank. This is not another PI/project-staff inclusion trace. NHM programme scope does not establish normal regular-establishment pay rules at every government/private hospital. Product/customer remains open; all **37 hypotheses remain U**. The [K patient-issue trace](../../pharmacy/dispensing/patient-issue-report-trace.md) is accepted with its source/date/language, independent mock instruction/unit/history and missing collection/stock/payment limits.

<a id="bounded-sources-actual-artifacts-and-dates"></a>

## Bounded sources, actual artifacts and dates

Read18 November2026. Only public documents/blank labels; no typing, authentication, submission, employee/bank lookup, private values or contact. No operational/pay/legal decision, rates, tax/legal survey, design/schema/code, commit or push.

| Key / original source | Verified scope, artifact and locators |
|---|---|
| **N - NHSRC/MoHFW [Guidelines on Human Resources for Health for NHM](https://nhsrcindia.org/sites/default/files/2022-04/Final%20Guideline%20on%20Human%20Resources%20for%20Health%20for%20NHM-compressed.pdf)** | Title page PDF3 prints **2022**.174 PDF pages; **11,059,511 bytes**, SHA-256 `88a770a4473571f8b57f2bf502f2cb2f7bcc41d3b9470081eac98a66dbacba03`. PDF pages equal printed Arabic pages+20 in the selected body. Complete PDF3,28,38,98,100,107–108 visually checked; PDF37,44,47 text-read for appointment/pay/HRMIS context. Key anchors: modes printed8/PDF28; attendance printed18/PDF38; leave process printed78/PDF98; **Salary Payment Process printed80/PDF100**; actual sample exit-clearance blank printed87–88/PDF107–108. Salary passage is process prose, not payroll-screen fields. No later applicable edition/state adoption or current compliance verified. |
| **E - AIIMS Rishikesh [Employee Corner](https://aiimsrishikesh.edu.in/a1_1/?page_id=629) → [Salary Details public blank](https://docs.google.com/forms/d/e/1FAIpQLScqBqEQKTnyc-McbL0OHzISe-XqqIGkDdo_XLvRNuhD9KZ4gg/viewform)** | Official page links Payroll Management Form; blank says details for a new payroll management system. Public HTML question labels/required markers read without input; no runtime validation tested. No form revision/effective date, deployment date or exact regular-versus-contract applicability established. Page copyright is not the form's operative date. **Master-input artifact only:** no salary month, attendance/pay-day total, monthly earnings/deductions/net, approval, payslip, disbursement or bank-credit fields observed. |

The AIIMS Delhi SAHAS pilot lead was screened as an implementation-intent order, not adopted as another comparator or payroll-field source. MMC/SAMT and agency materials remain their existing scoped homes; no new private/agency transaction is assembled from them. No CDAC capability catalogue or wider payroll/legal hunt undertaken.

<a id="main-monthly-route-and-source-roles"></a>

## Main monthly route and source roles

N's coherent route is **employee/approved employment terms → daily attendance and monthly leave reconciliation → monthly remuneration calculation/advance adjustment → payslip/disbursement → competent-authority monitoring**. It proposes HRMIS-supported operation; this is guidance, not an observed run. Its month-end/succeeding-month and holiday-branch timing is source-specific, not a current universal wage deadline. The monthly passage does not identify a complete preparer/checker/sanctioner/bank signatory chain or give bill/payslip layouts.

N printed78/PDF98 distinguishes staff submission, Reporting Head approval and HR nodal/in-charge maintenance/reconciliation of leave against monthly attendance sheets. Printed80/PDF100 links attendance, monthly calculation, advance settlement/adjustment, payslip and monitoring. Neither a biometric record, submitted leave request nor generated payslip independently establishes payable days, authorized net pay or credit.

<a id="candidate-inventory-and-exact-missing-joins"></a>

## Candidate inventory and exact missing joins

These are evidence distinctions and questions, not a proposed schema, role matrix or pay algorithm.

| Candidate / handoff | Supported evidence | What must still be obtained or resolved |
|---|---|---|
| **Employee, employer and engagement** | N printed8/PDF28 distinguishes direct SHS/DHS contracts from outsourcing; appointment context at PDF37 includes post/site/reporting/term/remuneration. | Actual applicable appointment/pay sanction and employee reference, period and category. Direct regular establishment, direct contract, PI project staff, consultant and agency employee are not interchangeable; one hospital badge establishes none of these. |
| **Attendance, roster and missing days** | N PDF38 connects biometric/manual attendance to monthly pay; PDF98 names monthly attendance sheets from Reporting Heads. | Actual blank/screen, employee/month/site/shift association, attended versus rostered days, missing-punch explanation, authorized correction, cutoff/version and accepted checker. Missing biometric data is not automatically absence or an authorized deduction. |
| **Leave request, balance and pay treatment** | N98 names application → Reporting Head/HR balance review → approval/reconciliation. | Actual leave/attendance layout, sanctioned versus pending leave, unpaid/paid treatment and effective correction. Source-named application/sheet is not an inspected field list; no leave entitlement, day divisor or deduction rate invented. |
| **Approved monthly inputs and adjustments** | N100 describes monthly calculation and settling/adjusting employee advances. | Monthly salary-input/change record: effective pay terms, approved adjustment basis, previous period versus current month, arrears/recovery/reversal and attributable authority. These are sought evidence, not observed boxes. A master bank/identity update does not authorize a pay change. |
| **Payroll calculation, bill and payslip** | N names remuneration preparation and possible monthly HRMIS payslip. E supplies master questions, not monthly calculation. | Actual month-specific earnings/deductions/net and employee/period/bill/version references; current checker/sanctioner and approved totals. A proposal, generated calculation, approved bill and employee-facing payslip are distinct; no layout or arithmetic manufactured. |
| **Disbursement instruction and execution** | N proposes disbursement and discusses HRMIS/PFMS context. | Actual approved payment file/advice, source account, payee/batch references, signatories, release/status and bank response. HRMIS/PFMS registration or a proposed pay date is not a transmitted/settled payment. |
| **Worker credit and reconciliation** | No matched worker-credit or returned-payment specimen inspected. | Reconcile approved net, instructed amount, employer debit, worker credit and rejected/returned/duplicate payment separately. Payslip or employer debit alone does not prove worker credit. Seek bank return reason, correction approval, linked retry/reference and unresolved owner without inventing status fields. |
| **Correction after payroll/returned payment** | The sources establish no full exception/reissue workflow. | Preserve original attendance/payroll/payslip/payment versions, authorized correction reason/period, adjustment or cancellation basis and retry linkage. Missing-day correction is not permission to overwrite an approved month, retry twice or change bank data unverified. |
| **Exit, last working day and final pay** | N's actual sample blank PDF107–108 contains person/designation/department, resignation/contract-end and last-working dates; unit items/remarks/name-signatures; accounts advance/loan/outstanding and HR receipt/relieving prompts. | Not a monthly payroll bill or executed final settlement. Template salary-release/clearance wording remains a suggestive2022 source condition, not authority to withhold wages today. Actual exit/pay cutoff, approved recoveries, final pay/credit and accepted handover remain missing. |

<a id="what-the-employee-master-blank-actually-asks"></a>

## What the employee master blank actually asks

E's observed questions group **employee identity/code and demographic/contact details; department/designation/joining date; tax/pension references; salary-bank account/IFSC/bank; family, marital and category information**. Source prompts specify DOB/joining-date formats, identifier lengths and full designation wording. The listed questions carry required asterisks in the accessible blank. These are **source-requiredness markers**, not demonstrated validation, identity/bank verification or payroll approval.

The blank requests Aadhaar, PAN, pension/provident-fund references, bank details and sensitive personal/category information. Public presence and a required star establish neither lawful necessity nor appropriate access or default fields for another employer. No values, screenshots of filled forms, authenticators or attachments are sought or submitted. Exact purposes, applicable staff category, current authority, minimization, validation/correction and access remain questions. No legal determination made.

The main N and comparator E are **different institutions/sources**: E's form cannot be treated as NHM's employee master, and N's monthly procedure does not establish how Rishikesh actually pays employees.

<a id="employment-boundaries-and-existing-homes"></a>

## Employment boundaries and existing homes

Reuse [engagement/assignment/attendance](entities/engagement-assignment-return-and-attendance.md), [entry-to-exit context](workforce-entry-to-exit-inventory.md), [employment/party roles](../../organisation/facilities/entities/establishment-parties.md) and [payment](../../finance/self-pay/entities/payment.md). Existing [JIPMER project inclusion](rec12-inclusion-request-trace.md) remains PI/project/funder-specific; its salary entry is not this monthly process. Consultants need their actual engagement/fee/invoice terms rather than assumed employee pay days. Existing [agency evidence](README.md#source-inventory-and-strength) distinguishes host service/bill certification and hospital→contractor settlement from contractor→worker wages/benefit credits. Neither invoice settlement nor an EPF/ESI checklist proves an individual employee's net credit; no current statutory rates adopted.

<a id="ordinary-checks-staff-questions-and-next-evidence"></a>

## Ordinary checks, staff questions and next evidence

Check exact employer/category/reference/month, adopted terms, attendance/leave reconciliation, authorized effective adjustments, original/approved versions, payee verification and amount/reference reconciliation first. Match each calculation, approval, payment and credit to its own evidence; preserve corrections and accepted outstanding work. No local error rate, delay burden, reviewer effort or AI advantage measured. All37 hypotheses remain U; no separately justified new candidate added.

Later staff validation should establish who owns attendance corrections/late leave; who prepares, independently checks and sanctions payroll; which month/version a correction affects; who verifies a changed payee account and releases payment; how returned/duplicate payments are reconciled without duplicate credit; and how exit cutoff, final pay and unresolved recoveries are attributed. No interviews or outreach authorized/undertaken.

**Recommended next artifact target:** an actual blank monthly salary-input/payroll bill or payslip and its attendance/approval association, within a defined adopting employer/source family. None was obtained in this bounded tranche. Do not substitute E's master form or N's exit blank for monthly wage evidence. **Currently obtainable fallback:** N printed80/PDF100 Salary Payment Process can support a narrow monthly-process trace, explicitly at prose/guidance level; E could support only a separately labelled master-input study. Inventory accepted after navigation validation. Reviewer then selected the separate Rajasthan IFMS3 manual for a direct [Pay Bill Details/Salary Revert trace](ifms-salary-revert-trace.md), now accepted at undated Initial-draft/state-software limits. Its draft control screens do not establish NHM/Rishikesh adoption or replace the still-missing readable payslip/worker-credit evidence. No N/E detailed field trace or further broad hunt begun.

<a id="validation"></a>

## Validation

**187 Markdown files / 3,378 local links / 0 errors**. Workforce/entity/source/current-review/tracker routes resolve to the owning inventory, original locators and reused engagement/payment homes, including return navigation. N title/year, selected complete pages and actual exit blank visually checked; E official-link provenance, full public blank labels/markers and absent monthly fields checked read-only. No private values or operational credit verified.
