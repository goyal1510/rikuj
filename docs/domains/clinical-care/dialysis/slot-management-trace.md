# Slot management trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="pmndp-machine-slot-screen-fields-links-and-unresolved-changes"></a>

# PMNDP machine-slot screen: fields, links and unresolved changes

**18 November 2026 — first administrative trace accepted with source-specific limits.** The [candidate inventory](README.md) is accepted with its source limits. This is the single owning field/relationship trace for the illustrated programme slot screen; it does not establish Saideep adoption, patient attendance, treatment delivery or an implemented scheduling system. No new entity page or AI hypothesis.

<a id="original-and-visual-verification"></a>

## Original and visual verification

**MoHFW, PMNDP Portal Facility Module User Manual, Version 8.0**, [original PDF](https://pmndp.mohfw.gov.in/sites/default/files/2024-06/usermanual-pmndp.pdf). **§4.6 begins on PDF p24; “Add/Edit Machine Slots” is on p25.** Related Machine Master §4.7 pp26–27, Hemodialysis §4.8.1 pp28–29, History §4.9 p32. PDF and printed page numbers coincide here. [Inventory source register](README.md#original-sources-and-scope) owns the wider hospital/programme identity and version comparison.

Retrieved 18 November 2026: 51 pages, 4,778,361 bytes, SHA-256 `2d3b14218097d9df5d33c3549716133656e693c8600d04d0df42261817fad789`, matching the candidate-stage copy. Cover says Version 8.0; no explicit issue/effective date established. Upload path, screenshot copyright/date examples and “edit” controls do not establish latest production behavior. Visually inspected pp24–29,32, including a higher-resolution p25 crop. No live portal, credentials, patient search, edit or submission. Only labels and document behavior are recorded; screenshot patient details were not copied.

<a id="slot-fields-in-visual-order"></a>

## Slot fields in visual order

Read top→bottom and left→right within each row. The title is **Add/Edit Machine Slots**, with an **X** at top right. “Machine Details:” precedes the first input row; “Add Slot:” precedes the time rows. Asterisks below are visibly red in the source. They are **source-required marks**, not tested client/server validation or a verified runtime requirement; no separate legend is provided on this page.

| Position /exact visible label or control | Source observation and meaning | Supplier/change actor and limit |
|---|---|---|
| First row, left: **Date*** |Calendar input for the machine-slot date. A calendar icon and an incomplete date example are visible. No second/end date field. |P25 prose says fill date; §4.6 attributes slot creation/edit/view to **Facility**, not a named job or individual. Date range, permitted past dates, locale and server validation unknown. |
| First row, right: **Machine Sr. No*** |Selector under Machine Details. Its visible placeholder says **Dialysis Support Type**, despite the serial-number label. |P25 prose says select machine sr. no. The relationship to a centre machine is intended by §4.6, but option contents, displayed value versus stored reference and whether type/serial was mislabeled are unverified. No guessed correction. |
| Next section, right: **+ More** |Button beside **Add Slot:**, above the time row. |Suggests additional entries; no documented result, row limit, recurrence, copying to other dates or batch-save/partial-failure behavior. Not a recurring-session rule. |
| Time row, first column: **Start Time :*** |Time input with clock icon and unfilled time placeholder. |P25 says start time; operator supplies proposed slot boundary. Minute granularity,12/24-hour entry, seconds, interval inclusivity and permitted start/end ordering not established. |
| Same row, second column: **End Time:*** |Separate time input with clock icon. |P25 says end time. No separate date shown; overnight handling, automatic duration calculation and cross-midnight interpretation are unknown. No treatment-duration recommendation follows. |
| Same row, third column: **Is publicly visible:** |Unstarred checkbox, empty in this illustration. |A pictured state is not a verified default. §4.6 mentions slots available for public; audience, fields exposed, caching, timing, consent and who may alter visibility are not specified. Unchecked does not prove private access or protect a record by itself. |
| Same row, far right: **trash-can icon**, no text label |Red icon control aligned with the time row. |No documented tooltip, deletion scope, confirmation, undo or retained history. Do not infer that an existing booking is cancelled or notification sent. |
| Bottom right, left button: **Save** |Page prose includes Save as the final step. |No save acknowledgement, identifier, persistence check, conflict response, partial-save result or approval/countersignature shown. Presence of Save does not prove successful acceptance. |
| Bottom right, right button: **Cancel**; title-bar **X** above |Dismissal controls are visible. |Effect on unsaved/existing rows, rollback and existing bookings is not documented. No behavior tested. |

**Formats and clock:** p24's listing filter shows the date hint **dd-mm-yyyy**; it is not proof of the editor's accepted input/storage format. The p25 editor has calendar/clock controls but no stated timezone, UTC offset, daylight-saving handling or definitive time format. All filled values in the cases below are fictional narrative values, not accepted-entry examples. The Indian programme context does not establish that the software stores or interprets every timestamp in IST.

<a id="machine-slot-booking-and-history-relationships"></a>

## Machine, slot, booking and history relationships

| Original location | Observed link /record boundary | Missing association or behavior |
|---|---|---|
| **P24, slot listing** |Filter labels **Machine Serial No : /Machine Date :**, Search/Reset. Table headings **S.No. /Machine Serial No. /Slot Date /Slots /Action**; view/edit icons and **+ Add New Slot** visible. |S.No. is a displayed row number, not a documented durable slot identifier. No explicit slot ID, revision ID, change reason, editor/timestamp or original→replacement link. An icon does not establish immutable history or edit effects on bookings. |
| **P26, Machine Master listing** |§4.7 says Facility adds centre machines and can edit/view. List includes **Machine Name /Machine Serial No. /Machine Type /Action**, with serial search and **+ Add New Machine**. |No uniqueness scope or proof that serial text is globally unique, permanent or the same value used by every list. An action icon's permission/deactivation semantics are not supplied here. Master presence is not machine availability/readiness. |
| **P27, Add Machine** |Visual order: **Machine Name*** left and **Machine Serial No*** right; **Machine Type*** below; Save/Cancel. These are machine descriptions, distinct from a dated slot row. |No station/chair/room field on these inputs. No inspected relation from chair/station to a machine or a maintenance/ready-for-use decision. Do not identify physical capacity from number of rows alone. |
| **P28, Hemodialysis module** |Prose separately names schedule/start/complete/unbook. Illustrated buttons include **Schedule Dialysis /Start Dialysis /Unbook**; statuses include Scheduled/Complete. |The p25 slot editor has **no patient/ABHA/appointment field**. The manual does not expose a booking request/acceptance blank or show the precise slot→patient/session reference handoff. A machine slot is not a patient's confirmed appointment. |
| **P28, nonattendance wording** |Manual describes same-day unbooking and, for a missed unbooking, a start/end path with **Failed** status. |Late-case wording is unclear. This records an administrative pathway in a dated manual, **not an instruction to perform it**. It prevents treating any start/end action as independent evidence of delivered care. Corrective authority, reason, audit and patient notification remain unknown. |
| **P29, Start Dialysis /Complete Session** |Separate forms; completion context includes **Started at /Status**, with patient/contact and health-record sections. |Clinical prompts are outside this administrative trace. No evidence a slot edit updates these forms, preserves provenance or demonstrates actual care. Scheduling, recorded start, status and clinical documentation remain separate. |
| **P32, Hemodialysis History** |Search by patient/ABHA/status/date/mobile in prose/UI. Listed labels include **Dialysis Held On /Status**. |This is patient-session history, not proof of slot-edit audit, machine serial linkage, immutable revisions or verified treatment. No bank credit, payer authorization or accepted clinical record linkage is established. |

The source documents **functions and illustrated states**, not a verified exhaustive state machine. “Fresh,” “Scheduled,” “Progress,” “Complete,” “Completed” and “Failed” occur in their source contexts; no universal normalized status set or complete transition/rollback rules are invented.

<a id="access-changes-and-resource-checks"></a>

## Access, changes and resource checks

The manual distinguishes National/State/Facility modules (p4) and credential/captcha login (p5). §4.6 repeatedly says **Facility**; that establishes a documented account context, not that every technician, scheduler or nurse may edit. No job-level access matrix, individual delegation, maker/checker approval, lock or audit policy is established here.

No inspected provision establishes overlap detection, duplicate prevention, one-machine concurrency limits, lead/cleanup buffers, automatic recurrence, staff coverage, equipment maintenance blocking, outage propagation, appointment protection, notification delivery or transactional conflict handling. These are questions for current local authority and documented controls, not asserted defects or missing implemented features. The **edit** and **+ More** controls alone answer none of them.

Reuse [asset/service/readiness](../../support-operations/equipment/entities/asset-service-and-readiness.md), [staff assignment/pending work](../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md) and [record authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md). Person and issuer-scoped references remain with the [patient home](../../patient-access/registration/entities/patient.md). The [inventory's record gaps](README.md#reused-definitions-and-remaining-evidence) retain the missing local attendance/arrival book, clinical record, accepted exception receiver and payer approvals. [OT slot history](../../hospital-care/surgery-and-cssd/entities/slot-set-and-return.md) supplies a related distinction, not the PMNDP layout or authority.

<a id="fictional-ordinary-slot-proposal"></a>

## Fictional ordinary slot proposal

**FIC-DIA-01 — entirely invented.** A fictional facility account considers one capacity row for fictional machine reference **F-M01**, **10 January 2027**, **10:00–11:00**, with visibility left unchecked. These are narrative wall-clock values, no prescribed dialysis duration, real machine/person, accepted serial format or actual portal entry. The case label/reference is a research label, not an observed slot ID.

- **Supported correspondence:** P24–25 allows a facility to create/edit/view date-and-machine slots, and shows start/end, visibility and Save. P26–27 separately describes the machine master. No person is assigned by this screen.
- **Information needed before any further administrative action:** current delegated facility recorder, correct centre/machine association despite the selector-label mismatch, accepted date/time interpretation/timezone, authoritative existing bookings/availability and locally required staffing/readiness checks. Ordinary review could check those supplied records; the screenshot cannot.
- **Next actor documented:** the programme's generic **Facility** user. An individual scheduler, reviewer or approver is not identified. The approved local authority and any independent check would need separate evidence.
- **Evidence outcome:** a fictional **proposed capacity row**, not proof Save succeeded, a patient accepted an appointment or any care occurred. Actual acknowledgement, persisted row/reference, authority and later booking/notification receipt are missing. Unchecked visibility supplies no tested access guarantee.

<a id="fictional-machine-unavailable-rescheduling-case"></a>

## Fictional machine-unavailable rescheduling case

**FIC-DIA-02 — entirely invented continuation.** Suppose a local record describes an appointment associated with F-M01's same fictional date/time, and a technician reports F-M01 unavailable. Someone proposes fictional F-M02 at **11:00–12:00** instead. The existence of that booking/outage is a case assumption; neither is a real source record. Both time blocks are arbitrary administrative examples.

| Evidence question | Published support /check needed | Unresolved outcome and actor |
|---|---|---|
| Is the machine unavailable, and for which period? |Existing asset/service records distinguish a reported fault from an authorized readiness decision. The inventory's H roles mention technicians/maintenance and Unit In Charge; G separately names a breakdown log. |No actual report, accepted outage window, readiness authority or master/slot update verified. Master entry and a maintenance visit do not prove F-M02 suitable/available. |
| What happens to the original slot and appointment? |P documents slot editing, not a rescheduling/change-history form or cascading booking update. Need original booking/recipient, current status, permitted correction and original/new reference association. |No original cancellation, preserved revision, accepted replacement or patient confirmation/receipt proved. The case does not overwrite its original research reference or assume a silent edit moves a person. |
| Who confirms a changed appointment? |In **H's separate Saideep instructions**, a patient requests a change through the **Chief Dialysis Therapist** and confirms date/time; arrival is reported to a coordinator. These are local-policy roles, not a PMNDP permission grant. |P names only Facility for slot changes. No mapping from that account to Chief Therapist/coordinator, accepted next owner, notification sender/recipient or delivered message. All remain pending. |
| Can the candidate replacement be accepted? |Would require verified F-M02 association, existing commitments, dates/clocks, delegated staffing/resource and any relevant clinical/payer authority. Existing paper/phone/portal records would need attributable reconciliation. |No acceptance or attendance/delivery inferred. Editing visibility, adding a row or seeing a “Complete” history value cannot close these gaps. |

**Fictional result:** machine unavailability reported by assumption; replacement proposed; original disposition, authorized change, receiving acceptance and notification **unresolved**. This is not the programme's nonattendance scenario, so its ambiguous Failed path is not used as a rescheduling procedure. No portal/clinical action follows from the example.

<a id="ordinary-controls-and-ai-assessment"></a>

## Ordinary controls and AI assessment

For these structured date/time/machine inputs, **no new credible AI task is established by the evidence**. A maintained appointment/capacity list, exact facility/machine lookup, explicit manual owner/notification log and ordinary date/time/duplicate/availability rules are the appropriate baseline to evaluate. Such checks would still require authoritative records and local semantics; this research neither implements them nor proves the portal already has or lacks them. Human authority/readiness and actual message receipt cannot be supplied by arithmetic or a model.

An AI extractor or rescheduling recommender would add unvalidated identity/resource/clock interpretation without an evidenced language-document burden or a measured advantage over those controls. Possible wrong-machine, lost original booking, double allocation, false notification or false completion consequences would fall on real patients/staff; no error rates or net reviewer benefit were measured. No new hypothesis is indexed. [Published speech/forecasting evidence](../../../research/software/measured-ai-evidence.md) is adjacent task evidence and **does not validate this slot workflow**. All 37 existing local hypotheses remain U.

<a id="review-boundary-and-verification"></a>

## Review boundary and verification

Visual order checked against original p25 at full-page and cropped resolution; four starred inputs, unstarred visibility and controls kept separate. Context/source wording and machine/status/history pages checked without normalizing their discrepancies. Candidate locator refined: §4.6 starts **p24**, with editor **p25**. Both fictional cases keep machine capacity, booking, attendance, treatment and payment separate; no assumed automatic update or successful notification closes them.

Return for review before another trace/source cycle. No local attendance/clinical-delivery/payer-approval specimen obtained; no actual record, live portal, external contact, care decision, implementation/schema, commit or push. First customer/product remains open.

Navigation validation: 152 Markdown files and 2,622 local file/anchor links checked, zero errors; 37 U assessments unchanged. Walked current review/entity index→exact slot fields→original PDF context and reused record homes→fictional unresolved cases/ordinary-control assessment.
