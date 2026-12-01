# Measured payment friction

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="private-insurance-patient-spending-and-unmeasured-claim-friction"></a>

# Private insurance: patient spending and unmeasured claim friction

**18 November 2026 — accepted with source-specific limits.** The bounded source set supplies original patient-cost evidence for private voluntary health insurance (PVHI), but **no private insurer/TPA-specific measured query, rejection, deduction or settlement-ageing series**. This is an explicit evidence gap, not evidence of no friction.

<a id="original-result"></a>

## Original result

Sharma (2026), [original Table 4](https://link.springer.com/article/10.1186/s12913-026-14456-8/tables/4), uses **2017–18 NSS** hospitalization cases: mean net OOPE **₹27,702 in private hospitals** and **₹6,364 in public hospitals**, with **1,888 PVHI observations overall**. Uninsured comparator means are ₹29,478 and ₹4,122 respectively. Provider-specific sample counts, PVHI confidence intervals and PVHI-versus-uninsured significance tests are absent. [Shared source identity, periods, cost definition, sample and PDF verification](../self-pay/measured-financial-burden.md#original-source-and-measurement) are owned in the self-pay area rather than duplicated here.

Private-facility PVHI net spending is descriptively lower than the uninsured mean; public-facility PVHI spending is higher. Neither is a causal insurance effect, matched bill comparison or measured reimbursement gap. Net OOPE already subtracts reported reimbursement and includes costs beyond the hospital bill under the author's definition; neither gross bills nor allowed/paid claim amounts can be reconstructed. The table's employer/ESIS category is separate from PVHI.

<a id="claim-stages-and-existing-documentary-controls"></a>

## Claim stages and existing documentary controls

| Necessary distinction | What this evidence actually establishes |
|---|---|
| Insurer versus TPA versus hospital | Household-reported PVHI grouping only; no named insurer, TPA, product, network or adjudicator. A TPA is not assumed to be the risk-bearing insurer. |
| Cashless authorization versus reimbursement | Not separated. A nonzero OOPE mean does not prove cashless failure, rejection or a still-unpaid reimbursement claim. |
| Gross billed / package / allowed / deducted / paid | Not itemized or linked. Expenses and reported reimbursements cannot establish deduction or denial rates. |
| Submitted / query / rejected / approved / paid | No stage denominator, transition counts, query reason or corrected resubmission series. Preauthorization acceptance is not final claim approval. |
| Payment clock and bank receipt | No submission/completeness/decision/payment dates, query-stop rules, actual credit or processing-effort measurement. |

The existing [cashless preauthorization trace](preauthorization-trace.md), [reimbursement trace](reimbursement-trace.md) and [claim and settlement entity home](entities/claim-and-settlement.md) describe documentary controls and unresolved receipt linkage. Their selected HDFC source/version limits remain; this national survey does not validate that insurer's performance or current forms. No current regulatory deadline is restated here.

**Next bounded question:** an original named-insurer/hospital audit should state insurer and TPA responsibilities, cashless versus reimbursement cohorts, complete-submission and query clocks, allowed/deducted amounts and verified credit, including unresolved/censored claims. What fraction and amount remain at each stage, and what patient/staff effort was actually measured? Public scheme ageing cannot substitute for that private-route evidence. No data request, advice, outreach or implementation performed.
