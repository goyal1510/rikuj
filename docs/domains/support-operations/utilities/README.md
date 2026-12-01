# Utilities

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="facility-utilities-and-engineering-complaint-candidates"></a>

# Facility utilities and engineering complaint candidates

**18 November 2026 - candidate inventory accepted at its stated source scope.** This extends premises, equipment/service/readiness and incident distinctions. Target/customer remains open. No real private record, contact, live-system access, technical repair guidance, clinical/legal decision, code, schema, commit or push. The first linen/laundry documentary tranche is accepted; further linen research waits for a concrete local lead.

<a id="primary-sources-and-exact-scope"></a>

## Primary sources and exact scope

| Key / original | Edition and pages checked | Scope and limitations |
|---|---|---|
| **B - CHC Barbil, Odisha, hospital administration SOP HAM.03**, [institution-hosted scanned manual](https://chcbarbil.in/wp-content/uploads/2021/11/Infrastructure-Equipment-Maintenance.pdf) | 8 PDF pages; no printed page numbering or visible issue/revision/effective date established. All pages visually checked. PDF pp2-7 cover roles/process; p8 has two actual blanks. URL's November 2021 upload path is not a verified issue date. | Covers buildings, fixtures, utilities and medical equipment. A local prescribed route, not observed execution or national policy. No current accepted version/delegation verified. |
| **E - ESIC Hospital Peenya ARM tender**, [original institutional PDF](https://www.esic.gov.in/attachments/tenderfile/5cef84958c43b04aca0eca477904df06.pdf) | No.492/W/17/11/2017-18/ARM tender, dated 22 March 2018, PDF p2/printed1. 59 pages. Chapter2 §15, PDF pp11-12/printed10-11; Chapter3 pp14-15/13-14; annexures IV-VI pp54-56/53-55 visually checked. | Historical proposed civil/electromechanical contract, not award or current operation. Some Hindi headings refer to unrelated procurement subjects; preserve that template inconsistency. Use the English ARM scope, not an invented corrected edition. |
| **S - Saideep Hospital FMS compilation**, [hospital-hosted PDF](https://saideepnabh.in/wp-content/uploads/2024/05/FMS-CHAPTER.pdf) via [its FMS page](https://saideepnabh.in/fms-3/) | 108 pages. Utility schedules PDF pp32-41 identify 2024; electrical schedule p33 visually checked. Different policy sections have their own dates; no single complete compilation issue date established. | Separate planned-maintenance comparator, not Barbil/ESIC practice or evidence of completed work, a current outage or restoration. No national guidance needed for this bounded inventory. |

Retrieved 18 November 2026; unchanged originals inspected through owned temporary copies. Reproducibility identifiers (bytes / SHA-256):

- B: 1,639,747 / `30b5f37a3fe33aeac49f9179d06026c8264d983e88e250f9ff160f054710afc3`.
- E: 1,706,981 / `ef8360dac944b000c923b2187c23a5862715604461f8fcaa326738c603975109`.
- S: 13,544,006 / `7e27c9b8f0e8c94c0c122e42222e1bcca2903f66a5bddf236d7871dd0cfed40f`.

<a id="obtainable-records-and-documented-actors"></a>

## Obtainable records and documented actors

**B, p8, second blank: Engineering Complaint Log Book.** Exact columns in visual order: **Sl. No; Equipment Name; Location; Complaint; Complaint Date & Time; Reported By; Resolved Date & Time; Resolved By**. One empty body row; equipment master is a separate table above it. No explicit call/work-order reference, asset number, allocation/technician acceptance, inspection, parts, contractor, interim arrangement, user sign-off or closure block. The equipment master separately carries asset/location and agency information; no join rule is supplied.

B pp2-7 route departmental complaints through BPM and MO I/C; maintenance staff or an external engineer handle work. Civil work additionally goes through Road & Building inspection, estimate and RKS budget authorization. Advance planned-maintenance notice is assigned to engineering maintenance staff. Work is not considered complete while the complaining department's problem persists. This does not supply a separate signed acceptance form, pending-duty transfer or service-availability notice.

**E, annexure IV** has initial date/time and complaint narrative, contractor signature/name/address, an attendance section with date/time and **From / To**, then satisfactory-attendance certification attributed to contractor and complainant plus date. The unqualified labels do not establish fault onset, acknowledgement, arrival or restoration timestamps. No explicit location/asset/call number, technician acceptance or parts block. Annexure V separately records serial, report/attendance times, reporter, complaint, remarks and technical-head signature, with engineer and contractor/manager signatories below. Annexure VI is monthly engineer certification about attendance and pending complaints, attached to bills; it is not payment evidence. Chapter2 §15 assigns registers/forms and monthly reporting to the agency, verified by ESIC engineer/authorized person. Chapter3 describes a staffed complaint service centre and separately verified utility logs. Proposed duties are not completed signatures or a universal SLA.

**S** separates annual utility plans (medical-gas infrastructure, electrical/lift, generator, water and HVAC) from faults. The p33 grid identifies systems, planned tasks, frequency and months, with maintenance-in-charge preparation and administrator checking. These roles do not establish completion, user acceptance or authority to announce clinical service availability. Technical tasks/settings are not reproduced or recommended.

<a id="candidate-meanings-and-relationships"></a>

## Candidate meanings and relationships

These are research distinctions, not proposed software tables or procedures. Reuse existing homes below.

| Candidate | Relationship / evidence still needed |
|---|---|
| Building system versus medical equipment | A premises-level power/water/lift/plumbing/gas service may support several areas and devices. B spans both categories; a device repair is not automatically restoration of its supplying utility or every affected service. Identify the actual system/asset, site and affected locations. |
| Planned shutdown versus unplanned fault | Schedule, authorized shutdown notice, fault report and actual interruption are different records. A planned PM month does not prove a shutdown occurred; a complaint need not prove total service outage. |
| Reporter and receiving desk | Report author, affected department, receiving desk and authorized requester may differ. B identifies the route, but its blank lacks a receiving acknowledgement; E's contractor signature is not an explicit desk-acceptance timestamp. |
| Allocation versus accepted responsibility | Naming or informing an engineer/vendor is not proof that a named technician accepted the job or next shift accepted pending work. No explicit acceptance/transfer block found in these blanks. |
| Inspection, work and parts | A defect narrative is not an inspection finding, work performed, approved estimate, released work order or parts receipt/issue. Preserve links to asset history, engagement/assignment, procurement and supplier service records rather than merging them. |
| Interim service arrangement | Separate attributable record would need scope, location, period, owner and communicated availability. No such blank or general handoff protocol established here; no generator, tanker or alternate-location response is prescribed. |
| Repair versus restoration versus user acceptance | B's resolution attribution and E's attendance certification are assertions with different scopes. Neither alone proves restored clinical service, affected-user acceptance, safe reuse, or complete incident resolution. An unfilled blank proves no event. |
| Unresolved work and closure | B's departmental-problem condition and E's monthly pending-work assertion require evidence for the underlying jobs. No automatic closure from elapsed time, repair entry, monthly certificate or invoice. Missing work and later accepted resolution should remain attributable. |
| Utility readings, PM and continuity plans | Operating readings, planned tasks, performed maintenance, outage chronology and emergency/business-continuity plans are separate categories. None is silently attached to every complaint. The inspected set does not establish a complete continuity activation/stand-down record. |
| Cost and impact | Tender prices/plans are not measured outage cost, patient delay, staff effort or downtime. No primary audit/study in this set measures impact; no uptime or universal response target derived. |

<a id="existing-homes-and-new-distinctions"></a>

## Existing homes and new distinctions

Reuse [premises](../../organisation/facilities/entities/premises.md), [asset/service/readiness](../equipment/entities/asset-service-and-readiness.md), [workforce assignment](../workforce/entities/engagement-assignment-return-and-attendance.md), [stock and supplier invoice](../procurement/entities/request-stock-issue-and-supplier-invoice.md), [establishment parties](../../organisation/facilities/entities/establishment-parties.md) and [incident/action/verification](../incidents/entities/incident-investigation-action-and-verification.md). A complaint may link to an incident, but is not automatically one; engineering closeout does not demonstrate action effectiveness or incident closure.

New distinctions are the affected service/location versus repair asset, fault/outage versus planned shutdown, repair assertion versus restoration scope, and accepted pending responsibility versus allocation. No new entity page needed yet. Ordinary references, attribution, status history and explicit acceptance are the baseline. No measured AI advantage; all **37 hypotheses remain U**.

<a id="recommended-next-artifact-and-review-stop"></a>

## Recommended next artifact and review stop

The approved artifact is **B, PDF p8, second table**. The [owning complaint-log trace](complaint-log-trace.md) is accepted with source limits: exact eight fields, missing identity/acceptance context and fictional resolution followed by contrary departmental evidence. Master/log, ordinary versus civil authorization route and ESIC tender certification remain distinct. No later artifact started.

Later local questions: current accepted form and system/location/asset dictionary; report versus receipt/attendance/repair/restoration/acceptance clocks; who accepts allocation and pending shift responsibility; what inspection/work-order/parts evidence joins a complaint; who records interim service scope and communicates availability; who can certify restoration, accept unresolved work or reopen/close it; how incident and continuity-plan activation/stand-down link; and which audit measures affected departments, staff effort, patient disruption and actual cost? No contact initiated. No further generic source search before review.
