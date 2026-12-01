# Census and operating return candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="daily-census-bed-capacity-and-operating-return-candidates"></a>

# Daily census, bed capacity and operating-return candidates

[Medical records](README.md) · [entity navigation](../../domains/catalogue.md#census-and-operating-return-candidates) · [sources](../../research/sources.md#census-and-operating-return-candidates) · [current review](../../research/coverage-review.md) · [tracker](../../research/history/research-log.md)

**18 November 2026 — candidate inventory approved; C1 selected for a bounded source-field trace.** Five targeted queries complete. One actual historical Indian reporting-blank family and one official role/procedure comparator identified. No daily movement-register blank or joined patient-to-total reconciliation established. [One selected source-field trace](community-hospital-operating-return-trace.md) now owns exact A.1.1 fields, historical use context and the conditional fictional reconciliation; accepted at historical/source-field and conditional-example limits. No complete operating-return chain established. All **37 local hypotheses remain U**.

<a id="candidate-sources-and-selection"></a>

## Candidate sources and selection

| Candidate | Source, locator and inspected evidence | Selection limit |
|---|---|---|
| C1 — historical operating-return blank family | George/Chawla, *Hospital autonomy in India: The experience of APVVP hospitals*, IHS **WP16/2000**, [publisher PDF](https://ihs.org.in/pbr/wp/wp16.pdf#page=76), 83 PDF pages. Annex1 Table A.1.1, printed68/PDF76, visually inspected: blank hospital code/name/reporting-period header, OP/IP totals, admissions/discharges/deaths/IP days. Annex2 is a related district/area-hospital format, text-screened only. | Historical study-enclosed reporting specimens, not current APVVP adoption or a ward daily movement blank. C1 selected for a historical aggregate-return trace only. No current bed/capacity return obtained. |
| C2 — official procedure comparator only | [ESIC/ESIS Hospital SOPs2025](https://esic.gov.in/attachments/publicationfile/Standard_Operating_Procedures_SOPs_for_Hospitals_under_the_ESIC_ESIS_2025_English_1753854796.pdf#page=178), §§16.12–16.13, printed160/**physical PDF178**, now visually verified; initial reading used web-extracted PDF text. Daily census: wards/ICU prepare, Medical Record Technician compiles. Daily statistics: technician prepares, Medical Record Officer approves; ward occupancy and monthly hospital statistics named. | Report-role table and output categories, not inspected census data-entry fields, a movement blank or evidence of execution. ESIC/ESIS scope does not create a universal private-hospital reporting duty. No additional official comparator retained. |

[Selected trace](community-hospital-operating-return-trace.md#five-footnotes-and-body-context-boundary) owns all five footnotes, unresolved direct-admission wording and historical body context. No current metric or clinical classification inferred.

<a id="what-this-can-and-cannot-establish"></a>

## What this can and cannot establish

C1 establishes an aggregate-return candidate; C2 establishes a published role trail in a different institutional scope. They are **not one observed facility workflow**. No daily ward→MRD→monthly return linkage, operational implementation, timely submission or management acceptance was witnessed. The saved [RML endorsement trace](../../domains/hospital-care/nursing/endorsement-trace.md) remains a separate procedure mentioning movement/census, without a census-layout bridge.

Reuse [patient](../../domains/patient-access/registration/entities/patient.md), [stay/bed allocation](../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [ward receipt/assignment](../../domains/hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md), [facility parties](../../domains/organisation/facilities/entities/establishment-parties.md) and [record authority/custody](entities/release-authority-custody-and-hold.md). A census/bed entry is not patient receipt, clinical readiness or nurse assignment. Existing medical-records ownership is sufficient for this small reporting extension; no new area, entity, dashboard or schema is created.

<a id="questions-before-a-detailed-reconciliation-trace"></a>

## Questions before a detailed reconciliation trace

These are missing evidence and linkage questions, **not fields claimed in either source**:

- Which legal facility, site, ward, report period and cutoff does each submission cover? Is the cutoff midnight or another time? Which movement date/time controls late entries?
- Does the local source distinguish sanctioned, installed, functional, staffed, available and occupied beds? Which bed population and days form each denominator? None is interchangeable by default.
- What counts as admission, discharge, death, internal transfer-in/out, observation, emergency or day care? Are deaths included within discharges? Are newborns governed by the same definitions? How are repeated attendances and internal transfers kept from inflating hospital totals?
- What attributable movement/source records support each total, and who prepares, checks, approves and submits each ward/day/period return? Does approval acknowledge a report without permitting edits to clinical source records?
- How are original submissions retained alongside attributable late corrections, reason, author, approval and revised totals? Can the receiving office identify which version it accepted? No overwrite or backdating procedure is inferred.
- Which monthly, programme or statutory return applies to this particular institution and period? A historical specimen or programme-specific requirement is not a universal legal obligation.

Ordinary reconciliation would first establish definitions, source movement evidence, accountable totals, discrepancy review and preserved correction history. The selected trace adds one conditional fictional snapshot discrepancy, with independently stipulated cutoff/movement/authority/version evidence. No proposed data model, universal occupancy formula, AI effect or local validation.

<a id="bounded-search-and-access-record"></a>

## Bounded search and access record

Five targeted queries, then stopped:

1. `site:gov.in hospital "daily census" "opening" "closing" form pdf`
2. `site:edu.in hospital "daily census" "form" beds admission discharge pdf`
3. `site:gov.in hospital "daily bed" "census" format pdf`
4. `site:gov.in hospital "daily census" "opening" "closing" format`
5. `hospital "daily census" "format" India register pdf admissions discharges`

The first response was truncated in orchestration; its unseen results support no findings here. Query4 supplied no suitable candidate; query5 supplied the retained family/comparator. IHS PDF downloaded normally; PDF76 rendered and visually checked, with a renderer font/header warning, while the table and footnotes remained legible. Initial ESIC reading used web-extracted text, not native local PDF extraction; subsequent physical-page verification is owned by the selected trace. Search snippets alone were not promoted to inspected blanks. No foreign substitute, populated patient-row records, login, portal submission, outreach or operational action. No clinical content transcribed.

<a id="review-boundary-and-navigation-validation"></a>

## Review boundary and navigation validation

Return **C1 historical aggregate-return blank + C2 ESIC procedure comparator**, with the daily movement/bed-definition gap explicit. Candidate selection approved; C1 source-field trace accepted at historical/source-field and conditional-example limits. No more queries or wider annex project begun. Temporary retrieval/render files are removed after validation. All37 U unchanged.

**196 Markdown files /3,604 local links /0errors; all37 U unchanged.** Owning/medical-records/entity/source/tracker/current-review routes resolve. Historical validation counts remain in their original checkpoint records.
