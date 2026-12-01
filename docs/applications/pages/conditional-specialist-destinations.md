# Conditional specialist destinations

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="conditional-specialist-destinations"></a>

### Conditional specialist destinations

Staff surface, hospital/clinic service-dependent. Each is an explicit candidate entry into its own scoped workflow. Do not infer a finished specialty subsystem from the presence of these pages. Detailed form/action decomposition is deferred until that service is selected for design.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `specialty.emergency` — Emergency/casualty work | `/care/emergency` | S | Open emergency arrival, handoff and clinical records | No clinical triage thresholds or treatment algorithm selected |
| `specialty.ot` — Operation theatre work | `/care/operation-theatre` | S | Open planned procedures, actual work and recovery handoff | Booking not performed procedure or sterilised-set readiness |
| `specialty.critical` — Critical-care work | `/care/critical-care` | S | Open current relevant care and transfer responsibility | No autonomous escalation, monitoring or clinical criteria |
| `specialty.maternity` — Maternity and newborn work | `/care/maternity-newborn` | S | Open separately attributed maternal/child care context | Mother/newborn and pregnancy associations are not one patient |
| `specialty.blood` — Blood-centre work | `/care/blood-centre` | S | Open scoped requests, component/custody work | No selected compatibility/release or clinical-use rules |
| `specialty.dialysis` — Dialysis service work | `/care/dialysis` | S | Open planned sessions, actual work and interruptions | Slot, session and package charge units distinct |
| `specialty.death` — Death and mortuary records | `/care/death-mortuary` | S | Open properly restricted death/custody/civil-document work | Not a generic discharge status or invented legal process |
