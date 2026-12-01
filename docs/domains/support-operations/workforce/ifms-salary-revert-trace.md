# Ifms salary revert trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ifms3-monthly-pay-bill-review-and-correction-trace"></a>

# IFMS3 monthly pay-bill review and correction trace

The Rajasthan manual shows a monthly pay bill being reviewed at group and employee level, then returned for correction and regenerated. This adds visible monthly earnings, deductions and net-pay controls beyond an employee master form. A reviewed or regenerated calculation still needs separate evidence of approval, payment release and worker credit.

**18 November2026 - accepted at undated Initial-draft/state-software and fictional-correction limits.** The [monthly-pay inventory](monthly-pay-candidates.md) is accepted at its NHM programme/public-master-form limits after its187-file/3,378-link check passed. The reviewer authorized this selected IFMS source directly. This owns **Pay Bill Details / Salary Revert, figure154 p105**, with necessary attendance, bill-list and confirmation context. Product/customer remains open; all **37 hypotheses remain U**. Research/local prose only; no live portal/login/status lookup, payee values, actions or shipping.

<a id="original-draft-status-and-page-locators"></a>

## Original, draft status and page locators

**R - Rajasthan IFMS3 [Employee Management User Manual](https://ifms.rajasthan.gov.in/assets/files/EmployeeModuleUserManual.pdf#page=105)**. Retrieved18 November2026: **141 PDF pages, 9,447,626 bytes**, SHA-256 `664a1a46b278b7664a079b81339f5f7ac8c429fda8d39f1cfc4fef8e19e563ca`. P2 DocumentControl says **Initial draft** and leaves **Version Date blank**; IFMS3.0 is product terminology, not proof of a final dated manual. No current approval/adoption or effective pay rule verified. Public web-reader retrieval timed out; original download was readable.

Printed page numbers **match physical PDF pages** at the inspected locators. Complete **p2,74–75,100–108,116,120–121** rendered/visually checked. P109–115 prose was read to distinguish not-processed/manual and salary-slip routes; their screenshots were not needed for the main field trace. P116 fig175 is a generic PDF-display illustration without readable payslip earnings/deduction fields, so it is **not** reconstructed as an actual salary-slip layout. GA55 was not selected for tracing.

R is a **state-government payroll software example**, not verified NHM use, a hospital payroll run or a private-employer process. Its screenshots change office/period context between examples; they do not form a matched real correction history. Source names, employee/payee IDs, bank details, amounts and transaction values are not transcribed; temporary renders are removed after validation. N/E/R remain separate sources, not one transaction.

<a id="main-control-observed-employee-level-fields"></a>

## Main control: observed employee-level fields

**P105 fig154** shows Pay Bill Details below a bill-list screenshot; **p108 fig159** repeats the employee-detail table. Labels below follow the visible title/context, then the row left to right.

| Source label / visual position | Meaning supported by the screen and limit |
|---|---|
| **Pay Bill Details**, **Group**, **Search**; upper **Export** control | A selected group's employee-level review and search/export capability. A group is not one employee or a bank-payment batch by assumption. No exported file, saved version or successful download observed. |
| **Employee Name**, **Employee Type**, **Employee ID** | Person/employment-type/reference association within this payroll screen. ID is a hyperlink. Not proof of correct master identity, current appointment or equivalent NHM/Rishikesh identifiers; example type is not a universal eligibility rule. |
| **Actual** | A standalone column between Employee ID and Gross Earnings. Meaning/unit/calculation basis is not explained at this locator. Do not rename it actual paid salary, basic pay, actual attendance or bank credit. |
| **Gross Earnings** → **Last Month**, **Current Month** | Two comparison values. No detailed earning-component, sanctioned rate, effective-date or component-version breakdown appears in this table. Relative month names need the selected bill/period context, not the screenshot's capture date. |
| **Deductions** → **Last Month**, **Current Month** | Separate comparison values. Not an itemized deduction authority, correction reason, tax basis or amount actually recovered from the employee. |
| **Net Amount** → **Last Month**, **Current Month** | Calculated/displayed net comparison. Not worker bank credit or proof that a payment instruction was accepted. Any reconciliation needs the linked calculation/bill and actual deduction scope. |
| **No. of Days**, **reason** | Day-count and reason columns. The table does not define the day divisor, counted-day category, missing-punch treatment or legal pay entitlement. It does not expose a source attendance/leave approval reference. |
| Bottom **Back**, **Revert**, **Process** | Available review/correction/processing actions in fig154. P108 repeats fields without demonstrating completed processing. A visible action is not its execution or final approval. |

The detail table has no visible salary-month/year selector, bill number, calculation-version field, signatory/date, payment instruction, worker account, UTR or credit proof. Those omissions make its **parent bill context and separate authorization/history evidence** important; they are not permission to add invented source labels.

<a id="parent-bill-period-reference-and-status-context"></a>

## Parent bill, period, reference and status context

The immediately preceding lists on **pp101–102 figs146–148 and pp104–105 figs152–153** associate the employee review with a selected bill. Screens vary; a label absent from one image is not silently inserted into it.

| Visible context / source label | Association and boundary |
|---|---|
| Office/DDO/treasury header; **Office Name** | Issuer/office context, separate from employee, group and document publisher. Actual office/reference values omitted. A header role or office is not a named authorized action on a particular bill. |
| **Financial Year**, **Month**, **Group**, **Search** filters | Selected period/group for bill retrieval. Asterisks mark source prompts in these screenshots; no runtime validation tested. Filter selections must be checked against the actual returned bill row. |
| **Sr. No.**, checkbox; **Bill Number**, **Group Name**, **Budget Head** | Row order/selection, bill reference, employee grouping and accounting classification. Fig153 also shows **Ref No**; this is not proved equivalent to Bill Number or subsequent Bill Request ID. No generation/uniqueness algorithm supplied. |
| **Salary Process**, **Gross Amount**, **Net Amount** | Process indicator and bill-level totals. Salary Process is not a demonstrated revision counter; bill totals are not automatically an individual employee's amounts. No deduction-total column is shown in this parent list. |
| **Pay Month**, **Financial Year** row columns | Returned bill's period, to retain separately from filter/year formats, relative Last/Current Month values and generation/reprint dates. Neighbouring examples show different period/year contexts; no seamless original-to-corrected record inferred. |
| **Status**, **Is Reverted** where visible, **Report** | Status/revert indication and report-view action. An example status says **Pending Bill Approval Submission**; it is not an approved/paid result. Is Reverted is visible in fig147/148, not established as a field in every variant. |
| Success/confirmation context: **Bill Request ID** in prose, bill-request message in images | Submission acknowledgement context on pp103–104/106–107. Not proof of sanction, treasury acceptance, payment or identity with Bill Number/Ref No. No source reference values copied. |

Neither selected screen exposes a full record-version audit. Bill number, request reference, process indicator, export filename and month are different evidence; none alone identifies a corrected version.

<a id="immediate-attendance-approval-and-revert-route"></a>

## Immediate attendance, approval and revert route

**Input context, pp74–75 (§7.5, figs102–104):** employee selection leads to Absentee Details with employee/office context, **Financial Year**, **Month**, **From Date**, **To Date**, **Add Row**, **Total no. of days**, **Remarks**, **Submit**. P74 prose mentions leave taken/sanctioned in separate periods. This is not a completed attendance sheet or approval proof. A missing entry/punch does not itself authorize a deduction. No leave/day-to-pay formula is established here.

**Roles, pp100–103:** §8.1.1 names **DDO (Approver)**. P100 describes employee change requests via ESS or Maker at DDO, DDO sanction/approval and competent-authority-approved changes affecting absence/pay details. P102 asks Maker/Checker and DDO to be satisfied before processing; p103 adds confirmations about prior drawing, formalities and budget. These are source-proposed checks, not proof of a mandatory three-signature sequence, actual segregation of duties or today's delegated permissions. No named user action or approval observed. P100's calendar/cutoff rules remain this undated draft's assertions; none is adopted as a current entitlement or applied to the fiction.

**Chosen correction route, pp104–108:** retrieve bill → bill-number hyperlink → Pay Bill Details → Revert → **Additional Comments**, **Upload File**, **Submit** (fig155 p106) → confirmation and bill-request success message → **Revert Case Salary Details** (fig158 p107). The prose says necessary corrections can be followed by regeneration; the lower list contains period/totals/status and a regeneration control. A request-success message does not establish that a correction was accepted or its new calculation approved.

**Separate routes:** pp109–112 describe not-processed reasons and manual initiation after rectification; p112 explicitly says the successful-message screen is unavailable. These are not additional completed stages of the chosen reverted bill. Salary-slip pp113–116 offers employee/period selection and print/download, but its PDF example supplies no readable payslip field layout or correction-version contract. A print/download action does not create a second month's pay.

**Payment boundary, pp120–121 (§8.3, figs181–182):** the separate Bill Status route names HoO/DDO (Approver), reference/amount/status context and downstream payment/UTR-related fields. It is not the missing proven join for fig154; no linked real payment instruction, bank response or worker credit was obtained. Even a displayed payment status/UTR would need attributable bank/reconciliation evidence for the right employee/month/amount. No live status lookup performed.

<a id="source-to-evidence-mappings"></a>

## Source-to-evidence mappings

| Connection | Source contribution | Remaining evidence |
|---|---|---|
| Attendance/change → monthly calculation | Absentee/period inputs and guidance on sanctioned changes; gross/deduction/net comparison. | Adopted rules, approved change/leave source, employee/period/line association and exact calculation basis. No automatic deduction from missing data inferred. |
| Bill/group → employee detail | Bill hyperlink and employee-row comparison. | Attributable parent/child association, bill version/period and individual versus group totals. Different screenshots are not a joined transaction. |
| Revert request → accepted corrected calculation | Remarks/upload, acknowledgement and regenerated-case route. | Accepted correction authority, effect, preserved original, new calculation/version and renewed checks/approval. Revert is not a payment reversal. |
| Calculation/export/payslip → disbursement → worker | Review/export/report capability; separate bill-status concepts. | Current approved bill, payee/instruction/bank references, release, return/retry history, employee credit and reconciliation. A calculated net or printed report is not bank credit. |

<a id="fictional-approved-correction-history"></a>

## Fictional approved-correction history

**Independent mock premises**, not IFMS sample values or an observed system event: one fictional Rajasthan state-government regular employee, one fictional office/group and **October2026** payroll period. No name, employee/reference/account values or real pay rate supplied. All amounts below are invented **comparison totals**, with no rate, tax, day divisor or legal entitlement derived from the draft.

| Fictional date / retained evidence | What it establishes within the illustration |
|---|---|
| **3 November2026 - FIC-CALC-v1** and its original export | Mock calculation for the identified employee/October bill: gross **₹30,000**, deductions **₹3,000**, net **₹27,000**. A separate mock association note links employee, office, group, bill/period and these totals; it does not assume the detail screen prints all those joins. Preserve original content/references and source calculation date. No original payment or final approval stipulated. |
| **5 November - FIC-COPY-1** | Separate mock retrieval/export log stipulates an unchanged copy of CALC-v1. Its later copy date creates neither another payroll period nor a second ₹27,000 payable/paid event. No source-guaranteed reprint marking or retained timestamp rule assumed. |
| **6 November - FIC-CORRECTION-1** and FIC-AUTH-1 | Supporting mock reconciliation finds an incorrectly imported **₹1,000 deduction**. A separately stipulated competent-authority approval identifies employee, October bill/version, reason and reduction of deductions to₹2,000; no earnings change. This is extra approval evidence beyond a typed reason or Revert button. No attendance-day formula or statutory rate is invented. |
| **7 November - FIC-REVERT-REQUEST / FIC-CALC-v2** | A mock request acknowledgement and separately stipulated accepted correction/regenerated calculation are retained distinctly. Corrected gross **₹30,000**, deductions **₹2,000**, net **₹28,000**; mock linkage states v2 replaces v1 for this comparison, rather than adding another month's salary. Authority to correct and regenerated result are supplied by mock records, not inferred from success text. |
| **Review checkpoint** | Original v1/export, unchanged copy, correction/approval, request and v2 remain preserved. The net difference is **₹1,000**, not a second gross salary; ₹27,000+₹28,000 is not the amount to pay. No release/credit/bank-return evidence or actual money movement is stipulated. A prior payment, if later evidenced, would require separate reconciliation rather than automatic retry/payment of the full corrected net. |

This is a calculation-version exercise, not a mock readable IFMS payslip or instruction to pay. It does not claim that Bill Number, Salary Process or Bill Request ID changes/persists in a particular way. There is no real authorized correction, current payroll entitlement, bank credit or private/NHM adoption inferred.

<a id="existing-homes-ordinary-checks-and-review-boundary"></a>

## Existing homes, ordinary checks and review boundary

Reuse [engagement/attendance](entities/engagement-assignment-return-and-attendance.md), [monthly-pay candidates](monthly-pay-candidates.md), [employment parties](../../organisation/facilities/entities/establishment-parties.md) and [payment](../../finance/self-pay/entities/payment.md). N's NHM guidance, E's public master blank, project inclusion, consultants and agency wage/bill settlement retain their separate scope. Normal private-employee applicability, current adoption, actual calculation authority and worker credit remain gaps.

Ordinary checks first: exact employee/employer/category, selected and returned period/group/bill, source-approved correction, component scope, original/corrected association and no duplicate counting of copies. Check individual versus group totals and arithmetic separately from sign-off and bank evidence. No measured local error burden, correction effort, existing-control superiority or AI benefit established; all37 hypotheses stay U. No new idea, implementation or product selection. Accepted with those limits; no further IFMS hunt or operational action begun.

<a id="visual-version-arithmetic-and-navigation-validation"></a>

## Visual version arithmetic and navigation validation

**188 Markdown files / 3,393 local links / 0 errors**. Workforce/entity/source/tracker/current-review routes resolve through exact main fields, parent context, mappings/history and reused homes/return links. Original draft/hash/page locators, complete main/control context and salary-slip placeholder checked. Fictional gross−deduction=net, correction difference, copy-versus-new-version and date order checked independently of source samples. Temporary sources/renders/scripts removed after validation; no real/sample personal, payee, rate or transaction values retained in research.
