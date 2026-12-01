# Hospital care

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="hospital-care"></a>

### Hospital care

Staff surface, enabled hospital/stay services only. Admission administration owns administrative stay/allocation; clinical/nursing teams own accepted responsibility and care; support owns cleaning/readiness. Funding does not automatically gate care or departure.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `hospital.admissions` — Admission work | `/hospital/admissions` | S | Review recommendations/plans and actual admission context | Recommendation/allotment not occupancy |
| `hospital.new` — Record admission | `/hospital/admissions/new` | R | Capture known stay context and responsible destination | Link existing patient; no invented arrival/acceptance |
| `hospital.stay` — Stay detail | `/hospital/stays/{stay}/detail` | R | Inspect timeline, location and responsibility | One ward move need not create a new stay |
| `hospital.wards` — Wards and beds | `/hospital/wards` | S | View allocated/occupied/vacant/readiness context | Bed counts not actual occupancy; no clinical admission from ready marker |
| `hospital.ward` — Ward work | `/hospital/wards/{ward}/detail` | R | Open scoped patients, assignments and pending care | Roster is not accepted patient responsibility |
| `hospital.nursing` — Nursing work | `/hospital/nursing` | S | Find assigned care/assessments and unfinished handoff | Exact assignment/acknowledgement design remains open |
| `hospital.care` — Stay care record | `/hospital/stays/{stay}/care` | R | Record attributable assessments, observations and care | Reuse clinical source/time/unit principles; no mandatory full template |
| `hospital.medicines` — Stay medicine record | `/hospital/stays/{stay}/medicines` | R | Inspect orders and actual administration/clarifications | Prescription, supply, scheduled and actual administration distinct |
| `hospital.movement` — Stay movement | `/hospital/stays/{stay}/movements` | R | Request/record source and destination handoff | Departure, receipt and clinical responsibility not inferred from allocation |
| `hospital.dischargework` — Discharge work | `/hospital/discharges` | S | Find pending decision, papers and onward work | Separate financial unresolved items without automatic exit gate |
| `hospital.discharge` — Discharge record | `/hospital/stays/{stay}/discharge` | R | Prepare/sign/version summary and record recipient/departure | Decision, summary issue and physical departure separate |
| `hospital.readiness` — Bed turnover and readiness | `/hospital/bed-readiness` | S | Record vacancy, cleaning, checks and unresolved resource work | Cleaning completion alone may not mean available clinical service |
