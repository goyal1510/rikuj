# Complaint log trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="barbil-engineering-complaint-log-and-continuing-problem-trace"></a>

# Barbil engineering complaint log and continuing-problem trace

**18 November 2026 - first documentary tranche accepted with source limits.** The [candidate inventory](README.md) is accepted at its stated institutional/manual/tender scope. This owns the exact Barbil complaint blank and one fictional administrative fault account. Target/customer remains open; all **37 hypotheses remain U**. Research/local documents only: no actual private record, contact, submission, technical diagnosis/repair instruction, clinical/legal decision, live system, implementation, commit or push.

<a id="original-source-and-visual-context"></a>

## Original source and visual context

**B:** CHC Barbil, Odisha, hospital administration manual, SOP **HAM.03**, [original eight-page scan, PDF p8](https://chcbarbil.in/wp-content/uploads/2021/11/Infrastructure-Equipment-Maintenance.pdf#page=8). No printed page numbers or verified issue/revision/effective date; the upload path is not an issue date. Re-retrieved 18 November 2026: 1,639,747 bytes, SHA-256 `30b5f37a3fe33aeac49f9179d06026c8264d983e88e250f9ff160f054710afc3`, matching the accepted inventory. Full p8 rendered at 2000-pixel longest side and visually checked; p6 role/completion text rechecked at 1700 pixels. Original unchanged; owned temporary source/renders removed after validation.

The selected **second appendix table** is **Engineering Complaint Log Book**. A separate equipment master is above it; a process-criteria table and reference text are below. These adjacent records do not add fields to the log. The criteria are local documentary statements, not measured uptime, actual response performance or a universal SLA; this case derives no deadline or compliance result from them. The [accepted inventory](README.md#primary-sources-and-exact-scope) owns other editions/pages and ESIC/Saideep identifiers. No additional source search.

<a id="heading-grouping-and-blank-row-structure"></a>

## Heading grouping and blank row structure

One title cell spans **eight columns**. Exact left-to-right order: **Sl. No → Equipment Name → Location → Complaint → Complaint Date & Time → Reported By → Resolved Date & Time → Resolved By**. Below it is one header row and **one empty body row**. There are no grouped child columns, row numbers already filled, checkboxes, status legend, continuation instructions, separate acceptance block or signature panel. Wrapped words remain single fields: each date-and-time heading occupies one column, rather than separate date and time cells. The sample does not establish one-form-per-complaint, how a register is paginated or how later notes are entered.

No printed requiredness symbol, format mask, permitted-value list or field-level completion rule is visible. The manual's prescribed use of a log is distinct from mandatory software validation or evidence that a particular incomplete entry was accepted.

<a id="serial-equipment-location-and-complaint-fields"></a>

## Serial equipment location and complaint fields

| Exact visual order /header | Observed meaning and limit |
|---|---|
| **1 - Sl. No** | Narrow first column. A serial prompt, not an explicitly durable complaint/call/work-order identifier. Scope, reset rule, uniqueness across books/departments and correction/reference practice are unspecified. |
| **2 - Equipment Name** | Descriptive name, not an asset-number, system-ID, serial/model or component field. Whether local practice admits a building-service description here, and how it identifies the physical subject, remain unknown. |
| **3 - Location** | A separate single cell. No structured facility/block/floor/room hierarchy or rule distinguishes equipment position, reported fault location and full affected-service area. A location description is not proof every service there was interrupted. |
| **4 - Complaint** | Narrative prompt; not a confirmed diagnosis, inspected cause, authorized work scope or repair record. No separate priority, fault category, parts, interim arrangement or impact field. |

The master above separately holds asset identity, specifications/make, installation information, location and agency/calibration context. Similar descriptions or adjacent placement do not establish a join. The log has **no asset-number column or explicit master-row reference**. A later locally supported cross-reference would need to identify the same physical subject; do not copy a master asset number into the log as though it were printed there. The building service and its affected location can differ from the device or component eventually assigned for work.

<a id="complaint-and-resolved-date-time-fields"></a>

## Complaint and resolved date time fields

| Exact visual order /header | What it establishes and leaves unknown |
|---|---|
| **5 - Complaint Date & Time** | Combined reporting-event prompt. The heading alone does not specify first observation, fault onset, writing, sending, BPM receipt or acknowledgement. No format, precision, zone, clock source or separate receiving time. |
| **7 - Resolved Date & Time** | Combined resolution-event prompt, distinct from the complaint clock. An attributable entry records a resolution assertion; it does not itself establish technician arrival, work start/end, tested restoration, user acceptance or incident closure. |

No separate restoration, acceptance, reopening, pending-transfer or closure clocks appear. A later report that the problem persists needs an independently attributable time/context; silently replacing either original timestamp would lose the asserted chronology. Two timestamps alone do not define actual outage duration, response time or service availability. No elapsed-time metric is calculated here.

<a id="reporter-and-resolver-attribution-fields"></a>

## Reporter and resolver attribution fields

| Exact visual order /header | Attribution boundary |
|---|---|
| **6 - Reported By** | Identifies the attributed reporter. No printed signature, designation, department, contact, authority or receiving-acknowledgement subfield. It does not itself prove department-head approval or BPM receipt. |
| **8 - Resolved By** | Identifies the attributed resolver, not necessarily the person who wrote the row, allocated work, inspected it or accepted the result. No signature or acceptance wording. A named resolver is not proof a technician accepted initial or continued responsibility. |

The order is complaint clock, reporter, resolution clock, resolver. Names in these cells cannot supply missing signatures, authorization or actual execution. A blank resolver cell proves no resolution; a completed cell is still subject to attribution/scope verification. The manual's roles do not mean a particular named person signed this specimen.

<a id="field-to-record-relationships-and-separate-comparator"></a>

## Field to record relationships and separate comparator

| Relationship | Source support /separate evidence needed |
|---|---|
| Report to department/BPM/MO I/C route | B p6 identifies that route; log lacks received-by/desk-acceptance fields. Local forwarding and acknowledgement need their own evidence. |
| Named subject to asset/system master | Descriptive name/location only; no supplied join rule. Reuse [premises](../../organisation/facilities/entities/premises.md) and [asset/service/readiness](../equipment/entities/asset-service-and-readiness.md), preserving uncertainty about physical identity. |
| Allocation to accepted work | No allocation, acceptance or pending-duty-transfer field. [Workforce assignment](../workforce/entities/engagement-assignment-return-and-attendance.md) distinguishes assigned, received and accepted responsibility. |
| Inspection/work order/parts/vendor | Complaint is not a work report, estimate approval, stores issue or contractor service acceptance. Link separately to [procurement/stock/supplier records](../procurement/entities/request-stock-issue-and-supplier-invoice.md) and [party roles](../../organisation/facilities/entities/establishment-parties.md). |
| Repair to affected-service acceptance | Resolver attribution is not an affected-user signature, availability notice or accepted clinical readiness. No such separate blank established in B. |
| Fault to incident or continuity plan | Neither automatic nor interchangeable. [Incident/action/verification](../incidents/entities/incident-investigation-action-and-verification.md) needs its own authority and closure evidence; emergency continuity activation/stand-down remains separate. |

**E stays a comparator:** ESIC Peenya's 2018 tender annexure IV, PDF p54/printed53, separately attributes contractor/complainant satisfactory attendance and provides attendance/date/time spaces. These differ from Barbil's reporter/resolver name prompts. E does not add contractor signatures, user sign-off or restoration clocks to B; its bill attachment is not payment. Saideep's planned utility schedules and E's utility readings remain distinct from an actual complaint, performed work or outage chronology. No fresh retrieval or expanded interpretation of those accepted companions is required here.

<a id="one-fictional-administrative-fault-with-contrary-later-evidence"></a>

## One fictional administrative fault with contrary later evidence

**All FIC names, references, dates, times and statements are invented.** This is a supporting research account, not a filled original, drawn signature, actual Barbil event or instruction to operate a utility. Nonclinical context: **FIC-ADMIN**, an administrative stationery store's utility corner, reports no water at its sink. No patient area, clinical service interruption, cause, diagnosis, repair method, contractor fault or safe-restoration decision is asserted.

The account assumes attributable fictional notes; the blank does not supply their authentication mechanism. **FIC-CASE-A / FIC-N1-N3** are supporting references, not original columns or proven durable log IDs. A suggested serial **1** applies only inside this fictional account; uniqueness elsewhere is unknown.

| Fictional evidence /known assertion | Source field or supporting note | Preserved meaning |
|---|---|---|
| **FIC-N1**, 20 November 2026, 09:10: **FIC-ADMIN-HEAD** reports no water at the stationery-store utility sink. | Serial 1; Equipment Name could carry the descriptive subject “water service at utility sink”; Location identifies the fictional administrative utility corner; Complaint holds the reported symptom; complaint clock and reporter map to columns 5/6. Whether local practice accepts a service description in the equipment field remains unknown. | 09:10 is this fiction's report time, not proven onset or BPM receipt. Department/head context, note identity and authentication remain supporting context. No identified asset/system ID, entire-building outage or inspection finding. |
| **FIC-N2**, 20 November 2026, 11:20: a resolution entry is attributed to **FIC-MAINT-A** for that complaint. | Columns 7/8 can hold the asserted resolution time and resolver. Link to N1/same reported location is supporting context. | Preserve 11:20 and FIC-MAINT-A as an assertion. No work/parts/test report, initial acceptance of assignment, signature, user sign-off or service-availability notice is supplied. |
| **FIC-N3**, 20 November 2026, 11:45: **FIC-ADMIN-HEAD** reports the same sink still has no water. | Separately attributed supporting note linked to N1/N2. The row has no contrary-evidence, later-note, reopen-status or new timestamp field. Local filing/cross-reference method is unknown. | Preserve the original complaint and resolution assertion, and retain this later contrary evidence. It does not diagnose a failed repair, distinguish continuous from recurring fault, or establish who is responsible. |

The research account ends **department problem reported continuing; completion unestablished**, a narrative assessment, not a printed status value. N2 stays a resolution assertion; N3 is not erased or folded into a rewritten original report. No fabricated reopen button, replacement timestamp or compelled extra column. A later locally authorized correction/resolution would need its own attribution and link; none is assumed.

<a id="documented-next-route-and-unresolved-acceptance"></a>

## Documented next route and unresolved acceptance

B p6 says department/ward complaints outside routine maintenance go from departmental head to **BPM**, who informs **MO I/C**; available maintenance staff are informed, otherwise an engineer is called. Its completion condition is that the complaining department's problem must be resolved. Applied within this local SOP's scope, N3 prevents treating N2 alone as demonstrated completion. It does not prove technical failure or automatically adjudicate a dispute.

For the fictional continuing problem, the **documented route remains department head → BPM → MO I/C → maintenance staff /engineer as applicable**. No sending, receipt, renewed allocation or acceptance is claimed after N3. The authorized maintenance actor responsible for continued work would need attributable acceptance before this research could say the pending task has an accepted owner. B does not provide that acceptance block, identify a particular delegate, or specify how responsibility passes between shifts. BPM/MO I/C coordination is not evidence that FIC-MAINT-A or a replacement has accepted it. Local accepted forms/delegation and acknowledgement remain needed.

The separate civil branch, B pp3-5, involves application onward to Road & Building, inspection with its Junior Engineer and AE NHM, estimate to MO I/C and RKS funding authorization. A sink complaint alone does not establish that this branch applies, an estimate was approved, work was ordered or payment occurred. No amount, contractor blame or liability inferred.

Interim water arrangements, parts, inspection/work record, communicated service availability, affected-user acceptance and any incident/continuity records remain absent. Planned-maintenance notices are not unplanned-outage communication proof. A named resolver, equipment-master agency or completed PM plan cannot fill these gaps. No actual patient/staff disruption, duration, cost or service-safety conclusion is derived.

<a id="ordinary-controls-ai-assessment-and-review-validation"></a>

## Ordinary controls AI assessment and review validation

Ordinary stable document references, attributable originals, later linked evidence and explicit acceptance checks are the baseline. They would let a reviewer see why an apparent resolution and a continuing complaint coexist without silently changing history. Current local record practice must establish identity and acceptance; this template alone cannot do so. No observed matching burden, error rate or model advantage creates a clear new AI task. All 37 U remain unchanged.

Visual checks confirmed full-page context, eight columns, wrapped headings, one blank body row and no requiredness/signature/status blocks. Example checks preserve three ordered assertions about one reported location; report and resolution times are not converted into uptime or downtime. The continuing-problem rule and unaccepted next responsibility remain explicit. [Current navigation validation](../../../research/coverage-review.md#current-documentary-validation) owns the latest link count; field/mapping detail stays here. Accepted with source limits; further generic utility research waits for a concrete local lead.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Utilities and engineering; research only.** These **6 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Affected site, space and utility | Identify where the problem is and what function it affects. | Reporting area, engineering and receiving service |
| Reported problem and reporting context | Keep report time, reporter and complaint reference separate from discovery or work time. | Reporting area, engineering and receiving service |
| Assigned function and work request | Explain accepted next responsibility without treating notification as acceptance. | Reporting area, engineering and receiving service |
| Work performed and interruption | Record performed action and relevant service limitation, not merely assignment. | Reporting area, engineering and receiving service |
| Restoration check and receiving confirmation | Separate claimed repair from verified restoration and communication. | Reporting area, engineering and receiving service |
| Open exception and temporary arrangement | Retain remaining limitation, cover and next responsible function. | Reporting area, engineering and receiving service |
