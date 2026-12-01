# Ipd admission and bed allocation

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ipd-admission-and-bed-allocation"></a>

# IPD admission and bed allocation

**IPD admission** concerns a patient's admission to inpatient care at a named hospital. **Bed/room allocation** concerns a destination assigned within that hospital. Recommendation, reservation, allotment, admission-paper issue, physical ward receipt and actual occupancy require different evidence. This is a scoped research distinction, not a universally fixed admission timestamp or permission to admit. [Entity index](../../../catalogue.md#second-entity-group) · [Refreshed admission learning inventory](../README.md#candidate-inventory) · [Two saved allocation/ward-reception routes](../allotment-slip.md#saved-admission-allocation-and-ward-reception-navigation-check-18-november-2026).

<a id="working-hospital-stay-concepts"></a>

## Working hospital stay concepts

**23 November 2026 — area4 common foundation.** These17 concept/record purposes connect admission, continuing ward work, movement and departure; they are not17 tables or clinical rules. [Flow/exceptions](../README.md#hospital-stay-and-discharge-workflow-review) → [87 grouped fields](../allotment-slip.md#hospital-stay-and-discharge-working-field-inventory) → [logical mappings](#working-hospital-stay-relationships). Reuse areas1–3 person/site/team/clinical context.

| Concept or record purpose | Plain meaning and boundary |
| --- | --- |
| Admission intention/recommendation | Proposed clinical/administrative entry, not actual admission or guaranteed accommodation |
| Patient stay and source references | The relevant inpatient activity/context, separate from continuing person identity and source document numbers |
| Accommodation request/allotment | Intended or assigned room/ward/bed; private-category wording is source-specific, not a universal entitlement |
| Actual occupancy interval | What physical place is used during relevant time; not inferred from a named room on a slip |
| Movement/transfer context | Meaningful from/to location and sending/receiving work; can occur within the same stay |
| Responsible clinical/nursing assignment | Relevant team/person responsibility and period; roster, census and actual taking-over differ |
| Assessment/progress record | Attributed findings/history/review context; initial and continuing work need not be one form |
| Clinical order/instruction | Attributable intended care and change context, not proof that work occurred |
| Medication supply/administration records | Separate source purposes for order, custody, recorded administration and unresolved clarification |
| Shift/team handover and unfinished work | What information/work is handed to whom and what remains pending; sending is not accepted responsibility |
| Diagnostic/procedure/other service records | Relevant requested/performed/result/review associations without recreating every specialty pathway |
| Discharge decision/plan | Clinician-recorded intention and coordination, different from summary production or physical departure |
| Summary/version/issued packet | Documentary account and instructions, their attestation/revision and intended recipient |
| Actual departure | Physical leaving context, distinct from clinical decision, financial position or bed readiness |
| Continuing/referral/transport arrangement | Relevant onward work and received responsibility; advice is not actual attendance/acceptance |
| Vacated bed/support work/readiness | Separate location/resource purposes before later allocation; no automatic readiness state |
| Other exit/body/civil context | Recorded death/interrupted/contrary-to-advice departure and separate related records, not a universal outcome/legal workflow |

<a id="working-hospital-stay-relationships"></a>

## Working hospital stay relationships

These20 logical connections explain common information flow. They do not prescribe fixed keys/cardinalities, clinical criteria, financial gates, permissions, status names or database transitions.

| Things connected | Meaning to preserve | Main exception or boundary |
| --- | --- | --- |
| Patient/source registration ↔ admission intention ↔ stay | Connect proposed and actual care context without merging source references | Recommendation, booked room or paper issuance is not actual admission |
| Stay ↔ relevant source/stay references | Preserve source-specific IP/UHID/CR/date context | Similar labels do not define a universal number or same-record association |
| Stay ↔ requested/allotted accommodation | Distinguish preference and stated allocation | Room category, beneficiary entitlement and actual bed are not automatically one value |
| Allotment ↔ physical occupancy | Explain whether/when an assigned location is used | Reservation/allocation does not establish arrival, actual occupation or readiness |
| Occupancy/movement ↔ site/ward/room/bed | Keep the physical context through time | Location change does not automatically create a new person or admission |
| Stay ↔ clinical/nursing responsibility period | Know the relevant team/assignment context | A staff roster, location or signature alone does not establish taking over care |
| Stay ↔ assessment/progress records | Relate source findings/notes and dates to the relevant work | Admission/arrival/assessment/entry/signature times can differ |
| Clinical order ↔ relevant work/performance | Separate intended instructions from action | A note/order is not automatically performed treatment or a charge |
| Medication order ↔ pharmacy/ward supply | Relate intended medicine to separate custody evidence | A chart lacks proof of issue, return or actual current availability |
| Medication order ↔ recorded administration/context | Keep prescribing, event and entry meanings distinct | Empty or signed cells do not establish invented missed-dose or schedule rules |
| Handover ↔ outgoing/incoming functions ↔ pending items | Understand information, receiver and next responsibility | Sent note/signature is not automatically accepted unresolved work |
| Diagnostic/procedure request ↔ service/report/review | Keep performed work and version-specific clinical review separate | Rejected/repeated work or later report may outlast a ward/location or stay |
| Internal opinion ↔ movement/transfer context | Separate advice from physical transfer and receiving work | ICU/OT/ward move is not automatically hospital discharge or new stay |
| Clinical discharge decision ↔ summary preparation/sign-off | Relate intended exit to its documentary account | Summary date/signature does not alone establish departure or universal approval rules |
| Original summary ↔ revision/issued version/recipient | Preserve which version was issued and what changed | Revised copy is not automatically received or incorporated into onward work |
| Discharge plan ↔ financial position/reference | Link separate clinical and financial contexts | No universally required paid-before-care/exit rule or balance-derived clinical decision |
| Plan/document ↔ actual departure/destination | Distinguish intended and physical exit | Departing does not prove receipt/understanding, completed referral or ready bed |
| Departure ↔ onward care/transport/receiving work | Explain continuing responsibility and pending information | Home-care referral/advice is not allocation, attendance or accepted follow-up |
| Occupancy end ↔ support work ↔ readiness ↔ later allocation | Distinguish vacancy, work performed and usable resource | Cleaning/service note or discharged label is not automatic staffed-bed availability |
| Stay/exit ↔ change or special-context records | Explain uncertainty, correction and separate death/other-exit records | No generic legal outcome taxonomy, identical body/clinical/civil pathway or automatic closure |

**Review boundary:** source-proven blanks/processes and C common concepts are enough to explain the basic inpatient model. Actual local grants/acceptance/credit and every clinical specialty procedure remain outside this inventory milestone. Detailed healthcare decisions and system policies are not chosen. All37AI hypotheses remain untested; research only.

<a id="ipd-admission"></a>

## IPD admission

The [recommendation-to-ward comparison](../allotment-slip.md#recommendation-through-ward-receipt) starts with SDMH's consultant recommendation on the OPD sheet, then compares Mangalagiri's counter/allotment instructions and AIIMS Delhi's receiving procedure. Those institutions are not one linked patient journey. A [patient](../../../patient-access/registration/entities/patient.md) can have multiple OPD consultations and IPD admissions; no reviewed source establishes one shared activity number.

[Safdarjung initial-assessment fields](../ward-receipt.md#relevant-fields-in-visual-order) separately print **UHID No.**, **IP NO**, **Date & Time of admission**, ward/bed and nursing sign-offs. No equivalence to Mangalagiri **CR No.** is documented. Admission time is not explicitly ward-arrival time; assessment and signatures have their own times. Source: Safdarjung Nursing Procedure Manual, **PDF p185**, surrounding manual date **28 December 2021**; separate **AIIMS Delhi 2024 protocol**, nursing responsibilities printed p3 / PDF p5. These published artifacts do not establish current local execution or the meaning of the second nursing signature.

<a id="bed-allocation-and-occupancy"></a>

## Bed allocation and occupancy

[Allotment slip fields](../allotment-slip.md#slip-in-visual-form-order) are the detailed home for Mangalagiri's **Ward Name**, **Private Room No.**, **CR No.**, **Date**, category, department, effective-from entry and MS/representative sign-off. The source assigns a private room, not a separately identified physical bed or documented vacancy/occupancy history. Category meaning and CR expansion remain unknown.

The [original Admission Slip for Private Wards](https://www.aiimsmangalagiri.edu.in/wp-content/uploads/2025/11/ADMISSION-SLIP-FOR-PRIVATE-WARDS-FORM.pdf#page=1), **one page, no printed version/effective date**, includes a 6 p.m. validity statement and advance/counter instructions. It does not identify the controlling date/event for expiry, extension authority or current live tariff. The [five-claim check](../../../../research/history/navigation-review.md#five-claim-source-fidelity-check) reopens this page; payment and receipt are not recorded merely because the paragraph directs a deposit.

[Ward receipt](../ward-receipt.md#receiving-action-and-responsibility) is separate from allocation. Ward/bed printed on an assessment does not supply an occupancy start, location history or accepted allocation authority.

<a id="related-concepts-and-unresolved-handoffs"></a>

## Related concepts and unresolved handoffs

An [OPD consultation/note](../../../clinical-care/consultation/entities/opd-consultation-and-note.md) can contain a recommendation; [payment](../../../finance/self-pay/entities/payment.md) can concern an advance; neither proves ward receipt. [Discharge-summary evidence](../../discharge/summary-trace.md#what-policy-and-other-records-add) keeps departure, financial clearance and later bed readiness distinct. [External referral acceptance](../../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md#receiving-acceptance-and-actual-receipt) is not this hospital's admission/allocation record.

Current IPD reference/CR linkage, accepted category, bed availability/hold, physical occupancy changes, local clock definitions, admission/ward acceptance and correction authority remain in [admission questions](../../../../research/deferred-field-validation.md#same-hospital-admission-and-bed-allocation) and [ward questions](../../../../research/deferred-field-validation.md#ward-receipt-and-initial-nursing-admission). No universal key or admission rule is invented.

[Ward receipt/nursing assignment/pending-work home](../../nursing/entities/ward-receipt-assignment-and-pending-work.md) owns that paired synthesis, linking back to the exact ward-assessment table. [Discharge summary/departure/bed readiness](../../discharge/entities/summary-departure-and-bed-readiness.md) owns the later distinctions. Different institutions and missing actual taking-over/occupancy records remain explicit.

<a id="practical-review-of-continuing-responsibility-after-departure"></a>

## Practical review of continuing responsibility after departure

**23 November 2026 — C refinements, not a new discharge policy.** In the [hospital example](../../../../journeys/practical-review-one-small-clinic-and-one-hospital.md#hospital-example-savera-hospital), one pending report outlasts the physical stay. The existing pending-work and onward-care associations need to retain the exact pending item/version, last responsible function, proposed next receiver, communication attempts/results, evidence of any accepted next responsibility, remaining action and relevant dates. No claimed receipt is invented when the intended receiver has not accepted the work. This is information needed to explain a handoff; this research does not decide which clinician legally retains responsibility or impose an escalation window.

Closing a stay, generating its summary, leaving the ward, vacating a bed, cleaning it, deciding readiness, resolving financial differences and completing pending clinical review are separate purposes. A pending external result need not be reclassified as a new stay. A summary addendum has its own author/time/version and recipient context; it does not make a previously issued packet retroactively contain the new result. Use the existing20 mappings rather than proposing a universal closure status or work queue.
