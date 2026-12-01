# People support and management

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="people-support-and-management"></a>

### People support and management

Staff surface where relevant, not mandatory departments in a small clinic. HR/engagement, facilities, procurement, quality/grievance and report owners are distinct. These are navigation candidates over existing support research, not full HR/payroll or accreditation designs.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `people.staff` — Staff | `/people/staff` | S | View appropriate people/engagements and active responsibilities | Person, employment/consultant engagement and login differ |
| `people.person` — Staff detail | `/people/staff/{person}/detail` | R | Inspect appropriate engagement/assignment/credential context | Council credential not local clinical privilege |
| `people.assignments` — Assignments and cover | `/people/assignments` | S | Plan site/service responsibility and temporary cover | Work roster not attendance or actual accepted patient care |
| `people.attendance` — Staff attendance work | `/people/attendance` | S | Inspect reported/recorded attendance and corrections | Attendance not payroll approval or credited salary |
| `people.payroll` — Payroll interface work | `/people/payroll` | S | Review approved inputs/external results if in scope | Connect/reuse option; no complete payroll engine selected |
| `support.equipment` — Equipment | `/support/equipment` | S | Review physical unit, maintenance and service availability | Repaired equipment not automatically ready clinical service |
| `support.facilities` — Facilities work | `/support/facilities` | S | Track utility/space requests, work and restoration evidence | Room hierarchy separate from responsible department |
| `support.services` — Support service work | `/support/services` | S | Route diet/linen/waste/transport/CSSD work where offered | Distinct custody, units and completion; not one generic clinical event |
| `support.incidents` — Incidents | `/support/incidents` | S | Record incident and responsible follow-up | Incident record not automatic grievance or clinical diagnosis |
| `support.grievances` — Grievances | `/support/grievances` | S | Track complaint scope, response and resolution evidence | Restricted identity/details; no universal disclosure policy |
| `management.overview` — Management overview | `/reports/overview` | S | View permitted indicators and freshness | Every card links to authorised records and metric definition |
| `management.flow` — Patient-flow reports | `/reports/patient-flow` | S | Examine appointment/arrival/stay/time intervals | Different timestamps and selected date basis visible |
| `management.finance` — Financial reports | `/reports/finance` | S | Examine charges, collections, balances and exceptions | Responsible party and recognition/basis not silently mixed |
| `management.resources` — Resource reports | `/reports/resources` | S | Inspect stock, equipment and staffing exceptions | Staff report authority differs from patient chart access |
| `management.work` — Work and exception reports | `/reports/work` | S | Review backlog, handoffs, corrections and response | No QA/work-round model revived; metric denominator defined later |
| `management.saved` — Saved reports and exports | `/reports/saved` | R | Open authorised saved scope and export requests | Saved scope/export not perpetual broader access |
