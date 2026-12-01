# Discharge

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="planned-inpatient-discharge-preparation-and-record-release"></a>

# Planned inpatient discharge preparation and record release

Care/records entity synthesis: [Summary/version/departure/bed readiness](entities/summary-departure-and-bed-readiness.md); [entity index](../../catalogue.md#care-handoff-and-records-entity-group).

Begin at the treating team's documented discharge decision. End when the patient or authorised recipient receives the discharge papers and the ward records departure or transfer of responsibility, or at a documented pending state. This continues the accepted [same-ward handover tranche](../nursing/README.md#first-handover-tranche), including its [pending-report and amendment case](../nursing/endorsement-trace.md#one-fictional-pending-report-through-shift-change).

Clinical discharge decision, insurer approval, financial clearance, signed summary, paper receipt, physical departure, recorded bed release and cleaning/readiness each need their own evidence and time. A form's discharge date/time needs interpretation before it can establish any of those events.

Inter-facility transfer, death, leaving against advice and unresolved critical findings are alternative boundaries in the [operations map](../../../journeys/clinic-and-hospital.md). This first inventory concerns an ordinary planned inpatient discharge and administrative exceptions. It gives no treatment or clinical-release criteria.

<a id="settings-and-evidence"></a>

## Settings and evidence

| Setting | Evidence for this inventory | Scope and remaining uncertainty |
|---|---|---|
| **ABVIMS and Dr Ram Manohar Lohia Hospital (RML), Urology, New Delhi** | RMLH/SOP/URO/34, issue 01, 18 April 2024, **§15, pp. 46–47**, assigns the consultant/specialist's decision and record check, doctor's signed summary and handover, written/verbal instructions and a retained copy with nursing staff. **Annexure 21, pp. 161–162**, is an actual blank Discharge/Death Summary with identity/stay references, investigation and treatment sections, follow-up space and Senior Resident/Head of Unit sign-off areas. [Procedure](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20UROLOGYa58bdfcd-4c3c-4ca4-9c69-5ad099f8a698.pdf#page=46), [specimen](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20UROLOGYa58bdfcd-4c3c-4ca4-9c69-5ad099f8a698.pdf#page=161) | Department-specific policy and embedded blank, visually inspected. The document combines discharge/death purposes. This study uses the planned-discharge boundary. No completed issue, recipient acknowledgement or current electronic equivalent was verified. |
| **VMMC and Safdarjung Hospital, New Delhi** | **Discharge Policy**, effective 1 March 2023, **§§3–5.5 and 5.8, 5.10–5.11**, printed/PDF pp. 2–4, names treating doctor, nurse, billing and medical-record staff, a written order, summary preparation, resident-on-duty compliance responsibility, discharge register at the nursing station, nursing explanation/file completion and provision of a summary. [Policy](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Discharge%20Policy.pdf#page=2) | Published institutional policy. It names billing staff without showing a routine billing-clearance sequence. Register fields, who timestamps departure and recipient proof remain open. |
| **AIIMS New Delhi** | **2021 Nursing Services Manual**, Chapter 8, Discharge of a Patient, printed pp. 26–28/PDF pp. 34–36, names the resident's summary, nurse's bill check, papers handed to the patient with number-wise receipt recorded behind the face sheet, bed marked vacated after departure, then cleaning/readiness. [Manual](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/NURSING%20SERVICES%20MANUAL%2C%20AIIMS%20NEW%20DELHI%20-25-2-21.pdf#page=34) | A separate hospital's documented receiving and bed-release sequence. No matching blank face-sheet reverse, departure log or readiness record was verified. Current implementation remains open. |
| **Santokba Durlabhji Memorial Hospital (SDMH), private hospital, Jaipur, Rajasthan** | **Discharge items 1–4** begin with the consultant's decision and name explanation by doctor, nurse and dietician. **Admission item 5** describes Mediclaim verification at admission. [Patient care services](https://labreports.sdmh.in/patient-care-services) | Local private-hospital instructions. Admission Mediclaim approval leaves discharge-stage insurer authorisation, financial clearance, summary signatories and recipient/departure records to verify. |
| **ACTREC, Tata Memorial Centre, Kharghar, Navi Mumbai, Maharashtra** | **Discharge Procedure, Refund of Medicines, Discharge Card and Settlement of Account**, with **Interim Bills**, describe the treating doctor's card, Front Office settlement, medicine-return refund memo adjusted against the final bill, and deposits/refunds/discrepancies settled at final-bill generation. [Inpatient instructions](https://www.actrec.gov.in/index.php/in-patient-procedure) | Public cancer-centre instructions. Adjustment in a final bill leaves an actual excess-deposit repayment, timing, recipient and approval to verify. Their unresolved-bill query route names the Medical Superintendent's office. No Jaipur refund rule follows from this example. |

The sources have different scopes. Their role assignments, records and financial dependencies cannot establish a shared hospital workflow.

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only planned-discharge checkpoint,18November2026 — accepted at source-purpose/version/recipient learning-navigation limits.** Acceptance establishes no actual discharge, approved/received summary, later clinical review, resolved balance or verified ready location/next receiver. This learning/navigation inventory preserves source purpose/version and exact owning observations, not a required field set or universal discharge/bed-turnover workflow. Full tables stay in their owners. No searches/downloads/new family, current clinical/legal/staffing/source/adoption check, new patient/amendment fiction or care/cleaning instructions. Combined source title does not extend scope to death, DAMA or emergency routes.

| Retained concept and plain meaning | Exact existing observation/mapping/source owner | Supported relationship and material missing join |
|---|---|---|
| Clinical discharge decision/order versus summary preparation/signing/issue | [RML policy-to-record mapping](summary-trace.md#what-policy-and-other-records-add), [summary fields](summary-trace.md#annexure-21-in-visual-order) | RML departmental policy names decision/record check and signed-summary handover; blank signatory areas differ from SOP approval. Actual decision author/time, current authority, particular approved/issued summary version and changed/withdrawn order remain unverified. A signature/date proves no completed care or departure. |
| Correct person/stay and source/page/version association | [RML header/continuation](summary-trace.md#annexure-21-in-visual-order), [summary/version home](entities/summary-departure-and-bed-readiness.md#summary-authorship-content-and-version) | CR/ward/scheme and admission/discharge labels have source scope, no separate verified IPD/physical-bed reference. Page2 lacks repeated patient-reference header. No universal reference conversion, same-day stay or page/version association inferred; original/corrected history and author/recipient linkage missing. |
| Clinical narrative/instructions, selected reports/images/papers and recipient | [RML narrative/roles](summary-trace.md#annexure-21-in-visual-order), [AIIMS paper-receipt comparison](summary-trace.md#what-policy-and-other-records-add), [record custody/authority](../../../platform/records/entities/release-authority-custody-and-hold.md) | Narrative investigation/advice spaces are not actual attached reports, an enclosure/version manifest or verified explanation/understanding. RML patient/attendant communication and AIIMS number-wise receipt prose supply different expectations, no matched receipt blank/completed release. Actual approved selection, original/copy custody, action-specific recipient authority and receipt remain missing. |
| Summary author/signing doctor versus notifying/handing-over staff and actual recipient | [Senior Resident/Head of Unit source prompts](summary-trace.md#annexure-21-in-visual-order), [policy roles](summary-trace.md#what-policy-and-other-records-add) | Role headings identify sign-off candidates, not draft author, delegate, exact attestation, current authority or signature time. Patient/helper/collector, notified doctor and onward recipient differ. Neither title/signature nor packet pickup is blanket authority, clinical review or received/understood instructions. No signature-only acknowledgement rule. |
| Pending/amended results, later summary/note and accepted follow-up/onward work | [Lab release/version/receipt](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence), [summary revision gap](entities/summary-departure-and-bed-readiness.md#summary-authorship-content-and-version), [home-care acceptance boundary](../../clinical-care/home-care/entities/referral-acceptance-and-attendance.md) | Pending test, released report, report amendment, later clinical note and revised summary have different objects/authority. ICMR lab amendment guidance is not an RML summary-revision rule. No received later version, documented review or accepted pending owner. Written follow-up/referral is not confirmed appointment, outside acceptance/attendance or completed care; CanSupport retains palliative scope. |
| Bill/claim/clearance versus money received, allocation and patient responsibility | [Discharge financial comparisons](summary-trace.md#what-policy-and-other-records-add), [receipt/allocation/refund](../../finance/self-pay/entities/receipt-allocation-and-refund.md), [claim/settlement home](../../finance/private-insurance/entities/claim-and-settlement.md) | AIIMS bill check, ACTREC adjustment and Hinduja settlement/on-account timing are separate settings. Final bill, insurer decision, adjustment/refund memo and actual bank/patient repayment differ; entitlement/patient responsibility and correct stay allocation need evidence. No universal financial-clearance gate on clinical discharge, papers or care. |
| Issued papers/administrative discharge entry versus physical departure | [Paper receipt/departure owner](entities/summary-departure-and-bed-readiness.md#paper-receipt-and-actual-departure), [policy/record mapping](summary-trace.md#what-policy-and-other-records-add) | Combined discharge/date field has no separate preparation/signing/issue/departure clocks. Safdarjung names a register without inspected layout; AIIMS describes departure and subsequent vacancy update. Actual departing person/stay/location, event-versus-entry time, actor and received paperwork remain unjoined. No clock definitions or additive interval invented. |
| Departure/vacancy update versus cleaning/recheck/readiness and next allocation | [AIIMS bed-stage distinction](entities/summary-departure-and-bed-readiness.md#bed-readiness-and-downstream-records), [separate environmental checklist](../../support-operations/cleaning/entities/cleaning-entry-and-exception-follow-up.md), [next allocation/receipt boundary](../admission/entities/ipd-admission-and-bed-allocation.md#bed-allocation-and-occupancy) | A discharged person, empty room, vacancy entry, work mark, recheck/readiness acceptance and actual next allocation/receiving team differ. No matched turnover log or current ready staffed capacity verified. Gandhi weekly/monthly checklist is not a patient-bed turnover record or AIIMS adoption; no cleaning/reuse/staffing/safety instructions or automatic ready status. |
| St John's limited composite bed-clearance endpoint versus individual clocks/readiness | [Accepted B1/B2 access outcome](bed-clearance-audit-candidate.md#new-family-provenance-and-finite-access-outcome), [rank4 limits](bed-clearance-audit-candidate.md#rank4-distinctions-and-unresolved-receiving-responsibility) | Institutional partial reproduction defines exit→housekeeping→HMIS clearance for reallotment as a composite endpoint. Original full paper/tables/individual event mappings inaccessible; no full-study review, measured burden or actual ready capacity/next-allocation/receiver chain adopted. No retries or reconstructed/additive clocks. |
| Published duration/experience versus local/current or causal benefit | [Study denominators/endpoints](measured-discharge-evidence.md#small-evidence-table), [interpretation limits](measured-discharge-evidence.md#what-is-supported-and-what-is-still-missing) | KG2010–11 body decision/order versus table physician-visit start ends at summary handover; historical baseline and missing post n/continued unmet target limit the bundled comparison. Kerala2018 study's69 case sheets retain physician-written order/advice→billing completion versus ward-departure ambiguity, unavailable payer-specific n and non-significant payer contrast, not equivalence. Apollo December2025–June2026 HIS decision→physical-exit phase aggregates lack phase counts/adjusted comparator. Source periods/units/starts/ends/null and contrary results stay separate, no pooled/additive duration or today's burden/causal/AI benefit. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved routes](summary-trace.md#saved-discharge-version-recipient-and-departure-readiness-navigation-check-18-november-2026) connect plain concepts to exact source/field/policy/version owners and explicitly stop at missing receipt/closure. RML2024 departmental blank/prose, AIIMS2021 instructions, Safdarjung2023 policy, published hospital financial/settlement instructions, Gandhi environmental blank, St John's partial/access outcome and studies are different evidence; they do not form one actual stay or universal process. Source headings/approval and publication dates do not prove current authority/adoption, completed work or clinical understanding. Old fictional cases stay fictional/unextended.

Three relationships remain most material: **attributed discharge decision/source findings → particular approved summary/selection/version and authorised recipient receipt; pending/amended information → later documented review/revised record and accepted onward responsibility; and physical departure/location → attributable vacancy/work/readiness acceptance and next allocating/receiving team.** Financial decision, money/allocated balance and patient responsibility remain separate joins. No invented version boxes, clocks, cardinalities/statuses/permissions or required fields/types/keys/ERD/schema/dictionary/ideal workflow.

A specific public issue/receipt or turnover artifact could clarify intended record/authority, but no future online follow-up or query payload is proposed here. Actual source/person/stay/version/recipient, departure, readiness and accepted onward work require later specifically authorised local attributable evidence; no contact/private access initiated. Ordinary authorised source/clinical-document/recipient/version and accountable receiving/closure evidence precede AI; all37 hypotheses remain untested, no forced ideas or validated local value.

**Earlier question — parked for later specifically authorised local attributable evidence:** at one hospital, what attributable record connects a patient's physical departure to the same location's readiness acceptance and the next allocating team's receipt of that information? Later evidence question only, no cleaning/care criterion, new patient/correction, required acknowledgement format or source hunt. Stop for review.

<a id="two-fictional-cases"></a>

## Two fictional cases

<a id="ordinary-planned-discharge"></a>

### Ordinary planned discharge

The treating consultant records a planned discharge for Fictional Stay A. Suppose the responsible doctor drafts a summary, the required signatories approve it and the ward assembles the specified reports and instructions. Staff complete the documented financial checks and explain the papers to the patient. The patient acknowledges a versioned paper set and enclosure list. The ward records later departure, followed by bed release and cleaning/readiness.

This is an invented test of the candidate list. RML supplies a summary/handing-over procedure, AIIMS supplies receipt and bed-stage distinctions, and Safdarjung supplies a register candidate. Their combined illustration establishes no actual hospital sequence or shared form. Who can view each record and the exact signatories, acknowledgement and readiness evidence need local verification. The case ends at the fictional recorded departure after paper receipt.

<a id="financial-clearance-pending-while-a-report-arrives"></a>

### Financial clearance pending while a report arrives

The consultant has recorded a discharge decision and a summary draft exists, but the final bill has a disputed deposit adjustment. In this invented case, financial clearance remains pending. A laboratory report then becomes available after the draft was prepared. [Report release and receipt](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) remain separate from discharge-summary approval and clinical review.

Who can resolve the bill discrepancy, approve an adjustment or exception, and inform ward staff? ACTREC's published billing-query route supplies an institutional contact role, with decision limits and repayment evidence open. Who reviews the late report, decides whether the draft or discharge order changes, issues the final papers and follows an amendment after departure? Those clinical and documentary authorities require the local policy. The case ends at a documented pending state. It implies no rule that papers must be withheld and no permission for departure.

<a id="recommended-first-artifact-for-detailed-review"></a>

## Recommended first artifact for detailed review

The [Annexure 21 field and policy trace](summary-trace.md) follows the two-page blank in visual order, with ordinary and late-report fictional cases. The candidate inventory is accepted. The planned-discharge tranche is closed at the public-document evidence level.

<a id="first-planned-discharge-tranche"></a>

## First planned-discharge tranche

The inventory and [summary/receipt/departure trace](summary-trace.md) retain distinct sign-off, issue, financial, receipt, departure and readiness events. Local revision, recipient-authority, clearance and bed-stage evidence remain open. See the [closeout and financial-area recommendation](summary-trace.md#planned-discharge-closeout-and-next-broader-area), [staff questions](../../../research/deferred-field-validation.md#planned-inpatient-discharge-and-record-release) and [source register](../../../research/sources.md#planned-inpatient-discharge-evidence).

<a id="validation-notes"></a>

## Validation notes

Public evidence checked on 17 November 2026. All five source URLs responded successfully. Local links and inventory tables were checked. RML's blank Annexure 21 was visually inspected on both pages. Its planned-discharge procedure was read from the downloaded institutional PDF. Safdarjung's policy pages were visually inspected. No completed discharge record, live financial status, local electronic screen, observed departure or real patient information was used. Current implementation, pending-results procedures and Jaipur adoption remain unverified.

The [self-pay billing inventory](../../finance/self-pay/README.md) takes the financial dependency into the next facility-operations segment.

<a id="observed-discharge-problems-and-impact"></a>

## Observed discharge problems and impact

The [discharge turnaround literature comparison](measured-discharge-evidence.md), 18 November 2026, adds three original source-scoped studies: historical named-site paperwork improvement, a payer comparison with unresolved endpoint wording, and a recent named-site facility QI report with missing phase denominators. Papers handed over, financial clearance, physical departure and bed ready remain different. No complete planned-only payer/bed-ready cohort, national burden, causal intervention/insurance effect or cost/AI saving established. [Next bounded question](measured-discharge-evidence.md#existing-homes-and-next-bounded-question); actual local operation still unverified.

<a id="bed-clearance-audit-candidate"></a>

## Bed clearance audit candidate

[St John’s institutional partial audit record and access limit](bed-clearance-audit-candidate.md) adds a source-defined composite exit/housekeeping/HMIS-clearance-for-reallotment endpoint. Four queries stopped; original full paper/tables/layouts inaccessible, no burden estimate adopted. B1 accepted only as limited institutional method/endpoint evidence, B2 as an inaccessible original-paper lead; no retry/alternate-host hunt/deeper trace/scenario or verified readiness/next-allocation/receiving chain or broader discharge rule.

<a id="pending-investigation-follow-up-artifact-discovery-outcome"></a>

## Pending-investigation follow-up artifact discovery outcome

**19 November2026 — finite two-query discovery; no qualifying original identified, direction parked.** The proposed artifact was one Indian institution's unpopulated pending-investigations-at-discharge follow-up register/form with instructions identifying the intended receiving/reviewing role and ownership of unfinished follow-up. This was a plausible documentary question, not a proven available artifact, national priority or actual care finding. It would address the [existing pending-result/review gap](#candidate-inventory), without establishing local execution.

Root preflight approved the following exact `search_query` objects. They were executed **once together in one batch**, both attempts counted; no domains were specified or restriction claimed:

```json
[
  {"q":"India hospital \"pending investigation reports\" \"discharge\" policy"},
  {"q":"India hospital \"pending results\" \"discharge\" \"register\""}
]
```

The returned result set contained third-party job descriptions/manual uploads, general discharge/record-collection FAQ/advisory material, overseas publications, a legal-case result and populated software examples. None was selected as the required institution-owned unpopulated follow-up artifact. **No result page/original/artifact was opened or downloaded; inspected pages: zero.** Search-result excerpts were screened only for discovery eligibility, not adopted as source facts about clinical responsibility, legal duties, current processes or actual outcomes. No individual, clinical or populated-record values were copied into this note. No original locator/issuer/date or receiver/unfinished-follow-up fields were verified because no qualifying original was selected.

This does not establish that such a register or process does not exist. The saved [lab release/receipt distinctions](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence), [ward pending-work policy](../nursing/endorsement-trace.md#published-stages-roles-and-checks) and [summary/version/receipt gaps](entities/summary-departure-and-bed-readiness.md#summary-authorship-content-and-version) remain unchanged. Intended follow-up roles/layout, current adoption/delegation, correct person/stay/request/report/version association, actual receipt/review, accepted pending owner and completion remain missing; actual local evidence still needs separate specific authorisation. No source-required fields, closure/status or workflow inferred.

**Stop:** both approved attempts consumed; no extra query/domain change/retry, original-host hunt, inaccessible workaround, new family, trace/case or reopening of closed families. Any future search needs [new exact-payload preflight](../../../research/history/research-log.md#future-search-payload-review-control); this direction is parked, not queued for automatic continuation. All37 hypotheses remain U. Research-only: no private access, outreach, live/clinical/financial/Git action, schema/design or implementation. Navigation check after this note:212 Markdown files /4,824 local links /0errors; prior counts remain historical.
