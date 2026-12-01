# Bank reconciliation procedure trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="acc-10-bank-reconciliation-procedure-trace"></a>

# ACC-10 bank-reconciliation procedure trace

A matching bank and ledger total is useful only when the entries belong to the right entity, account, period and purpose. An unexplained credit needs attributable supporting evidence and competent review; adding an unsupported receipt merely hides the difference. Resolving one item does not establish a complete facility close.

**18 November 2026 — accepted at explicit source-procedure limits.** The [candidate inventory](README.md) is approved at its source/procedure and private-institution/college/hostel/public-audit limits. This is a **source-procedure trace, not an inspected BRS field trace**. No further artifact hunt, live account access or posting. All **37 hypotheses remain U**.

<a id="source-and-scope"></a>

## Source and scope

Main: [SRDCH Quality Procedure Manual, PDF166](https://srdch.ac.in/wp-content/uploads/2025/01/2.PROCEDURES-FOR-OPTIMAL.pdf#page=166), **ACC-10, component page1 of1, Issue01, 7 May2022**. The full page was visually rechecked against its extracted text. [Inventory source record](README.md#main-documentary-family-and-one-public-comparator) owns the original199-page file/hash/cover inspection. Cover Rev00 and the January2025 upload path do not establish a newer edition or current use. No executed reconciliation was inspected.

SRDCH's college/hospital name and trust branding do not establish common legal ownership of accounts, funds or transactions. ACC-10's objective asserts bank-based transactions; ACC-09/PDF165 and HTL-11/PDF191 separately describe petty cash, the latter explicitly hostel scope. Both scopes remain visible; no institution-wide cashless conclusion. College student fees, hospital patient money, hostel advances and trust/fund accounts cannot be joined merely because procedures share a manual. Accounting basis and complete monthly-close scope remain unknown. The sole [Goa public collection-audit comparator](../self-pay/collection-settlement.md#bounded-search-and-primary-evidence) stays separate; its custody/remittance chain is not an ACC-10 transaction or private-institution practice.

<a id="documented-sequence-and-receiving-checks"></a>

## Documented sequence and receiving checks

These are published instructions, not witnessed steps. Section locators below are all on PDF166.

| Step / locator | Documented action and role | Evidence or authority not supplied |
|---|---|---|
| Weekly statement, §5.1 | BRS accountant downloads statement through netbanking every week. | Actual account owner/identifier, bank, statement date/range, completeness, opening balance and download provenance are not shown. Weekly frequency does not define an accounting-period cutoff. |
| Tally preparation, §5.2 | Accountant is to have entered weekly credits/debits and named transaction categories: bank charges, FDR receipt, OD interest, cheques, NEFT/RTGS. | No actual postings, chart of accounts, supporting vouchers, source-system completeness or recognition basis. Category names are not an authorization to classify an unknown credit. |
| Display/compare, §5.3 | Tally BRS ledger credit/debit/payment context is entered/displayed; prose names transaction particulars below. | No BRS output, screen, field types, matching algorithm, version, item-level linkage or book-balance basis. Awkward source wording is not expanded into a software specification. |
| Unknown/mismatched item, §5.4 | Contact bank for unknown credit/debit; verify and rectify; source then says a mismatch entry should be made in Tally. | No actual bank response, investigation owner/deadline, delegated correction/posting mandate, approval combination, reason code, retained-original rule or treatment of genuine timing differences. Source-described mismatch posting is not evidence that any balancing entry is authorized. |
| Comparison result, §5.5 | Downloaded statement and Tally BRS should be equal with no numerical difference. | No opening/closing/control totals, reconciling-item schedule or treatment of outstanding cheques/deposits, duplicates, reversals and partial receipts. Equal figures alone do not establish valid purpose/allocation or complete coverage. |
| Accountant verification, §5.6 first part | After verification, print BRS, accountant signs and submits to Administrative Officer. | No inspected signed output, dated version, supporting packet or proof of submission/receipt; preparing/printing is not completed independent review. |
| Administrative Officer verification, §5.6 remainder | Administrative Officer verifies again and countersigns statement. | Actual acceptance, reviewed account/period/items, exception disposition and current mandate are not established. Accounts Manager is listed in §3, but no separate specific check is assigned here. Countersignature is not shown to authorize every transaction/correction. |
| Periodic check and retention, §5.7/§6 | Periodic internal check of process; quality record named “Bank reconciliation station file”. | No defined audit interval, audit result, file index, retention/version rules, close approval or period lock/reopen control. Do not silently turn the record name into an observed BRS layout. |

Footer **IQAC prepared / Principal approved** signatures control this procedure document. They are distinct from accountant/Administrative Officer transaction review, a current bank mandate and permission to post a particular correction. Reference and Format are Nil; this page contains **no BRS blank or completed reconciliation**.

<a id="mentioned-contents-versus-missing-fields-and-links"></a>

## Mentioned contents versus missing fields and links

| Status | Contents / relation |
|---|---|
| **Procedure-mentioned particulars, §5.3** | Date, payment cheque number, amount and receipt of the transaction; credit/debit/payment context. These are prose requirements, not observed labelled form fields or a complete record schema. |
| **Other named materials** | Downloaded bank statement, Tally BRS, signed print and quality-record file; categories in §5.2. Their actual columns, identifiers and attachments were not inspected. |
| **Account/entity/fund and period gap** | Authoritative ownership and account-to-ledger/fund mapping; exact coverage dates/cutoff and opening/closing balance basis; separate college/hospital/hostel/trust books and completeness of accounts. No such fields are invented for S. |
| **Item and evidence linkage gap** | Bank reference/date/value/amount to ledger entry and underlying receipt/invoice/advance/refund or transfer; matched/unmatched/partial/reversal state, timing-item support, owner, age and follow-up. A patient/supplier allocation additionally needs its own source obligation and authority. |
| **Correction/review gap** | Competent current authorization, original record, investigation and decision, attributable correction/version/reason, resulting item comparison, reviewer scope/date and unresolved exceptions. These are evidence to seek, not source fields or proven S controls. |

<a id="short-fictional-unexplained-credit-example"></a>

## Short fictional unexplained-credit example

**Entire example is invented**, including entities, account labels, dates, references, amounts, approvals and supporting records. It is not a reconstructed SRDCH case, a proposed posting to its books or an accounting/tax rule. Amounts use arbitrary money units. Mock week W covers days1–7; Fictional College C account A and its bank ledger cover exactly that week. Fictional Hospital H, Hostel J and Trust T are excluded, with separate accounts/funds. This account/entity/week linkage is a supporting premise, not a discovered S field.

| Retained original mock record | Separately evidenced contents |
|---|---|
| **B0 bank statement**, account A, College C, week W | Opening1,000; credit X on day3 +200, unexplained; debit Y on day5 −100; closing1,100. Statement alone proves neither income purpose nor patient/supplier allocation. |
| **L0 original ledger export**, account A, College C, week W | Opening1,000; supported debit Y −100; closing900. No X entry. Separate mock voucher supports Y; no credit may be invented merely to match B0. |
| **I0 unresolved comparison** | B0 closing1,100 minus L0 closing900 =200. X remains unexplained, assigned for investigation; no claim of completed reconciliation or close. |

Mock bank enquiry **E1** confirms X's reference, day3 value date, amount200 and credit to College C account A. It does not by itself establish the credit's purpose. Separate mock source evidence **V1** is an approved College C consumables-return credit note for200, joined to its original College C invoice/payment and returned goods; a mock remittance advice connects that refund specifically to X and account A. Verification checks both records and the item amount rather than inferring a supplier from narration. No real supplier or account detail is used.

Only in this fiction, a separate current delegation record **D1** establishes a competent correction authorizer, and an attributable decision **A1** authorizes correction of the omitted refund against that original obligation under the applicable local accounting policy. ACC-10 does not supply D1/A1 or the precise accounting treatment. A mock accountant then creates linked correction **C1** for200 and a regenerated export **L1**, retaining B0, L0, I0, E1, V1, D1/A1 and correction history. No original is overwritten, no bank statement is edited and no second receipt is counted. There is no actual posting.

Mock accountant review compares B0 against L1 and the supporting packet, prints/signs comparison **R1**, then submits it to a mock Administrative Officer who independently verifies this same account/week/item and countersigns. Those are expressly fictional execution records; a policy signature would not substitute. L1 closes at1,100 and this item's difference is0, conditional on the stated supporting premises. This resolves only X in account A/week W. It says nothing about other items/accounts, petty cash, advances, payables, period completeness or facility month close.

**Independent arithmetic check:** statement1,000+200−100=1,100; original ledger1,000−100=900; discrepancy1,100−900=200; corrected ledger900+200=1,100; residual1,100−1,100=0. These equations were separately recomputed during validation, not taken from the source.

Forcing an unsupported +200 into a generic receipt also yields1,100, but leaves purpose, obligation and authority unproven. Allocating X to a patient bill would falsely imply patient settlement; allocating it against a supplier payable would imply a different liability event. Neither follows from a bank credit. If evidence is missing/conflicting or a different entity owns X, keep it unresolved under competent local direction; do not manufacture a receipt/allocation or prescribe an unverified suspense treatment. A genuine timing item also needs separate documented support rather than an arbitrary balancing entry.

<a id="controls-ai-boundary-and-review-return"></a>

## Controls, AI boundary and review return

Ordinary controls are entity/account/period selection, complete source capture, attributable matching, bank enquiry plus underlying source evidence, competent correction authority, preserved history and independent review. S describes Tally/manual banking records and human checks; it does not show these controls operating, burden frequency, correction time or measured benefit. No new AI proposal; the existing [packet-reading hypothesis](../../../research/ai-and-product-hypotheses.md#money-and-supporting-packets) remains U with all37. Extracting a reference is not establishing purpose, delegated authority or approved close.

Reuse [payment](../self-pay/entities/payment.md), [receipt/allocation/refund](../self-pay/entities/receipt-allocation-and-refund.md), [procurement/supplier invoice](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md) and [workforce pay](../../support-operations/workforce/monthly-pay-candidates.md); no duplicate entity or fictional cross-institution chain. Return via [inventory](README.md), [entities](../../catalogue.md#facility-finance-and-accounting-close-candidates), [source register](../../../research/sources.md#facility-financeaccounting-close-candidates--18-november2026) or [current review](../../../research/coverage-review.md). Accepted with its stated source-procedure, fictional-premise and authority/close limits. No further hunt, legal/tax/rate survey, operational decision, live access/posting, outreach, implementation, commit or push.

<a id="validation"></a>

## Validation

**190 Markdown files / 3,427 local links / 0 errors; all37 U unchanged.** Independent decimal arithmetic passed: bank1,100, original ledger900, difference200, corrected ledger1,100, residual0. Source/area/entity/current-review/return navigation resolves. Complete source PDF166 rechecked; no source signature images or private transaction values retained.
