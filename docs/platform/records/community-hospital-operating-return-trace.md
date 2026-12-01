# Community hospital operating return trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="community-hospital-operating-return-c1-source-field-trace"></a>

# Community-hospital operating return: C1 source-field trace

[Candidate/search history](census-and-operating-return-candidates.md) · [medical records](README.md) · [entities](../../domains/catalogue.md#census-and-operating-return-candidates) · [source register](../../research/sources.md#census-and-operating-return-candidates) · [current review](../../research/coverage-review.md) · [tracker](../../research/history/research-log.md)

**18 November 2026 — accepted at historical field/source-use, separate ESIC-role and conditional mock-reconciliation limits.** Candidate selection approved at historical aggregate-return/separate ESIC-role/missing daily movement and cutoff limits. Selected **C1 Table A.1.1 only** for a source-field trace and one conditional fictional reconciliation. All **37 local hypotheses remain U**. No more searches, current adoption or reporting obligation inferred.

<a id="original-historical-use-and-inspection"></a>

## Original, historical use and inspection

George/Chawla, *Hospital autonomy in India: The experience of APVVP hospitals*, Institute of Health Systems **WP16/2000**, [publisher original](https://ihs.org.in/pbr/wp/wp16.pdf). Retrieved normally 18 November2026: **83 PDF pages, 256,451 bytes**, SHA256 `6d5a51b7be206a41ab2fa32f1109bf5796b4a2ce4999ea5f3f1378762ff08cd7`. Retrieval identity does not establish a currently approved edition.

- **§5.11, printed48–49/PDF56–57:** original text and complete rendered pages checked. Authors describe revised APVVP data collection, place historically used forms in Annexes1–4, and describe monthly appraisal/budgeting within facilities, between groups and across APVVP. This is their historical use account, not a current official issue/adoption notice or witnessed reporting.
- **Annex1, Table A.1.1, printed68/PDF76:** [exact page](https://ihs.org.in/pbr/wp/wp16.pdf#page=76), blank titled **Performance Reporting Format for Community Hospitals**. Complete page text and rendered table/footnotes checked. Renderer warns about font/optional-content metadata; the annex heading has missing glyphs, while the selected table title, fields and footnotes are legible. No missing heading reconstructed from glyphs alone.
- Adjacent clinical-event table and Annexes2–4 are outside this trace. No clinical categories or patient rows copied. A title/year and historical use account do not prove the specimen's effective date or current facility acceptance.

<a id="actual-c1-fields-in-visual-order"></a>

## Actual C1 fields in visual order

These are printed labels and groupings, not a proposed schema. Slash numbers refer to printed footnotes.

| Location/group | Exact labels and subcolumns | Source-field limit |
|---|---|---|
| Header | `Code`; `Name of Hospital`; `Period of Reporting` | No separate legal-party/site/ward identifier or period start/end/cutoff field. Code issuer/uniqueness and period convention undefined here. |
| Main heading | `IP/OP Data` | Aggregate layout, not a stay/movement register. |
| `Out Patients` | `New Cases`; `Repeat Cases`; `Total` | Counts of cases as labelled, not established unique people. No definition of repeat window or attendance deduplication rule. |
| `In Patients` → `Admissions/1` | `R/3`; `D/4`; `T/5` | Source referral/direct/total group, not ward transfer-in fields. Admission inclusion depends on footnote1; direct definition is defective as printed. |
| `In Patients` → `Discharges` | `R`; `D`; `T` | Unnumbered sublabels repeat the admission grouping; footnotes3–4 themselves discuss admissions. Body context separately describes referral discharge. Do not infer full discharge classification from column alignment. |
| Remaining `In Patients` columns | `Deaths`; `IP Days/2` | Separate printed columns do not resolve whether deaths also belong in discharge totals. IP days is a cumulative census measure, not bed capacity, occupancy percentage or unique patients. |

<a id="five-footnotes-and-body-context-boundary"></a>

### Five footnotes and body-context boundary

1. **Admissions/1:** source excludes normal healthy newborns and includes babies requiring special care. This is historical source classification, not a current clinical classification or instruction.
2. **IP Days/2:** cumulative occupied-inpatient-bed daily censuses, including extra/floor beds; excludes healthy newborns, includes babies requiring special attention. No census time, bed-capacity denominator or treatment of partial days supplied here. The wording differs between footnotes1 and2; do not replace it with an invented common eligibility test.
3. **R/3:** referred admissions require a specific referral from a healthcare institution in the hospital's area, with the printed exception for institutions at that hospital's headquarters, for higher-level care. A geographical/referral definition is not an internal ward transfer rule.
4. **D/4:** labels direct patients, then prints **“All admissions other than admissions.”** Retain this self-reference as an unresolved definition. §5.11 distinguishes referral from direct admissions/discharges and describes referral discharge as discharge with onward hospital referral; that context does not repair the footnote or settle the full D-discharge definition.
5. **T/5:** identifies total patients, attached to admission T. It does not define unique-person aggregation across repeated events or periods. No worked source arithmetic or universal total formula is supplied.

There are **no printed preparer/checker/approver signatures, version/correction fields, movement timestamps, internal-transfer columns or daily opening/closing census fields in A.1.1**. These are missing linkage/authority evidence, not permission to add them to the source-field list. Sanctioned/installed/functional/staffed/available-bed distinctions, day care/observation/emergency inclusion and daily-to-period reconciliation remain unresolved.

<a id="one-conditional-fictional-reconciliation"></a>

## One conditional fictional reconciliation

**Entirely fictional, external premises; none is a C1 rule or field.** No patient row, clinical value or genuine facility is used. Assume independent mock evidence establishes:

- One facility/site with only Wards A and B; a reporting instruction independently approved for this mock says to count each eligible occupied stay once at **Day2 00:00**, using the same cutoff for both wards. An internal move does not create another hospital admission. Eight eligible occupied stays exist; no other movement, admission, discharge, death or eligibility change occurs during the interval below. These are stipulated facts, not newborn classification derived from C1.
- Attributable source snapshots show A=6 at Day1 23:50 and B=3 at Day2 00:00. An independently retained movement record establishes one A→B move effective Day1 23:55, present in both source histories. Thus the earlier A snapshot includes the stay later counted in B. The movement evidence is assumed independently reliable; adding a report comment alone would not establish it.
- A separate mock delegation authorizes Reviewer R to approve **report corrections only**. Approved report version v1, accepted Day2 09:00, records 9 from the mixed-time snapshots; a retained working note identifies those versions/cutoffs. This authority and acceptance evidence is stipulated outside C1, not borrowed from ESIC roles.

| Check | Conditional arithmetic | Documentary implication |
|---|---|---|
| Mixed-time v1 | 6 + 3 = **9** | Adds snapshots for different instants; the moved stay is counted twice. Acceptance of v1 does not prove accuracy. |
| Align A to stipulated cutoff | 6 − 1 = **5**; B remains **3** | Adjustment is supported by the independent timed movement and no-other-change premise, not a guess that totals should balance. Internal movement does not change facility population under the mock instruction. |
| Corrected same-cutoff total | 5 + 3 = **8**; v1 excess **1** | Resolves this discrepancy only. It does not prove all source entries correct, completeness of other days or a monthly total. |

Retain original snapshots, movement evidence, approved/accepted v1 and working calculation. A separate correction record created **Day2 10:00** explains cutoff mismatch, cites the supporting evidence and proposes v2=8; R approves at10:15 under the separately stipulated delegation, and receiving-office evidence records v2 acceptance at10:30, referencing v1 as superseded **for this report**. These are mock evidence premises, not C1 signature/version fields. If authority, movement timing, exclusivity or version acceptance is missing, keep the discrepancy unresolved. Do not backdate creation, replace originals or rewrite the clinical source record. Reporting approval grants no clinical-record edit authority.

For this single stipulated cutoff, eight is a census count; no monthly IP-days, capacity, occupancy or length-of-stay result is computed. Source-defined IP days would require the relevant complete, consistently defined daily series. Neither count nor report acceptance proves patient receipt, clinical readiness or nurse assignment.

<a id="separate-c2-procedure-comparator-and-locator-check"></a>

## Separate C2 procedure comparator and locator check

C2's ESIC/ESIS2025 reporting-role statements remain in the [candidate inventory](census-and-operating-return-candidates.md#candidate-sources-and-selection). They are not APVVP roles, present-day appointments or authority for the fictional example. Normal download and visual check confirm **printed160 = physical PDF178**, §§16.12–16.13; [corrected exact locator](https://esic.gov.in/attachments/publicationfile/Standard_Operating_Procedures_SOPs_for_Hospitals_under_the_ESIC_ESIS_2025_English_1753854796.pdf#page=178). Physical PDF160 instead prints142. Initial `#page=160` was therefore wrong and is corrected in candidate navigation. Native extraction returned page numbers without body text; the earlier web extraction is not native PDF text verification. PDF178 visually confirms the already recorded preparation/compilation/approval distinctions; no census data-entry blank obtained.

<a id="ordinary-reconciliation-and-review-boundary"></a>

## Ordinary reconciliation and review boundary

Definitions, common cutoff, attributable movement evidence, independently grounded inclusion/exclusion, review authority and original/corrected/accepted report versions come before automation. A balanced total alone cannot validate them. No current legal duty, reporting execution, clinical classification, universal metric, dashboard/schema or AI effect established. All37 U remain untested; no new AI proposal.

Reuse [patient](../../domains/patient-access/registration/entities/patient.md), [stay/bed allocation](../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [ward receipt/assignment](../../domains/hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md), [facility parties](../../domains/organisation/facilities/entities/establishment-parties.md) and [record authority/custody](entities/release-authority-custody-and-hold.md). No new entity or reporting area. Trace accepted; no further search, real reporting, outreach, implementation, commit or push.

<a id="access-and-validation"></a>

### Access and validation

C2 normal retrieval: 348 PDF pages, 22,256,342 bytes; SHA256 `c0b7da1d1ae93c96547a8dee561ffbb13228ab3060c3bdb17a0fca27ac95580d`. Physical PDF160 and178 visually checked for mapping; no blanket +18 offset asserted for uninspected pages.

**197 Markdown files /3,622 local links /0errors; all37 U unchanged.** Owning/candidate/medical-records/entity/source/tracker/current-review routes resolve. Independent conservation arithmetic reconstructs pre-move B=2 and post-move A=5: both same-time totals equal8; mixed-time9 exceeds8 by1. Selected page/context visual checks and C2 locator verification complete. Temporary downloads/renders removed after verification.
