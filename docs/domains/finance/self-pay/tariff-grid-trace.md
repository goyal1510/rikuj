# Tariff grid trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="tmc-tariff-grid-edition-and-applicable-price-trace"></a>

# TMC tariff grid edition and applicable-price trace

**18 November 2026 - first price/category/edition extension accepted with applicability limits.** The [candidate inventory](tariff-and-concession-candidates.md) is approved at its bounded source scope. This owns the selected current first-page grid and a limited comparison with the previous first page, plus one fictional earlier-estimate/later-service query. Target/customer remains open; all **37 hypotheses remain U**. Research/local documents only: no private bill/agreement, patient identifier, contact, quote request, submission, financial/legal decision, billing-system operation, implementation, commit or push.

<a id="originals-dates-and-bounded-legend-check"></a>

## Originals dates and bounded legend check

**T:** TMC, [current ACTREC-linked original PDF, p1](https://www.actrec.gov.in/sites/default/files/Schedule/New%20Schedule%20of%20Charges.pdf#page=1), **Schedule of Charges (2024-27)**, 70 pages. Full p1 visually rechecked at 2400-pixel longest side. Footer **SoC 2024-27 Ver.5**, printed **01st February 2026**; embedded document title instead includes **01.01.2026 Ver.5**. Masthead gives TMC's Parel, Mumbai address. ACTREC publishes the link; this does not independently establish applicability at every TMC site.

**P:** [previous original PDF, p1](https://www.actrec.gov.in/sites/default/files/Schedule/SoC.pdf%2031.5.2025.pdf#page=1), same schedule title, 69 pages; full p1 visually rechecked at 2400 pixels. Footer **Ver.3**, **31.05.2025**; embedded title includes **27.05.2025**. The [accepted index observation](tariff-and-concession-candidates.md#primary-originals-editions-and-applicability) labels T existing/2026 and P previous with impossible **31 June 2025**. Printed date, embedded title, index label, operative date and billing activation are separate evidence. Neither the year range nor a footer date establishes the rule for an earlier estimate/admission/service/bill.

Re-retrieved 18 November 2026; byte/hash matches accepted originals: T **498,214**, SHA-256 `0a7055803f63d9e35f594774a466430a6a82f7c94da8191c4bb3ed201a679871`; P **534,992**, `565ea9639c3c2db2be962053fc7aed0ee48c381056c22a070edaa4ef07e68809`. Originals unchanged; owned temporary copies/renders/check scripts removed after validation.

**Bounded in-document check:** text extracted from all 70 nonempty T pages was searched for currency/rupee/INR/Rs, effective/w.e.f., applicability/approval, abbreviation/legend and expanded-category definitions; no authoritative legend or operative instruction was found. P1 and T1 full-page context were checked, and T's final p70 was visually inspected for an end note. This is not a claim that all 70 pages received visual inspection. No explicit currency symbol/denomination, abbreviation key, category eligibility note, effective-from instruction or rate-approval footnote was established. The selected p1 footer contains version/date/page information, not an additional pricing footnote. Numeric transcription below therefore **adds no currency symbol or conversion**.

<a id="observed-header-grouping-and-row-structure"></a>

## Observed header grouping and row structure

The grid has **eight physical columns**: **SERVICE CODE**, **SERVICE DESCRIPTION**, then six rate columns in exact order **NC / C / B / A / D / FN**. Two-level header: **GENERAL CATEGORY** spans NC and C; **PRIVATE CATEGORY** spans B, A, D and FN. Code and description span both header levels. They are not quantity/unit/amount columns, and the six cells are alternative category figures, not amounts to sum.

Section rows span the grid in order: **Registration Charges**, **Administrative Charges**, **Room Tariff**, **Deposits**. Current p1 contains **14 +3 +5 +4 =26 coded rows**. No transaction/quantity, patient, site, payer, effective-date, concession, approval or receipt field occurs in each row. This is a populated price list, not a blank bill or activity register; mandatory-entry marks do not apply. Alternating row color does not supply status or eligibility.

<a id="exact-selected-rows-and-six-category-cells"></a>

## Exact selected rows and six category cells

The following transcribes factual service labels/codes and category figures from **T p1**, preserving capitalization, inclusion/unit qualifiers, dash cells and section boundaries. Text wrapping is joined with spaces. All amounts are source figures of **unverified printed denomination/applicability**, not an estimate, accepted bill, production cost or payment. A dash remains a dash.

<a id="registration-charges"></a>

### Registration Charges

| Service code | Exact service description | NC | C | B | A | D | FN |
|---|---|---:|---:|---:|---:|---:|---:|
| A001 | Registration Fees (Including SmartCard) | 10 | 100 | 500 | 500 | 500 | 750 |
| A002 | Reissue of Smartcard / Case File Charges | 180 | 180 | 180 | 180 | 180 | 180 |
| A003 | Charges for printing Reports (per Report) | 5 | 5 | 5 | 5 | 5 | 5 |
| A009 | Hydration Charges | 15 | 120 | 600 | 720 | 1,140 | 900 |
| A010 | Casualty Consultation Charges | - | - | 3,000 | 3,000 | 3,000 | 3,000 |
| A012 | Second Opinion Consult Referal (RF) | - | - | 3,500 | - | - | 3,500 |
| A100 | Charges for Duplicate bill printing (per Bill) | 30 | 30 | 30 | 30 | 30 | 30 |
| A101 | New Registration (Tele Consultation) | - | - | 1,200 | - | - | 1,200 |
| A102 | First Tele Consultation (Indian Nationals) | 120 | 600 | 3,600 | - | - | - |
| A103 | Follow-up Tele Consultation (Indian Nationals) | 120 | 600 | 2,400 | - | - | - |
| A104 | First Tele Consultation (International Patients- LMICS) | - | - | - | - | - | 9,000 |
| A105 | Follow-up Tele Consultation (International Patients- LMICS) | - | - | - | - | - | 6,000 |
| A106 | First Tele Consultation (International Patients- Non LMICS) | - | - | - | - | - | 18,000 |
| A107 | Follow-up Tele Consultation (International Patients- Non LMICS) | - | - | - | - | - | 12,000 |

<a id="administrative-charges"></a>

### Administrative Charges

| Service code | Exact service description | NC | C | B | A | D | FN |
|---|---|---:|---:|---:|---:|---:|---:|
| A201 | Evaluation & Planning Charges (Day 1) | - | - | 1,800 | 2,250 | 3,480 | 2,820 |
| A202 | Medical Care Team Charges (Per Day) | - | - | 1,800 | 2,250 | 3,480 | 2,820 |
| A203 | Courier Handling Charges | 300 | 300 | 300 | 300 | 300 | 300 |

<a id="room-tariff"></a>

### Room Tariff

| Service code | Exact service description | NC | C | B | A | D | FN |
|---|---|---:|---:|---:|---:|---:|---:|
| B001 | Room/ Bed Tariff per day | 50 | 420 | 4,200 | 8,200 | 10,000 | 8,200 |
| B003 | ICU charges per day | 90 | 840 | 4,200 | 7,000 | 8,200 | 7,000 |
| B004 | Room/Bed Charges - BMT | 4,200 | 4,200 | 4,200 | 4,200 | 4,200 | 4,200 |
| B006 | Radionuclide Therapy Ward - Short Stay Bed Charges | 750 | 750 | 750 | 750 | 750 | 750 |
| B007 | Radionuclide therapy ward- Bed charges | 1,500 | 1,500 | 1,500 | 1,500 | 1,500 | 1,500 |

<a id="deposits"></a>

### Deposits

| Service code | Exact service description | NC | C | B | A | D | FN |
|---|---|---:|---:|---:|---:|---:|---:|
| D004 | Deposit - Bone Marrow Transplant Patients | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 |
| D006 | Deposit - Autologous Stem Cell Transplant | 6,00,000 | 6,00,000 | 6,00,000 | 6,00,000 | 6,00,000 | 6,00,000 |
| D008 | Unrelated Transplant Programme: Unrelated Donor Search (Non Refundable) | 1,20,000 | 1,20,000 | 1,20,000 | 1,20,000 | 1,20,000 | 1,20,000 |
| D009 | Unrelated Transplant Programme: Phase I Deposit for Identifying Potential Donor (Non Refundable) | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 | 12,00,000 |

<a id="embedded-units-dash-blank-and-zero-meanings"></a>

## Embedded units dash blank and zero meanings

A003 explicitly says **per Report**, A100 **per Bill**, A201 **Day 1**, A202 **Per Day**, B001/B003 **per day**. These are embedded in descriptions, not a separate unit dictionary. First/follow-up, nationality/LMICS qualifiers, short stay, BMT and RF remain as printed; this trace does not expand abbreviations or establish service equivalence. B004/B006/B007 do **not** explicitly say per day on this page. Do not inherit that unit from neighboring rows or calculate part-day charges from a universal room rule.

The 26 rows contain **156 category cells: 116 numeric and 40 dashes; no empty rate cells and no numeric zero cells**. Empty merged-header/section positions are structural, not blank prices. An unprinted/blank value in another document would differ from both `-` and `0`. No rule here makes a dash free, excluded, unavailable, bundled or eligible. A001 has a positive NC figure despite the category label; NC is not a blanket zero-price rule.

[O/H patient instructions](tariff-and-concession-candidates.md#plain-documented-price-to-billing-route) give limited contextual meaning: Medical Social Worker assessment assigns C/NC among general patients; H describes B shared accommodation and A single accommodation. These are separately scoped process descriptions, not a complete key for D, FN, all service eligibility or every site's category implementation. No unsupported expansion or crosswalk is added.

<a id="limited-previous-first-page-comparison"></a>

## Limited previous first-page comparison

P1 has **25 coded rows**: the same 14 registration, 3 administrative and 5 room rows plus 3 deposit rows. For every shared code, its description and all six numeric/dash values agree with T1 after ignoring line wrapping and numeric comma-grouping. **No changed price was found among these 25 rows / 150 category cells**. For example B001/B is 4,200 in both. P prints some deposit figures with international comma grouping, T with Indian grouping; these are equal numeric magnitudes, not a rate increase.

**D009 appears on T1 and is not on P1.** This comparison did not search P's remaining pages for it; page placement is not evidence a service was introduced, removed from the entire previous edition or newly chargeable. No whole-document change ledger, unchanged-all-services claim or invented price delta. Different page counts/version labels alone do not change a bill.

<a id="observed-fields-to-record-and-authority-relationships"></a>

## Observed fields to record and authority relationships

| Price-list meaning | Linked evidence needed / owning home |
|---|---|
| Local code and scoped description | A requested/performed service needs a supported code match. Same name, similar procedure or copied code elsewhere does not prove equivalent content. [Bill](entities/bill.md) remains the charge-record home. |
| Edition, issuer, site and operative period | T/P identifiers identify a published list; actual site/category and the date/event choosing a revision need authoritative instructions and recorded selection. No applicable-price audit trail inspected. |
| Category versus payer/contract | [Admission/category/bed](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [employer agreement/credit](../employer-arrangements/entities/agreement-entitlement-and-credit.md), [private policy](../private-insurance/entities/policy-and-beneficiary.md) and [scheme authorization](../public-schemes/entities/authorisation-claim-and-settlement.md) keep category, financial responsibility and negotiated/programme rate separate. A credit facility is not a discount. |
| Unit/quantity versus price cell | Relevant description qualifiers plus actual billable quantity and cutoff rules are needed. Six rate columns do not provide six quantities; no occupancy-time-to-day rounding rule. |
| Inclusion, concession and authorized adjustment | A001 includes smart card within registration only. No full treatment package/exclusions/extras, discretionary waiver authority or approved account adjustment supplied by this page. C/NC assessment is not universal percentage-discount authority. |
| Deposit, posted charge, receipt and refund | Deposits are a distinct section; [payment](entities/payment.md) and [receipt/allocation/refund](entities/receipt-allocation-and-refund.md) retain actual collection/application/repayment. A listed deposit is not a service price or executed payment. |

H says an admission deposit is adjusted in the final bill, separately from service-price selection. Do not use that general statement to override D008/D009's printed **Non Refundable** qualifiers, promise refundability of every listed amount or interpret their legal effect. No deposit is assumed paid in the example. Likewise, A001's narrow smart-card inclusion does not establish any treatment package or authorize charging another item as an extra.

<a id="one-fictional-earlier-estimate-and-later-service-query"></a>

## One fictional earlier estimate and later service query

**All FIC account records, actors, dates, quantities and assertions are invented; no actual patient stay or financial event is examined.** The published B001 figures are source facts; their applicability to the invented account is an unresolved assumption. Currency is unspecified because this document has not established the tariff's denomination.

| Documentation-only item | Supported fact versus fictional assumption | Preserved boundary |
|---|---|---|
| **FIC-EST-A**, dated **20 January 2026**, records an earlier room estimate using P/Ver.3 p1, B001, category B and **2 assumed billable days**. | P1 B001/B **4,200** and description's per-day qualifier are source facts. Account identity, B eligibility, site, two chargeable units and P being applicable on that date are fictional assumptions. Pure arithmetic **2×4,200=8,400** is illustrative only. | Preserve this estimate and its cited edition/category/quantity. No actual quote guarantee, authorization, contract, rate lock, deposit, bill or receipt. Two billable units are not derived from an unproved admission/discharge duration. |
| **FIC-SERVICE-A**, dated **20 February 2026**, is a mock administrative note asserting the same room service with two billable-day units for that fictional account. | It is supporting narrative, not a tariff field or actual occupancy/charge record. Its linkage/quantity/category remain assumed. | Does not demonstrate posting, correct category or approved price. No clinical facts or patient identifiers supplied. |
| **FIC-QUERY-A**, dated **21 February 2026**, asks which tariff should be used after seeing T's printed 1 February 2026 date. | T1 B001/B also **4,200**. The newer printed date and edition are known; operative transition/eligibility rule is unknown. | The query does not amend FIC-EST-A, choose T/P, create a final charge or authorize retroactive repricing. No fictional received answer or accepted owner is invented. |

The original estimate remains 8,400 as its own illustrative record. T and P produce the **same mechanical 8,400** for those assumed units/category; no increased amount or revised-price difference is fabricated. This equality does **not** determine which edition legally/administratively applies or validate quantity/site/category. No amount is added for A001 or any deposit: their inclusion/adjustment are separate source facts, not services assumed for this account.

The case ends **applicable edition/category/unit and approval evidence unresolved; no final bill or payment**. Selecting a rate would need the relevant site/period instruction, eligibility record, correct service-code scope and quantity, authorization to apply/correct it, and any estimate/contract transition rule. A later decision would need its own attribution and link; it must not replace the original estimate or erase the later query.

<a id="documented-actors-ordinary-controls-and-later-questions"></a>

## Documented actors ordinary controls and later questions

O names Front Office registration, Medical Social Worker C/NC assessment and Accounts for prior employer/insurer credit. O describes a treating-doctor estimate and counter memo/account charge route. H names Front Office for bill queries/settlement, pharmacy refund memo and the Medical Superintendent's office for unresolved billing queries. These are documented institutional routes, not proof a particular employee accepted FIC-QUERY-A or may approve a new rate, concession, correction or refund. T1 names no individual tariff/concession approver; no operative signed order or local delegation was inspected.

Ordinary service-code, category, unit, version/site/date references and preserved estimate/query history are the baseline. Actual approved selection and linked bill/receipt records would show what was posted, collected, allocated or repaid. A lookup cannot supply absent eligibility/authorization or turn a matching amount into payment. No measured error/effort or model advantage warrants a new AI task.

Later questions: currency/abbreviation authority; correct effective date despite index/metadata/footer differences; site/category eligibility; billable-day and short-stay units/cutoffs; approved package scope; signed rate/concession delegation; controlling event for an earlier estimate/admission/service/bill; accepted unresolved-query owner; amendment/receipt/refund history. No staff contact, quote request or financial/tax/legal interpretation. Small-clinic prices remain a coverage gap.

<a id="visual-numeric-edition-example-and-navigation-validation"></a>

## Visual numeric edition example and navigation validation

Full T1/P1 grids and T's final page visually checked; table extraction cross-checked all 26 current codes/descriptions/six cells and 25 shared rows. Dashes, zeros, structural blanks, sections and numeric grouping preserved. Bounded legend search found no authoritative definition. Fictional two-unit arithmetic and unchanged shared-row result checked without selecting an applicable price or asserting a transaction. [Current navigation result](../../../research/coverage-review.md#current-documentary-validation) owns the latest local-link count. Accepted with applicability limits; no later tariff artifact or operational step started.
