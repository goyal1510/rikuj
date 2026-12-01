# Measured financial burden

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="uninsured-admissions-measured-financial-burden"></a>

# Uninsured admissions: measured financial burden

**18 November 2026 — accepted with source-specific limits.** This is the uninsured comparator for the [private voluntary insurance study](../private-insurance/measured-payment-friction.md), alongside distinct [PM-JAY patient and facility evidence](../public-schemes/measured-financial-burden.md). Uninsured does not establish exclusive cash self-funding: borrowing, employer help or other transfers may still occur. It is not an inspected self-pay bill/receipt cohort.

<a id="original-source-and-measurement"></a>

## Original source and measurement

Anandita Sharma, **Do publicly funded health insurance schemes reduce out-of-pocket expenditure?: Evidence from India**, BMC Health Services Research **26:657**, published **30 March 2026**, DOI [10.1186/s12913-026-14456-8](https://link.springer.com/article/10.1186/s12913-026-14456-8). This original analysis uses NSS household health surveys; the selected [Table 4](https://link.springer.com/article/10.1186/s12913-026-14456-8/tables/4) is **2017–18**, not 2026 spending. [Author full-text archive](https://pmc.ncbi.nlm.nih.gov/articles/PMC13154701/); [official NSS 75 catalogue](https://microdata.gov.in/nada43/index.php/catalog/152). Sources accessed 18 November 2026; no later correction/version independently established.

The national survey field period was **July 2017–June 2018**, 555,114 individuals in 113,823 households. Hospitalization recall is **365 days**; the table unit is hospitalization case, not household or unique person. Those survey population counts are not the hospitalization denominator. Table 4 reports **71,926 uninsured hospitalization observations**, across public/private providers; provider-specific cell counts and confidence intervals are not supplied there. These are author survey estimates, not a national administrative ledger of settled bills.

The author's net **out-of-pocket expenditure (OOPE)** is total hospitalization expenditure minus reported reimbursement from government, employer or insurer, expressed at **2017–18 prices**. The stated expenditure scope includes medical and nonmedical costs (including income loss and attendant food/stay); pre/post-hospitalization expenses are excluded according to the limitations. Reported reimbursement is not independently verified bank credit. No quoted price, itemized gross bill, package, allowed amount, submitted claim, deduction or unpaid receivable is isolated.

<a id="selected-result-and-counter-result"></a>

## Selected result and counter-result

| Table 4, Total section; mean net OOPE per hospitalization | Uninsured | Private voluntary health insurance (PVHI) |
|---|---:|---:|
| Private hospital | ₹29,478 | ₹27,702 |
| Public hospital | ₹4,122 | ₹6,364 |
| Observations, both provider types together | 71,926 | 1,888 |

Provider and insurance groups differ in illness, selection and access; neither row identifies a causal ownership/insurance effect. The PVHI public-hospital mean is higher than the uninsured mean; the private-hospital mean is lower. No PVHI significance test is provided: Table 4's stars concern **PFHI versus uninsured**, not PVHI. Subtracting group means does not measure an individual's reimbursement shortfall. Government/employer categories, including the table's ESIS label, are not relabelled commercial private insurance. This survey predates PM-JAY's launch; older publicly financed insurance observations cannot estimate PM-JAY or Kerala KASP performance. Household catastrophic-spending thresholds elsewhere in the paper are not mixed with these admission means.

<a id="limits-existing-controls-and-next-question"></a>

## Limits, existing controls and next question

Self-report, long recall, incomplete cost scope and cross-sectional selection constrain interpretation. The paper's instrumental-variable claims concern a different analysis; this record uses descriptive Table 4 only. No receipt/bank matching, refund completion, staff effort, query rounds, payment ageing, cashless/reimbursement split or insurer/TPA performance is measured. No inflation-adjusted comparison with the 2023 Haryana rupees is made.

Keep [bill/deposit/refund distinctions](collection-settlement.md), [receipt allocation and refund entity home](entities/receipt-allocation-and-refund.md) and the [actual refund blank](refund-form.md) as the existing control baseline. This source adds measured expenditure, not proof those controls operate or fail.

**Next bounded question:** can a named self-pay admission study link the patient's gross bill, discounts, deposit allocation, final amount due, verified receipts/refunds and independently defined medical/nonmedical burden, with admission/patient denominators and missing links? Compare measured burden only after these definitions reconcile. No interviews, private records, financial advice or operational action performed.

<a id="verification"></a>

## Verification

Original author XML Table 4 and the publisher PDF **p5 of13** were checked; the table was visually inspected. The uninsured observation split **41,374 rural +30,552 urban =71,926**; PVHI **231 +1,657 =1,888**. These are observation counts, not provider-cell denominators or survey population totals. Only published aggregates were used.
