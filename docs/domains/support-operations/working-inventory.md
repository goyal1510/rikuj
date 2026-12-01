# Working inventory

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="support-operations-working-inventory"></a>

## Support operations working inventory

[Consolidated support and shared concepts](../concepts.md#consolidated-candidate-concept-catalogue) distinguish subjects, associations and operational records without choosing storage; original field owners remain below.

**23 November 2026 — area6, saved-evidence synthesis, research only.** This connects stock, pharmacy, equipment, utilities, workforce, support services, records and management. These are parallel operating responsibilities, not steps every patient must undergo. The source-owned candidate tables below extend the existing evidence without claiming one hospital uses every record. C means a common working candidate; source-described procedures and exact observations remain in their existing owners. No schema, mandatory fields, permission matrix, clinical protocol, procurement rule, retention period or product architecture is chosen.

<a id="common-operating-flow"></a>

### Common operating flow

| Work | Who acts and records used | Completion and common exception |
| --- | --- | --- |
| 1. Identify a need or problem | Responsible service identifies affected site, patient/stay where relevant, item/resource, work purpose and supporting evidence | A reported need is not an accepted assignment; clarify ambiguous patient, item, place or service before attributing work |
| 2. Request and route the work | Requesting function and receiving team connect instruction/request with source, period and intended recipient | A notification does not prove accepted responsibility; preserve unaccepted or redirected work |
| 3. Establish authority and resources where applicable | Appropriate local function checks instruction, scope, available resource and necessary approvals | Approval, available stock and a qualified/available service are different facts; no universal approval chain is prescribed |
| 4. Obtain or prepare the resource | Purchase, stores, supplier, pharmacy, maintenance or support team records the relevant order, preparation or proposed work | Ordered, delivered, inspected, accepted and ready for use remain distinct; record shortages and restrictions |
| 5. Perform or hand over | Responsible worker/supplier records actual work or movement, time, quantity/unit and recipient context as applicable | Software issue, transport dispatch or reported completion is not independent proof of receipt, consumption or restoration |
| 6. Check the result and receive responsibility | Receiving service/custodian checks relevant result, count, usable condition or record packet | A signature proves only its stated purpose; preserve discrepancies, partial receipt and unresolved limits |
| 7. Handle returns, changes and exceptions | Source and receiving functions connect correction, repeat work, returns or onward actions to earlier evidence | Do not overwrite the original movement/report; return to stock, financial credit, repeat work and clinical action differ |
| 8. Reconcile operational and financial evidence | Stores/personnel/finance relate quantities, custody, invoice or pay instruction to the appropriate money records | Physical balance, correct allocation and credited bank payment are different checks; use area5 for financial movements |
| 9. Maintain and share records appropriately | Author, custodian and authorised reviewing function preserve versions, purpose and applicable release/retention context | Shared login, family relationship or received copy does not establish blanket access or clinical review |
| 10. Review performance and unfinished work | Management and service leads consider defined reports, decisions, accepted actions and later results | A report is not an action, completion claim is not verified improvement, and software/AI benefit remains a hypothesis until evaluated |

A small clinic may have one administrator combining purchase, custody, payment and complaints, while outsourcing tests, waste or equipment service. A hospital may distribute these functions across stores, wards, pharmacy, engineering and management. These are variations, not staffing recommendations. Independent businesses retain their own responsibilities even when working on the same premises or using the same software.

<a id="grouped-field-concepts-and-their-owners"></a>

### Grouped field concepts and their owners

**98 grouped C concepts in14 groups.** These describe information purposes, not98 proposed columns or14 tables. Exact observed source labels remain in their historical trace sections; the candidate detail is intentionally not labelled source-observed.

| Group | Candidate concepts and existing owner |
| --- | --- |
| Stock and purchasing | [9 concepts](procurement/indent-trace.md#common-support-operations-working-field-concepts) |
| Pharmacy supply and returns | [8 concepts](../pharmacy/dispensing/patient-issue-report-trace.md#common-support-operations-working-field-concepts) |
| Equipment and readiness | [8 concepts](equipment/service-report-trace.md#common-support-operations-working-field-concepts) |
| Utilities and engineering | [6 concepts](utilities/complaint-log-trace.md#common-support-operations-working-field-concepts) |
| People, duty and administrative continuation | [8 concepts](workforce/README.md#common-support-operations-working-field-concepts) |
| Dietary requests and supply | [5 concepts](dietary/diet-list-trace.md#common-support-operations-working-field-concepts) |
| Linen and laundry custody | [6 concepts](linen/transport-record-trace.md#common-support-operations-working-field-concepts) |
| Cleaning and space readiness | [5 concepts](cleaning/annexure-5-trace.md#common-support-operations-working-field-concepts) |
| Waste and outsourced custody | [6 concepts](waste/annexure-ii-trace.md#common-support-operations-working-field-concepts) |
| Safety incidents and action review | [5 concepts](incidents/incident-report-trace.md#common-support-operations-working-field-concepts) |
| Feedback and grievances | [5 concepts](grievances/bathinda-form-trace.md#common-support-operations-working-field-concepts) |
| Records, release and retention | [9 concepts](../../platform/records/README.md#common-support-operations-working-field-concepts) |
| Management review and follow-through | [7 concepts](../organisation/facilities/management-decision-action-review-candidates.md#common-support-operations-working-field-concepts) |
| Software lifecycle and AI evaluation | [11 concepts](../../research/software/README.md#common-support-operations-working-field-concepts) |

<a id="working-support-concepts"></a>

### Working support concepts

| Concept | Purpose and boundary |
| --- | --- |
| Operational request | A stated need, problem or instruction, not proof of assignment or execution. |
| Responsibility and work context | A responsible function/person for relevant scope and period; reuse setup engagements and assignments. |
| Supplier or external service relationship | A distinct supplying party and scoped commitment; not automatically an internal department. |
| Item and stock position | Description, quantity/unit and custody context, not a universal product catalogue. |
| Purchase commitment | Proposed or agreed supply, separate from receipt and supplier payment. |
| Receipt and custody movement | What changed hands, from/to whom, where and on what evidence. |
| Supply or performed service | Actual work or handover, separate from prescription, order or consumption. |
| Equipment and operational readiness | Physical unit, limitations, checks and availability for a service. |
| Duty and administrative work record | Planned responsibility, actual attendance and pay-period inputs remain distinct. |
| Exception and corrective action | Problem, accepted action and evidence of result without prescribing a status enum. |
| Document and release context | Subject, origin, version, custody, purpose, authority and recipient evidence. |
| Incident or grievance record | Separate reporting purposes, possibly related but not interchangeable. |
| Report, decision and action review | Defined operating evidence, consideration, accepted work and subsequent outcome. |
| Software or AI evaluation | Scoped task, alternatives, costs, errors, human review and evidence limits. |

<a id="working-support-relationships"></a>

### Working support relationships

Logical associations below explain meaning, not keys, data types, database cardinalities or access grants.

| Association | What must remain distinguishable |
| --- | --- |
| Service/site → request | A request concerns a particular need and scope; not every request belongs to a patient. |
| Patient/stay → relevant support work | Diet, pharmacy or records may concern the same patient but retain distinct purpose and evidence. |
| Person → engagement → assignment | Reuse setup relationships; a shift, task or exit does not create or erase the person. |
| Assignment → accepted work | Roster/account access is not proof of actual accepted responsibility. |
| Request → proposed commitment → order | Preserve differences and later changes; no approval chain or cardinality is specified. |
| Order → delivery → accepted receipt | Partial, rejected or disputed deliveries must remain explainable. |
| Accepted receipt → stock custody → internal issue | Unit conversion and location context matter; issue is not automatically consumption. |
| Issue → recipient or return | Keep original and returned quantities and their purposes distinct. |
| Prescription → pharmacy supply → recipient | Clinical instruction, supply and receipt differ; administration belongs to clinical care. |
| Equipment → service work → verification → availability | Repair assertion alone does not restore a service or prove qualified cover. |
| Utility/space problem → work → receiving check | Completion, repeat work and limitations must remain attributable. |
| Support dispatch → receipt → discrepancy | Meal, linen and waste movements each retain their own units and custodians. |
| Operational work → invoice/pay input → finance evidence | Do not infer a bank credit from an accepted service or payment instruction; use area5. |
| Event/complaint → investigation → action → review | A related grievance and safety event can remain separate; closure does not prove satisfaction or eliminated harm. |
| Source record → amendment → distributed copies | A later source change is not automatic receipt or replacement of every copy. |
| Release request → scoped authority → selected release → recipient | Request, permission, sent material, access and actual receipt differ. |
| Record → applicable retention/hold → disposition review | No single period, universal erasure right or disposal authority is selected. |
| Operating evidence → report version → management decision | Denominator, period, freshness and uncertainty affect what can be concluded. |
| Decision → accepted action → reviewed result | Assignment, reported completion and demonstrated benefit remain different facts. |
| Software/AI task → alternative → evaluation | Installation, use, adoption, output speed and total verified-task benefit are not equivalent. |

<a id="main-exceptions-and-boundaries"></a>

### Main exceptions and boundaries

1. **Wrong subject or destination:** a shared room label, patient name, supplier or phone is insufficient to equate records. Preserve the uncertain association and the function handling clarification.
2. **Partial or disputed handover:** keep requested, dispatched, counted, accepted and returned quantities distinct; a balanced total can still hide a wrong destination.
3. **Reported completion with continuing limitation:** retain failed checks, temporary cover and the next responsibility; a repair or cleaning signature is not universal readiness.
4. **Medicine supply without evidence of use:** unfilled supply, ward custody, return and administration have different meanings. No clinical decision follows from an empty field.
5. **Roster or account mistaken for care responsibility:** distinguish planned duty, accepted assignment, actual work and ending access; preserve unfinished work on absence or exit.
6. **Money and material disagree:** connect the operational evidence to the financial review without assuming receipt, service acceptance, invoice approval and bank settlement occur together.
7. **Incident and grievance overlap:** link relevant evidence without collapsing the two purposes or deriving disclosure authority from a complaint.
8. **Changed record or downstream copy:** preserve the original context and the amendment; sending a revision does not prove every recipient saw it.
9. **Management closure without a result:** record what was decided, accepted, done and reviewed, including unresolved disagreement; do not infer causality from a changed number.
10. **Software/AI looks fast but creates more review work:** compare ordinary alternatives and total verified-task effort and important errors. All37 local AI hypotheses remain U; no app count, AI deployment or purchasing recommendation is finalised.

**Review boundary:** this inventory is sufficient when common request→responsibility→work→receipt/check→remaining action and management review can be explained across the applicable services. A clinic need not operate a ward, laundry, kitchen or every hospital department. Current contracts, actual grants, local rosters, witnessed records, legal applicability, cost and frequency may remain Open; staff feedback stays later. Source-derived clinical, labour, tax, environmental or record-retention rules require their own future applicability review and are not selected here. No new source hunt, ERD/schema or implementation follows automatically from this inventory.
