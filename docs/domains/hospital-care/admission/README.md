# Admission

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="same-hospital-opd-to-ipd-admission-and-bed-allocation"></a>

# Same-hospital OPD-to-IPD admission and bed allocation

<a id="hospital-stay-and-discharge-workflow-review"></a>

## Hospital stay and discharge workflow review

**23 November 2026 — area4 prepared from saved research.** This links [registration/arrival](../../patient-access/registration/README.md#patient-registration-and-appointments-workflow-review), [clinical capture](../../clinical-care/consultation/README.md#opd-consultation-and-clinical-capture-workflow-review), admission, continuing care, movement and departure. The common flow is explanatory research, not an institution's adopted SOP or proof of actual local operations.

Read the flow → [17 concept purposes](entities/ipd-admission-and-bed-allocation.md#working-hospital-stay-concepts) → [87 grouped field concepts/10groups](allotment-slip.md#hospital-stay-and-discharge-working-field-inventory) → [20 logical mappings](entities/ipd-admission-and-bed-allocation.md#working-hospital-stay-relationships). These are not tables/atomic columns/mandatory forms. Source S, description D and candidate C information remain distinct. No new source hunt was needed.

<a id="common-flow-and-parallel-work"></a>

### Common flow and parallel work

Entry can be planned, direct/unplanned or referred. The order of administration and care varies; records may be completed at different times. The functions below are not mandatory separate jobs or final access/approval rights. Clinical protocols and triage are outside this map.

| Step | Who maintains the information | Records/links to explain | Main boundary |
| --- | --- | --- | --- |
| **1. Capture proposed entry and source context** | Referring/admitting coordination and clinical functions | Patient/reference, recommendation, requested work/accommodation and supplied documents | Recommendation/allotment is not actual stay, available bed or verified funding |
| **2. Identify actual admission/stay context** | Receiving/admission functions | Local stay references, relevant dates and patient/source association | Number/date labels are not interchangeable; provisional identity remains explicit |
| **3. Allocate and receive at a relevant location** | Allocation and ward/receiving functions | Intended room/ward/bed, physical presence, initial occupancy and received care context | Paper allocation, actual occupation and nursing responsibility differ |
| **4. Record assessment and responsible work** | Nursing/clinical teams | Initial findings/history, contributor/sign-off context and relevant assignment | Roster, copied diagnosis or second signature is not universal acceptance/clinical review |
| **5. Maintain continuing notes and instructions** | Treating/recording functions | Progress, assessments, orders, relevant source/time and meaningful changes | Order, changed order and performed work differ; no treatment rules supplied |
| **6. Keep medicine supply and administration distinct** | Prescribing, pharmacy/ward and nursing functions | Order, issue/custody, administration entries and clarification/exception context | Chart capacity/blank cells do not prove due/missed doses; supply does not establish administration |
| **7. Connect investigations/procedures and reviews** | Clinical/diagnostic/specialty functions | Requests, performed events, report versions and recorded review/actions | Test/procedure advice is not completion; ICU/OT/blood pathways remain conditional |
| **8. Hand over or move work and the patient** | Outgoing/incoming team and coordination | Relevant pending information, responsibility, departure/arrival and location changes | Same-stay ward movement, internal opinion and external transfer are different |
| **9. Plan discharge or other onward work** | Treating/reviewing team with coordination | Clinical plan, pending results, advice, relevant destination/continuation | Plan is not summary issue, actual departure or accepted next care |
| **10. Prepare and issue relevant documents** | Clinical/records and separately financial functions | Summary/version/sign-off, instructions, packet and financial-position crosslink | Documents, balances and clinical decisions have distinct meanings; no universal financial departure gate |
| **11. Record actual departure and continuation** | Ward/transport/receiving/continuing functions | Physical exit, intended/actual destination, document receipt and remaining work | Departed patient may still have pending review; referral/home-care advice is not attendance |
| **12. Understand the location's next availability** | Ward/support/resource functions | End of occupancy, cleaning/service context, limitations and readiness decision | Vacated, cleaned and staffed/usable bed are not automatic synonyms |

Care, support and finances run in parallel; this is not a mandatory linear processing order. Recorded death, interrupted/contrary-to-advice departure, emergency entry and day-care/observation need their own context, not an invented universal discharge status or legal procedure.

<a id="common-variations-and-failure-cases"></a>

### Common variations and failure cases

| Situation | Information distinction to preserve |
| --- | --- |
| Requested room unavailable or allotment lapses | Preference, source-specific allocation period, revised destination and actual receipt; no universal deadline/entitlement |
| Same patient moves ward, ICU or procedure location | Stay/person, location interval, clinical responsibility and sending/receiving work; no automatic new admission |
| Initial assessment signed but handover unclear | Assessment/signature scope differs from accepted patient/item responsibility |
| Medication line has no entry or the order changes | No automatic inference of due/missed/refused administration; retain actual clarification/source context |
| Report arrives/amends during or after departure | Source version, release, receipt, clinician review, resulting advice and pending responsible work differ |
| Summary revised after a copy is issued | Original/revised document, source/author/date and intended recipient/notice; no assumed redistribution |
| Financial position unresolved | Link the separate account/decision context without equating it to clinical readiness, departure or care rights |
| Patient leaves or another exit is recorded | Distinct facts about clinical decision, physical movement, documents, subsequent custody/civil work and remaining responsibility |
| Bed vacated but service not available | Support work, equipment/staff/other limitations and readiness are separate; no automatic bed-ready transition |
| Day-care or observation work occurs | Dated occasion, actual setting and any separate admission relationship; no hours threshold or automatic IPD classification |

**Conditional detail:** wards/room/bed organisation, ICU/OT, transfusion, specialised documentation, agency staffing, transport and outsourced continuation are added where relevant. A small clinic refers/advises onward work without pretending to run inpatient wards. A hospital may have several concurrent teams/locations within one stay.

**Review milestone:** common flow, concepts, field purposes, links, responsibilities and main exceptions prepared; actual local proof is not a gate. Detailed clinical criteria, current legal rules, payroll/financial posting, action permissions, schema and implementation remain unchosen. All37AI hypotheses U; staff feedback later.

<a id="earlier-admission-only-source-inventory"></a>

## Earlier admission-only source inventory

Entity synthesis: [IPD admission and bed allocation](entities/ipd-admission-and-bed-allocation.md); [entity index](../../catalogue.md#second-entity-group).

Begin when the treating consultant records a recommendation or order for inpatient admission. End when the ward receives the admitted patient or allocation remains pending. This continues the [OPD consultation study](../../clinical-care/consultation/README.md) and follows the accepted [outpatient dispensing closeout](../../pharmacy/dispensing/partial-supply.md).

Emergency triage is a separate entry route. Inter-facility transfer adds another organisation's acceptance and responsibility. Ongoing nursing starts after this handoff, and discharge supplies a later bed-release dependency. Financial/insurance and consent statements retain their source-specific administrative purpose; no general prerequisite or financial/consent gate on care is established here. These boundaries retain their separate owners.

<a id="settings-and-evidence"></a>

## Settings and evidence

| Setting | Published evidence | Limit |
|---|---|---|
| **Santokba Durlabhji Memorial Hospital (SDMH), Jaipur, Rajasthan** | **Admission items 1–5** describe the consultant's recommendation on the OPD sheet, counters in Emergency and IPD buildings, patient or attendant choosing a category subject to availability, an accommodation advance, financial counselling and admission consent. The receptionist checks papers and payment mode after availability confirmation. The Mediclaim office verifies approval or denial. **Registration / Consultation item 4** describes UHID on first registration and its reuse on return. [Patient care services](https://labreports.sdmh.in/patient-care-services) | Public instructions. A counter's location in Emergency does not establish emergency triage in this planned route. No blank admission, allotment or ward-receipt record was located for SDMH. |
| **JIPMER, Puducherry** | **Admission Procedure** names the doctor's admission order slip and OPD records, the admission clerk under Medical Records Department (MRD), a lifelong Unique Hospital Number and an admission-specific In-Patient / MRD number generated in HIMS. Patient Particular Slip and signed Income Declaration feed an Admission Record (I.P. Front Page). It also names an identity wristband and visitors pass before direction to the ward. [Hospital instructions](https://jipmer.edu.in/hospital-services/admission-procedures) | A named comparator for record and identifier candidates. The official page was verified by direct download after browser-fetch timeouts. No linked blank or completed record was verified. |
| **AIIMS Mangalagiri, Andhra Pradesh** | A public, one-page **Admission Slip for Private Wards** states that a room has been allotted, provides CR reference, date, ward, room, category, department and effective date, and limits validity to 6 p.m. It directs deposit and collection of the admission paper and names the private-ward in-charge/MS office and MS/representative signature. [Blank slip, p. 1](https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/ADMISSION-SLIP-FOR-PRIVATE-WARDS-FORM.pdf), [official download listing](https://www.aiimsmangalagiri.edu.in/download/) | Actual blank inspected visually. Private-ward scope. Meaning and lifetime of CR, expiry handling, actual occupancy and ward acknowledgement remain open. |
| **AIIMS New Delhi** | **2024 protocol**, “Admission of a patient” items 3–5, printed p. 1, names doctor/unit, slip and Central Admission Office face sheet. **Private ward items 2–3**, p. 2, describes waiting-list registration and vacancy communication. **Nurses responsibilities items 1 and 6**, p. 3, assigns bed provision on papers and physical presence to the nursing officer in charge, followed by communication to the resident. [Protocol, PDF pp. 3–5](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/PROTOCOL%20%20FOR%20%20ADMISSION%202024.pdf#page=3) | Published instructions, with historical circulars appended. Current implementation and access rights remain unverified. This procedure and the Mangalagiri slip belong to separate institutions. |

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only admission/ward-boundary checkpoint,18November2026 — accepted at source-purpose/location/version learning-navigation scope.** Acceptance establishes no completed admission, occupancy, actual patient/packet receipt, doctor review or accepted ongoing responsibility. Plain concepts below link to exact existing observations, mappings and source versions; full field tables stay in their owners. This is learning/navigation, not a required field set, clinical admission criterion or ideal hospital workflow. No searches/downloads/new source family, current authority/licensing/capacity/staffing norm or local-adoption check. Existing fictional examples remain explicitly fictional, without extension or identity/correction resolution.

| Retained concept and plain meaning | Exact existing observation/mapping/source owner | Supported relationship and key missing join |
|---|---|---|
| Recommendation/request versus allocation/registration/admission | [Recommendation-to-ward comparison](allotment-slip.md#recommendation-through-ward-receipt), [SDMH/JIPMER sources](#settings-and-evidence), [OPD note home](../../clinical-care/consultation/entities/opd-consultation-and-note.md) | SDMH names consultant recommendation on an OPD sheet; JIPMER describes order/registration records; Mangalagiri blank has no recommendation block. Requested admission, administrative issue, physical presence and accepted inpatient care are not one event. Actual order/author/current authority and accepted request-to-allotment association remain missing. |
| Person/local registration versus OPD attendance and IPD stay reference | [Admission/stay home](entities/ipd-admission-and-bed-allocation.md#ipd-admission), [patient/source-reference inventory](../../patient-access/registration/README.md#candidate-inventory), [initial-record header](ward-receipt.md#relevant-fields-in-visual-order) | JIPMER page distinguishes lifelong hospital and admission-specific numbers; SJH blank separately labels UHID No./IP NO. Mangalagiri CR No. has unresolved meaning/linkage. No combined identifiers, verified same person, stay persistence or universal numbering/cardinality inferred. |
| Patient, accompanying helper/family reference and action-specific financial/consent roles | [SJH header/kin prompts](ward-receipt.md#relevant-fields-in-visual-order), [patient/other-role home](../../patient-access/registration/entities/patient.md), [MMM limits](../../../platform/records/clinical-care-consent-candidates.md) | Source name/age/sex/family labels do not establish actual attendant, guardian, decision-maker, payer or representative authority. MMM remains undated webpage assertions, no controlled clinical policy or inspected consent blank. No general consent/financial prerequisite or gate on care; explanation, authority and actual recorded agreement/receipt remain unverified. |
| Referring/recommending versus admitting/treating/notified doctor, allocating desk and receiving team | [Institution-specific roles](allotment-slip.md#recommendation-through-ward-receipt), [ward-receiving responsibility](ward-receipt.md#receiving-action-and-responsibility), [clinical-authority limits](../../../platform/access/evidence/README.md) | Requested/recommending clinician, administrative issuer, receiving nurse/team and notified unit resident have different source roles. No single-doctor relationship, universal hierarchy/delegation, current privilege or actual doctor acceptance/review follows from name, title, grant or notification. |
| Requested category versus allotted ward/room/bed or entitlement | [Private-ward slip labels](allotment-slip.md#slip-in-visual-form-order), [allocation versus occupancy](entities/ipd-admission-and-bed-allocation.md#bed-allocation-and-occupancy) | Mangalagiri prints ward/private-room and category in an allotment sentence, no separate physical-bed/requested-category/eligibility boxes. Category meaning is unresolved. No room/bed cardinality, approved entitlement or equivalence of preference/allotment/billing category. Actual accepted location/site/stay association missing. |
| Availability/waiting/possible reservation versus allotment and actual occupancy | [Recommendation/allocation mapping](allotment-slip.md#recommendation-through-ward-receipt), [AIIMS private-ward context](#settings-and-evidence), [bed-readiness boundary](../discharge/entities/summary-departure-and-bed-readiness.md#bed-readiness-and-downstream-records) | Vacancy assertion, waiting-list entry, time-limited allotment/document wording, allotted destination, occupied location and ready capacity differ. Blank validity does not prove a reserved bed or actual hold. No inspected reservation/occupancy history or live ready-bed board. A face sheet, paid deposit, bed slip or reported vacant room is not actual admission/occupancy/readiness. No priority/availability status system imposed. |
| Allotment, effective/validity wording and original/revised source | [Complete slip field/condition owner](allotment-slip.md#slip-in-visual-form-order), [source limits](#settings-and-evidence) | Undated Mangalagiri blank has Date, w.e.f. and a printed validity limit, no separate issue-time or change-history fields. Controlling date/event, expiry/extension/reallocation/cancellation and current version remain unverified. No clock derivation or automatic outcome from payment/time. Source signature/stamp is no actual authenticated allocation/receipt. |
| Face sheet/admission papers, bands/passes and packet custody | [JIPMER/AIIMS procedural mentions](#settings-and-evidence), [patient/paper receipt gap](ward-receipt.md#receiving-action-and-responsibility) | JIPMER names front-page/particular/income/band/pass records; AIIMS names face-sheet presentation. These are prose mentions, not inspected layouts or proof papers issued/received. Correct patient/stay, packet selection/version, recipient/copy custody and actual arrival remain unjoined. A pass or wristband proves no authority by itself. |
| Deposit/payment mode, payer/scheme and insurer decision versus hospital receipt/allocation | [Slip paragraph and absence of receipt](allotment-slip.md#slip-in-visual-form-order), [payment/allocation home](../../finance/self-pay/entities/receipt-allocation-and-refund.md), [private preauthorisation owner](../../finance/private-insurance/entities/preauthorisation.md) | Printed payer/scheme/deposit entries are local template instructions, not current tariff/eligibility/payment or universal admission rule. Insurer request/decision differs from actual hospital credit and from ward receipt. Correct payer/admission allocation, approval/version, exceptions and action-specific authority remain missing; no financial recommendation. |
| Intended destination/packet versus physical ward arrival and actual receiving action | [AIIMS receiving procedure](ward-receipt.md#sources-and-newly-identified-candidates), [receiving boundary](ward-receipt.md#receiving-action-and-responsibility) | Separate AIIMS2024 protocol describes papers plus physical presence and receiving action, with no matched acknowledgement blank. Mangalagiri/SDMH actual equivalent unknown. Neither destination text nor a signature-only inference establishes arrived person, received correct papers or accepted responsibility. |
| Initial record/assessment, sign-offs, doctor notification and ongoing assignment | [SJH initial-record fields](ward-receipt.md#relevant-fields-in-visual-order), [nursing receipt/assignment](../nursing/entities/ward-receipt-assignment-and-pending-work.md) | Admission timestamp, assessment entries and two nursing sign-offs have different prompts; ward-arrival clock and senior sign-off effect are undefined. AIIMS unit-resident notification does not prove review. RML/AIIMS shift endorsement/assignment evidence is another boundary; initial signature/location/census presence does not establish nurse assignment or accepted ongoing work. No assessment/care instruction or deadline applied. |
| Planned versus emergency/external entry and aggregate operating return | [Emergency packet/acceptance](../emergency/entities/emergency-reference-packet-and-acceptance.md), [external referral acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md), [historical census/return fields](../../../platform/records/community-hospital-operating-return-trace.md#actual-c1-fields-in-visual-order) | Emergency counter location is not a triage route; interhospital packet is not destination acceptance. Historical APVVP reporting-period/case/admission/IP-day aggregates are not a stay/bed movement or readiness record. Person, stay, physical location, capacity and report period retain distinct meanings; no clinical admission/handling rules or occupancy formula inferred. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved routes](allotment-slip.md#saved-admission-allocation-and-ward-reception-navigation-check-18-november-2026) now lead from plain concepts to exact field/procedure/version owners and stop at missing joins. Source-scoped public instructions, inspected private-ward/initial-record blanks, emergency/financial/consent contexts and reporting/bed-readiness evidence remain separate; different institutions are not one patient chain. No new clinical values, invented patient/correction, mandatory categories or ideal planned/emergency flow.

Three relationships remain most material: **correct person/order/local stay reference → attributable current allocation and location history; allotted destination/correct paper version → actual patient/packet receipt and accepted ward responsibility; and notified doctor/initial record → actual review, ongoing assignment and accepted remaining work.** Occupied/vacated/ready/staffed capacity and aggregate census do not fill those gaps. Current identity, source/authority/version, actual receipt and original/corrected history remain unverified.

A concrete public receiving artifact could clarify intended labels/responsibility, but no online follow-up or query payload is proposed here. Actual identity/stay/location association, received patient/papers, communication acknowledgement and accepted responsibility require later specifically authorised local attributable evidence; no contact or private record access initiated. Ordinary accountable identity/source/location/version/communication and attributable receiving responsibility precede AI; all37 hypotheses remain untested, no forced new idea or validated value.

**Earlier question — parked for later specifically authorised local attributable evidence:** at one hospital, what attributable record links the allotted destination and admission papers to the ward team's actual receipt of the patient and acceptance of ongoing responsibility? Later evidence question only, no required receipt format, signature-only test, source hunt or chosen workflow. Stop for review.

<a id="two-fictional-cases"></a>

## Two fictional cases

<a id="ordinary-planned-admission"></a>

### Ordinary planned admission

A returning outpatient has a recorded admission recommendation. The patient and attendant take the OPD sheet to the admission counter, request a bed category and complete the documented counselling, consent and payment dependencies. This illustrates SDMH's public route. The receptionist's final approval authority, admission number and paper set remain open.

For the endpoint, suppose an authorised allotment names a ward and bed and the receiving nurse confirms the patient's identity, presence and admission papers. The nurse records receipt and the treating unit is informed. This is a fictional completion with AIIMS New Delhi as a procedural comparator. What SDMH records and which staff can see that acknowledgement need verification. The example ends at ward receipt.

<a id="category-unavailable-or-allotment-conflicts"></a>

### Category unavailable or allotment conflicts

The consultant's recommendation is recorded, but the requested category has no confirmed bed. The patient and attendant need a clear pending outcome from the admission desk. Who may offer another category, decide priority, approve it or defer the admission remains open. AIIMS New Delhi supplies a separate waiting-list example. SDMH's waiting-list, reservation and escalation arrangements require evidence.

Suppose a paper subsequently names bed A while the ward reports it occupied. Admission staff and the ward nurse would need to reconcile the latest authorised allocation with physical occupancy and inform the consultant and patient of the pending outcome. Who can inspect another allocation, release or replace it, preserve the previous entry and communicate resolution is open. This is a fictional conflict for review. It ends with allocation pending. Any clinical urgency decision belongs to the treating team and the emergency boundary.

<a id="first-document-to-review"></a>

## First document to review

The [Mangalagiri allotment-slip trace](allotment-slip.md) follows the inspected blank in visual order, including its printed conditions, missing issue time, uncertain category meaning and unsupported CR-to-IPD link. The candidate inventory is accepted as a first pass. The allotment trace is accepted at the printed-template evidence level.

The [ward receipt and initial nursing admission trace](ward-receipt.md) closes the admission tranche at the public evidence level. See the [staff questions](../../../research/deferred-field-validation.md#same-hospital-admission-and-bed-allocation) and [source and validation notes](../../../research/sources.md#inpatient-admission-and-bed-allocation-evidence).

<a id="validation-notes"></a>

## Validation notes

Public sources checked on 17 November 2026. All five external source URLs responded successfully. JIPMER text was verified by direct download after browser-fetch timeouts. The Mangalagiri blank and the relevant AIIMS New Delhi protocol pages were visually inspected. Page numbers above distinguish PDF page positions from printed page numbers. No SDMH blank, live bed board, allocation log, role-permission record or ward acknowledgement was verified. The two cases are invented administrative walkthroughs. The inventory preserves these gaps for review with staff.

<a id="first-admission-tranche"></a>

## First admission tranche

The accepted candidate inventory and allotment trace now connect to [ward receipt and initial nursing admission](ward-receipt.md). The public-document tranche is closed with the remaining gaps stated in its [coverage and next-area comparison](ward-receipt.md#admission-tranche-coverage-and-next-area). Ward acceptance, real occupancy and local permissions still need actual facility evidence.

The [same-ward nursing shift handover inventory](../nursing/README.md) begins the next ongoing inpatient operations segment.

<a id="consolidated-concept-navigation"></a>

## Consolidated concept navigation

**25 November 2026 — research consolidation.** Use the [shared candidate concept catalogue](../../concepts.md#consolidated-candidate-concept-catalogue) for working meanings and [overlapping-term decisions](../../concepts.md#overlapping-terms-and-consolidation-decisions). This area remains the owner of its detailed fields, source observations and logical mappings; the catalogue links rather than replaces them. Its recommended vocabulary does not rename historical source labels or approve tables, mandatory fields, permissions or implementation.
