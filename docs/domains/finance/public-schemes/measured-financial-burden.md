# Measured financial burden

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="pm-jay-patient-expenditure-and-facility-claim-ageing"></a>

# PM-JAY: patient expenditure and facility claim ageing

**18 November 2026 — accepted with source-specific limits.** Two originals answer complementary questions in **Haryana and Bihar**. They are neither a joined patient/claim cohort nor national or Kerala KASP performance estimates. [Uninsured survey comparator](../self-pay/measured-financial-burden.md) and [private-insurance gap](../private-insurance/measured-payment-friction.md) remain separate.

<a id="haryana-reported-patient-expenditure-with-unresolved-denominators"></a>

## Haryana: reported patient expenditure, with unresolved denominators

Kumar et al., **Impact of India’s publicly funded health insurance scheme on financial risk protection: a case-control study from Haryana state in India**, BMJ Open **2025;15:e093304**, published **21 September 2025**, DOI [10.1136/bmjopen-2024-093304](https://bmjopen.bmj.com/content/15/9/e093304). [Original archived full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458760/), Methods, Tables 1–3 and Limitations; [Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458760/#T3), publisher PDF p6; Table 2 p5. Accessed 18 November 2026; no independently established subsequent correction.

Interviews **8 May–23 July 2023**, hospitalization recalled over the preceding year. Six districts were selected across PM-JAY utilization tiers: Mewat, Faridabad, Sonipat, Ambala, Kurukshetra and Karnal. SHA November 2022–April 2023 claim data framed beneficiary recruitment: 68,319 potential records in selected districts, 11,345 excluded for phone/nonresponse, migration, portability or death, leaving 56,974 potential individuals as described by the authors. Claim-frame rows do not independently establish unique admissions or patients. Non-beneficiary hospitalized neighbourhood controls were sought within up to ten homes each side; cases without controls were dropped.

**Unresolved source flow:** Methods say 360 per group/720 recruited; Results and table headers say **386 per group/772 interviews**. Table 1 provider counts also do not exhaust those headers. Provider-specific Table 3 analysis counts and available-case rules are not supplied; do not assign 386 observations to each provider cell. Age and gender were not collected; pair identifiers were unavailable, so unconditional rather than matched-pair logistic regression was used. Income, disease and provider mix differ. Findings are selected-site observational associations, not randomized effects.

| Table 3 reported total OOP, mean rupees (standard error) | PM-JAY beneficiary | Non-beneficiary | Reported test |
|---|---:|---:|---|
| Public hospitals | ₹5,282 (2,744) | ₹11,763 (3,153) | p=.24; inconclusive, not equivalence |
| Private hospitals | ₹12,566 (3,051) | ₹37,369 (4,750) | displayed p=0.00; rounded, not literally zero |

Rupees are as reported for the recalled admissions; no common constant-price conversion is established here. These totals comprise doctor fees, medicines, diagnostics, beds and other in-hospital expenses. They do **not** supply an independently audited gross/package/allowed/paid bill or the whole nonmedical burden. Table 2 separately reports medical, nonmedical and overall costs whose definitions/available-case denominators do not reconcile transparently with each other or Table 3. Do not add those means, merge tables, or select the ₹14,002/₹34,093 overall headline as a fully reconciled admission cost. Discussion nonmedical/wage-loss figures also need reconciliation; no lost-wage benefit is claimed here.

Self-report and recall remain; no linked package/authorization/bill audit proves whether any expense was covered, excluded, improper or verified balance billing. Authors' possible explanations involving packages, preauthorization or extra charging are not verified charge findings. No measured query-loop effort or claim-to-bank delay is provided by this study. Non-beneficiary is not synonymous with the NSS uninsured group.

<a id="bihar-original-administrative-facility-side-ageing"></a>

## Bihar: original administrative facility-side ageing

CAG, **Government of Bihar, Report No.4 of2025**, Chapter I (PM-JAY), [official audit PDF](https://cag.gov.in/webroot/uploads/download_audit_report/2025/Performance-Audit---Civil---Report---4-of-2025--English-069a01619c584d8.44750365.pdf). Audit period **September 2018–March 2024**; BSSS response **December 2024**. Report year is not observation year. Scope §1.5, PDF p24/printed4: SHA/BSSS, ten districts and **63 sampled hospitals, 40 public/23 private**. The statewide TMS analysis below has a different scope from that hospital sample. Accessed 18 November 2026; not labelled the latest audit or independently version-complete.

[§1.9.5.2, Table 1.10, PDF p56/printed36](https://cag.gov.in/webroot/uploads/download_audit_report/2025/Performance-Audit---Civil---Report---4-of-2025--English-069a01619c584d8.44750365.pdf#page=56): TMS supplied by BSSS, inception through **31 March 2024**, recorded **18,791 overdue claims involving ₹35.54 crore**. Same-state **13,558/₹16.92 crore**, interstate **5,233/₹18.62 crore**. This is the selected overdue snapshot, not all submitted, queried, approved or paid claims and not unique beneficiaries.

| Pending stage in that snapshot | Claims |
|---|---:|
| BSSS, state scheme society | 4,821 |
| ISA, implementation support agency | 2,482 |
| Hospital/MEDCO | 6,539 |
| Bank | 4,949 |
| Total | 18,791 |

ISA is not automatically a private insurer/TPA. Hospital/MEDCO-stage work cannot all be attributed to payer delay; no query-only cohort is identified. Bank pending status is **not confirmed bank settlement** or hospital credit.

| Table 1.10 delay band, days | Overdue claims | Amount, ₹ crore |
|---|---:|---:|
| 1–30 | 475 | 1.46 |
| 31–100 | 1,958 | 5.18 |
| 101–200 | 5,346 | 14.29 |
| 201–300 | 3,161 | 4.39 |
| 301–400 | 1,673 | 2.00 |
| 401–500 | 1,671 | 1.94 |
| 501 and above | 4,507 | 6.28 |
| Total | 18,791 | 35.54 |

Thus **4,507/18,791 =24.0% calculated** of the selected overdue claims were in the 501+ band. This is excess delay under the audit's historical TAT criterion (§1.9.5), not an independently specified discharge-to-credit duration. Complete-submission versus first-submission, query stops and terminal bank reconciliation are not operationalized in this table. No current regulatory deadline or current breach is inferred. Amounts involved are not adjudicated collectible receivables, final deductions or realized losses; financing costs and staff effort are unmeasured.

**Status reconciliation limit:** the following reply/rebuttal on PDF p57/printed37 uses “paid with delays” for 18,316 claims from this discussion, whereas Table 1.10 is a pending/overdue snapshot. No linked post-cutoff reconciliation is supplied here. Retain the snapshot classification; do not convert it into 18,791 verified payments. BSSS attributed delays to technical/server issues; that reply is not an independently measured causal decomposition.

<a id="existing-controls-next-question-and-verification"></a>

## Existing controls, next question and verification

The [KASP claim/settlement trace](claim-settlement.md) and [authorization/claim/settlement entity home](entities/authorisation-claim-and-settlement.md) already distinguish approval from actual receipt, including Kerala's dated government-hospital revenue-accounting evidence. Bihar TMS and Haryana costs do not establish Kerala's performance, private-insurer behavior or the effectiveness of those controls. No new entity or AI assessment is needed.

**Next bounded question:** can one original provider cohort reconcile first/complete submission, query/reply, approval/rejection/deduction, payment instruction and bank-confirmed credit with amount and censoring at every stage—and separately link any patient's receipts/package eligibility? That is needed to distinguish paperwork effort, allowed deductions, financing exposure and verified extra charges. No staff contact, private records, current legal advice or implementation authorized/performed.

Haryana original author XML Tables 1–3/Methods were inspected; a later publisher PDF retrieval returned403, so no PDF visual verification is claimed. Table 3 beneficiary components sum to ₹5,282 public and ₹12,566 private; private-control components sum ₹37,368 versus reported ₹37,369, compatible with rounding of means, not a proven contradiction. The cross-table/sample-flow questions above remain unresolved definitions/denominators. Bihar Table 1.10 was visually checked in the original PDF: stage counts and age-band counts each sum18,791; listed amounts sum₹35.54 crore; same/interstate partitions reconcile. No real transaction rows were copied.
