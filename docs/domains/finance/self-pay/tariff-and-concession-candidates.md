# Tariff and concession candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="service-tariffs-packages-and-concession-candidates"></a>

# Service tariffs packages and concession candidates

**18 November 2026 - candidate inventory approved at its bounded source scope.** This extends the existing [bill](entities/bill.md), [payment](entities/payment.md) and [receipt/allocation/refund](entities/receipt-allocation-and-refund.md) homes. One coherent set: TMC schedules published through ACTREC and ACTREC's patient billing instructions. No external comparator retained. Product/customer remains open; all **37 hypotheses remain U**. Research/local documents only; no actual patient bill/private agreement, quote request, contact, submitted form, financial/legal decision, implementation, commit or push. First patient-grievance tranche accepted with source limits.

<a id="primary-originals-editions-and-applicability"></a>

## Primary originals editions and applicability

| Key / original | Edition / exact locator | Evidentiary limit |
|---|---|---|
| **I - ACTREC schedule index** | [Institution's schedule page](https://www.actrec.gov.in/schedule-charges), checked 18 November 2026; footer last-updated label **3 November 2026**. It lists 2026 as existing, older editions as previous. | Current public listing, not proof which revision an actual billing system used or a signed tariff approval. Previous 2025 link says **31 June 2025**, an impossible date; do not silently correct it. |
| **T - current linked TMC tariff** | [Original 70-page PDF](https://www.actrec.gov.in/sites/default/files/Schedule/New%20Schedule%20of%20Charges.pdf), title **Schedule of Charges (2024-27)**. PDF/printed p1 visually checked in full; footer **Ver.5**, **1 February 2026**. Embedded PDF title instead includes **01.01.2026** and Ver.5. | Printed date, metadata date and index label are distinct. No explicit effective-from instruction, complete approval order or grandfathering rule established. The title's year range is not a guarantee of unchanged prices throughout it. Masthead is TMC, Parel; ACTREC's link establishes publication there, not identical applicability across every TMC site. |
| **P - previous linked edition** | [Original 69-page PDF](https://www.actrec.gov.in/sites/default/files/Schedule/SoC.pdf%2031.5.2025.pdf), same schedule title; PDF/printed p1 visually checked. Footer **Ver.3**, **31 May 2025**. Embedded title includes **27.05.2025**. | Printed date differs from index's 31 June label and metadata. Existence of editions is not a change ledger or authority to replace old bills. No assertion that every row changed, or that no intermediate edition exists. |
| **O - ACTREC outpatient instructions** | [Out Patient Procedure](https://actrec.gov.in/out-patient-procedure), registration/general-patient, smart-card, diagnostic-service and estimate sections; checked 18 November 2026. Footer last-updated **17 November 2026**. | Undated procedure body; footer is not a verified rule-effective date. Describes roles and patient route, not an actual tariff selection/posting record. |
| **H - ACTREC inpatient instructions** | [In Patient Procedure](https://www.actrec.gov.in/in-patient-procedure), deposit, ward categories, interim bills, discharge/refund and settlement sections; checked 18 November 2026. Footer last-updated **17 November 2026**. | Same live-text limitation. No itemized final/amended bill, tariff audit trail or discretionary concession blank obtained. Clinical and equipment instructions on the page are outside this research. |

PDF reproducibility, retrieved 18 November 2026: T **498,214 bytes**, SHA-256 `0a7055803f63d9e35f594774a466430a6a82f7c94da8191c4bb3ed201a679871`; P **534,992 bytes**, SHA-256 `565ea9639c3c2db2be962053fc7aed0ee48c381056c22a070edaa4ef07e68809`. Original PDFs unchanged; owned temporary copies/renders removed after validation. No wider rate-market comparison or clinic-average estimate inferred. An independent small-clinic tariff comparator remains a coverage gap; no further broad source search is needed before candidate review.

<a id="plain-documented-price-to-billing-route"></a>

## Plain documented price to billing route

O describes Front Office registration and a registered case-file/smart-card account. A Medical Social Worker interviews general patients for C/NC categorization by financial capacity; NC means most services are not charged, **not a universal zero-price entitlement**. Employer/insurer credit arrangements go to Accounts. At service counters, an outpatient consolidated memo supports payment/debit against the account. The treating doctor may give a treatment estimate; this is not a final bill or price guarantee.

H differentiates charges by category and identifies B shared rooms and A single rooms. It describes admission deposits adjusted in the final bill, medicine/service consolidation, Front Office billing queries and settlement, pharmacy return/refund memos and unresolved queries to the Medical Superintendent's office. This identifies administrative actors, **not who approved T's tariff or a particular discretionary discount**. No evidence shows the actual code/category/revision lookup or posting authorization behind a bill line.

<a id="candidate-records-fields-actors-and-relationships"></a>

## Candidate records fields actors and relationships

These are research distinctions, not a generic charge-master design or new billing definitions. Selected page labels/codes are exact; other descriptions paraphrase sources. The [owning tariff-grid trace](tariff-grid-trace.md) now contains the selected visual rows and limited edition comparison.

| Candidate | Observed record / label / actor | Relationship and missing evidence |
|---|---|---|
| Service identity and local code | T p1 **SERVICE CODE**, **SERVICE DESCRIPTION**; registration, consultation, administrative, room and deposit sections. | Local codes/descriptions need issuer, edition and scope. Not CPT or a national code. Similar names across institutions, or even editions, do not prove identical service content. No actual order-to-charge-code mapping inspected. |
| Tariff category versus ward/service | T groups **GENERAL CATEGORY** (NC, C) and **PRIVATE CATEGORY** (B, A, D, FN). H explains B/A accommodation; O describes C/NC assessment. | Category can affect treatment/diagnostic/service charges beyond room occupancy. Do not expand all abbreviations, infer D/FN eligibility, or identify a patient's applicable category without evidence. No verified site/category crosswalk for every row. |
| Simple service versus differentiated hospital tariff | T p1 A003 has a per-report printing unit with **5** in all category cells. B001 is a per-day room/bed row with **4,200** under B and **8,200** under A. | These are **source-scoped printed price figures**, not average cost, actual bill or paid amount. **No currency legend is printed on the inspected page**; denomination remains to verify, so no rupee symbol/conversion is added. This is an internal service/unit comparison, not an independently verified clinic tariff comparison. |
| Consultation/test/procedure scope and unit | T p1 distinguishes first/follow-up teleconsultation and Indian/international descriptions. Across T, rows carry clinical service descriptions; unit qualifiers may appear in text. | A consultation type is not every doctor visit. No universal per-session/per-test rule; no separate quantity/unit column on selected p1. Repeated services, units, part-day calculation and performed-versus-ordered posting need local evidence. A printed dash is not automatically zero, unavailable or included. |
| Payer/agreement rate versus patient category | O names prior employer/insurer credit arrangements and Accounts. | Credit facility is not proof of a negotiated price. Self-pay, employer, insurer, CGHS or PM-JAY schedules/allowed rates remain separate agreements/programmes. No contract or scheme price imported into T. |
| Package versus included item versus extras | T p1 A001 expressly includes smart card within registration. Separate service/deposit rows also exist. | This narrow inclusion is **not a complete treatment package**. No actual package contract/blank, duration, exclusions, extra-item rules or package-version authority obtained in this bounded set. A profile/bundle name alone cannot define full scope; separately listed items are not automatically chargeable extras to an unknown package. |
| Estimate/advance versus final charges | O names a doctor-issued treatment estimate; H names category/modality-based admission deposit and final adjustment. | Estimate, quote validity, deposit, performed service, posted/final bill and payment differ. No guarantee, estimate acceptance, tariff-lock rule or estimate-to-final comparison blank. Avoid treating treatment cost wording as measured institutional production cost. |
| Concession classification versus discretionary discount | O names Medical Social Worker assessment for general-patient C/NC classification. | Source-backed assessment role, not blanket authority for arbitrary percentage/line waivers. Specific concession request, eligibility evidence, approver, amount/scope, expiry and audit record remain missing. No automatic waiver for every NC row. |
| Rate authorization and revision | I lists existing/previous schedules; T/P print dates/versions. T p1 has no individual approval/signature block. | Publishing institution is known; named rate-setting/approval delegate, operative circular and activation in billing are not. No inferred retroactive revision, increase percentage, automatic update or category conversion. |
| Old estimate or bill after new tariff | Different editions exist; no examined instruction establishes transition handling. | Which event/date selects the tariff—order, service, admission, bill posting or payment? Does an earlier estimate lock rates, and who authorizes corrections? No answer assumed. Preserve original and revised records rather than silently replacing history. |
| Correction/refund and receipt implications | H distinguishes final reconciliation and pharmacy refund memo; Front Office/Medical Superintendent query route. | A charge correction is not automatically refunded cash or bank credit. Approval, amended bill, original receipt allocation, net balance and executed refund need linked evidence. No tax interpretation or new reversal rule. |

<a id="reused-homes-and-still-missing-links"></a>

## Reused homes and still missing links

Reuse [bill](entities/bill.md), [payment](entities/payment.md), [receipt/allocation/refund](entities/receipt-allocation-and-refund.md), [employer agreement/entitlement/credit](../employer-arrangements/entities/agreement-entitlement-and-credit.md), [private policy/beneficiary](../private-insurance/entities/policy-and-beneficiary.md), [scheme authorization/claim](../public-schemes/entities/authorisation-claim-and-settlement.md) and [admission/category/bed allocation](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md). Pricing a service is distinct from ordering, performing, charging or paying for it. No duplicate billing entity page.

New distinctions are edition/date versus applicable period; service code versus scoped service; rate category versus payer contract; package scope versus a line inclusion; concession assessment versus approved adjustment; and a tariff publication versus the rate actually posted. Ordinary references, explicit eligibility/scope, approved revision history and linked bill/receipt evidence are the baseline. No measured matching burden or AI advantage warrants another hypothesis.

<a id="selected-next-artifact-and-review-boundary"></a>

## Selected next artifact and review boundary

The approved artifact is **T, PDF/printed p1**, including registration, administrative, room and separate deposit sections. [Owning visual grid, edition comparison and earlier-estimate/later-service query](tariff-grid-trace.md) are accepted with applicability limits. All 25 shared P1/T1 rows agree numerically; T1-only placement of D009 does not establish a newly introduced service. Bounded T legend check found no authoritative currency/abbreviation/effective-date definition. No applicable-price decision or later artifact started.

Later staff questions: current signed tariff/concession authority and site/category/currency scope; exact operative effective date despite footer/metadata/index differences; code-to-performed-service/quantity mapping; cutoff/part-day rules; approved package inclusions/exclusions/extras; payer-specific agreements; discretionary waiver delegation/evidence; tariff-version selection for an earlier estimate/admission/service/bill; correction history and approved-versus-executed refund; actual error/effort/cost evidence. No contact or quote request initiated. Further tariff tracing/source hunting waits for a concrete authority/local lead.
