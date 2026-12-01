# Patients and contextual patient pages

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patients-and-contextual-patient-pages"></a>

### Patients and contextual patient pages

Staff surface; clinics/hospitals/home care/labs as applicable; pharmacy patient-customer links only where justified. Registration maintains local particulars; clinicians, financial and records functions own their separate facts. Patient tabs never imply access to all tab contents.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `patient.list` — Patients | `/patients` | S | Find local patient; inspect uncertain matches | Local registration and source identifiers; shared phone is not a match decision |
| `patient.new` — Register patient | `/patients/new` | R | Capture known particulars and related-person purposes | Do not invent DOB/identifier; search before create without blocking necessary care |
| `patient.detail` — Patient summary | `/patients/{patient}/detail` | R | Open identity context and authorised summaries | Linked records remain owned by their domains |
| `patient.edit` — Edit particulars | `/patients/{patient}/edit` | R | Propose/capture permitted administrative correction | Original/corrected context; not a clinical-note rewrite or automatic merge |
| `patient.people` — Related people and contacts | `/patients/{patient}/people` | R | Maintain purpose-specific contacts/helper associations | Booker, guardian claim, emergency contact and payer remain distinct |
| `patient.references` — Identifiers and source references | `/patients/{patient}/identifiers` | R | Inspect issuer-scoped numbers; flag uncertainty | National/local/source reference not interchangeable |
| `patient.appointments` — Patient appointments | `/patients/{patient}/appointments` | R | View/request arrangements and change links | Open canonical appointment record rather than another booking copy |
| `patient.care` — Clinical history | `/patients/{patient}/clinical-records` | R | Browse authorised dated clinical records | Actual consultation/assessment/evidence owner |
| `patient.plans` — Treatment plans | `/patients/{patient}/plans` | R | Open plan/item versions and remaining proposed work | Not an automatic bill or completed procedure |
| `patient.documents` — Patient documents | `/patients/{patient}/documents` | R | Add/inspect sourced documents and release context | Receipt, review, sharing and version remain separate |
| `patient.funding` — Funding arrangements | `/patients/{patient}/funding` | R | Inspect supplied policy/scheme/employer/self-pay context | Evidence is not eligibility or authorisation decision |
| `patient.account` — Patient financial view | `/patients/{patient}/account` | R | See authorised bills, collections and outstanding responsibility | Customer/guarantor/payer and allocation purpose explicit |
| `patient.requests` — Patient requests and coordination | `/patients/{patient}/requests` | R | Open record/document/information requests in context | Request scope can narrow to a stay/order/financial record |
| `patient.uncertainty` — Registration review | `/patients/registration-review` | S | Review suspected duplicate/conflicting particulars | Document decision/escalation; no automatic merge implementation |
