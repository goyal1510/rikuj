# Appointments and arrival

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="appointments-and-arrival"></a>

### Appointments and arrival

Staff surface for clinic/hospital; specialist collection and home-service scheduling reuse concepts with explicit service context. Reception coordinates booking/arrival; doctors or departments govern offered clinical service. Appointment record is not actual consultation.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `schedule.calendar` — Appointments | `/appointments` | S | View confirmed arrangements and requests by scope | Calendar/list same source; permitted service/site/date filters |
| `schedule.requests` — Appointment requests | `/appointments/requests` | S | Examine preferences; arrange, decline or seek clarification | Request is not confirmed slot; preserve original preference |
| `schedule.new` — Request or arrange appointment | `/appointments/new` | R | Capture patient/booker, service and requested/arranged time | Distinguish unknown/partial external timing and actual confirmation |
| `schedule.detail` — Appointment detail | `/appointments/{appointment}/detail` | R | Inspect arrangement and communication history | Open patient and service context |
| `schedule.change` — Change appointment | `/appointments/{appointment}/edit` | R | Reschedule/cancel with linked original context | Do not infer no-show solely from no registration |
| `schedule.arrivals` — Arrivals and waiting work | `/arrivals` | S | Record walk-in/booked arrival and destination | Arrival, counter token and service queue separate |
| `schedule.attendance` — Attendance detail | `/attendances/{attendance}/detail` | R | Resolve routing/arrival/departure uncertainty | Today's attendance differs from old-slip reprint |
