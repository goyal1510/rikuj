# Clinical care and specialist context

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="clinical-care-and-specialist-context"></a>

### Clinical care and specialist context

Staff surface for doctors and appropriately scoped clinical contributors in clinic/hospital/home service. Existing OPD/dental/clinical ERD and logical dictionary own facts. Scope of practice, documentation/decision authority and clinical sign-off require separate design.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `clinical.work` — Consultation work | `/clinical/consultations` | S | Find actual/pending consultation work and open patient context | Booked doctor may differ from actual doctor |
| `clinical.detail` — Consultation record | `/clinical/consultations/{consultation}/detail` | R | View history/findings/assessment and contributors | Reported versus observed; actual event versus entry time |
| `clinical.edit` — Clinical capture | `/clinical/consultations/{consultation}/edit` | R | Record known findings/assessment/instructions; review/sign where permitted | Author/performer/recorder distinct; no invented clinical values |
| `clinical.amend` — Correction or addendum | `/clinical/consultations/{consultation}/addendum` | R | Add attributable correction/late review | Preserve original signed source/version |
| `clinical.plan` — Plan detail | `/clinical/plans/{plan}/detail` | R | Inspect proposed items, revisions and decision scope | Unchanged item and replaced intent not duplicated actual work |
| `clinical.planedit` — Plan revision | `/clinical/plans/{plan}/edit` | R | Propose revised future work and decision context | Already performed work stays linked to original version |
| `clinical.workrecord` — Performed-work detail | `/clinical/performed-work/{work}/detail` | R | Record/inspect actual scope and contributors | Plan/order issue is not performance or charge authority |
| `clinical.prescription` — Prescription detail | `/clinical/prescriptions/{prescription}/detail` | R | Inspect issued instruction and applicable version | Not dispensing, actual use or administration |
| `clinical.investigations` — Investigation requests | `/clinical/investigations` | S | Track requests, returned sources and unresolved work | Lab/imaging owns its analysis/release; clinician owns review |
| `clinical.request` — Investigation request detail | `/clinical/investigations/{request}/detail` | R | Inspect requested items, receiver and source versions | Item cancellation need not cancel whole request |
| `clinical.results` — Results awaiting review | `/clinical/results-review` | S | Review exact report version and record next instruction | Download/receipt not clinical review; amended version may need new work |
| `clinical.review` — Result review detail | `/clinical/result-reviews/{review}/detail` | R | Record reviewer/time, interpretation context and onward work | Exact evidence version; no automatic diagnosis change |
| `clinical.followup` — Follow-up work | `/clinical/follow-up` | S | Track advice, requested arrangements and unfinished care | Advice, confirmed booking and actual return are different |
