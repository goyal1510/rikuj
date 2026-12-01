# Dental field purposes

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="dental-clinical-slice-field-purposes"></a>

## Dental clinical slice field purposes

**26 November 2026 — partial candidate field-purpose dictionary for the [worked case](consultation/README.md#dental-clinical-slice-worked-case).** Ten information groups/70purpose rows. This is analytical C detail, not70approved columns,10tables, a complete dental dictionary or newly inspected source fields. A purpose can later require multiple atomic values/relationships or reuse an existing record. No backend names, SQL types, keys, required flags or production validation are selected. Older90-grouped-concept inventory and source observations remain unchanged.

The [prior source evidence](consultation/README.md#selected-primary-evidence-and-limits) supports only its stated clinical-record purposes/specification distinctions. The following details are candidate interpretation, not copied requirements or source blank columns. The [shared six columns](../catalogue.md#shared-entity-table-columns) remain the agreed base for eventual entity tables; they are not repeated as clinical fields below. `id` and `public_id` do not replace anatomical/source identifiers; created/updated timestamps and actors do not replace clinical event times or clinical authorship. Exact system actor references/UUID version/public-reference format remain open.

<a id="dated-chart-and-clinical-context"></a>

### Dated chart and clinical context

Maintaining/supplying function in the example: Dr Nisha and the relevant recording/source function. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Care subject and local reference context | Whose locally attributed clinical record this chart concerns. | Anaya; clinic registration source retained, no phone-as-identity. |
| Clinical activity association | Which actual clinical contact, rather than just appointment, supports this chart. | 22Novactual examination versus its booked slot. |
| Chart scope | Which oral regions/targets were assessed or left unassessed as recorded. | C1 includes A/B; blank positions not labelled healthy. |
| Clinical as-of time | When the described examination/findings apply. | 22Nov09:30, distinct from later entry. |
| Documenting clinician | Who clinically authored/attested the chart as recorded. | Dr Nisha, not automatically the login typing text. |
| Entry or transcription time | When this account/source entry was made. | 22Nov09:50; not replacement examination time. |
| Source/chart version context | Which chart/document entry is being referred to. | C1 remains distinct from C2and its later findings. |

<a id="anatomical-target-context"></a>

### Anatomical target context

Maintaining/supplying function in the example: Documenting clinician/source reviewer. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Target granularity | Whether the record concerns whole mouth, region, tooth or a finer site. | Awhole-mouth review is not forced into one tooth. |
| Original anatomical code | The code actually recorded in its own source meaning. | A/Bare story aliases; original values would remain with source. |
| Numbering or coding system | Which system gives the original code meaning. | Clinician-declared source system; no system selected by the fixture. |
| Relevant system version | Which version/context is needed to interpret the source code when relevant. | Unknown stays unknown; no fabricated conversion. |
| Dentition context | The primary/permanent/mixed or uncertain context actually recorded. | Aposition label alone does not erase a prior tooth history. |
| Surface or detailed site | The surface/site scope for this particular record, if documented. | Target surface on actual work may be more specific than the image scope. |
| Patient/source target association | Why this target is attributed to this patient/source/time and what is uncertain. | Carried image and local chart association require their own basis. |

<a id="finding-or-measurement"></a>

### Finding or measurement

Maintaining/supplying function in the example: Actual observing/assessing clinician or service. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Finding target | Which recorded target or scope the finding concerns. | A and Bare not one last-tooth value. |
| Finding kind | What observation/assessment purpose is being documented. | Charted finding versus a distinct measurement; no clinical taxonomy selected. |
| Recorded result or narrative | What was actually observed/reported, without inferred diagnosis. | Findings left clinically unspecified in the fictional case. |
| Result unit or scale | The meaning needed for structured values where applicable. | No unit invented for a narrative finding; specialised site measures retain units. |
| Observation time | When this observation applies, not merely when a row was edited. | C1 observation versus new23Novobservation. |
| Observer or performer | Who made the observation, distinct from recorder/importer. | Dr Nisha/source clinician as actually documented. |
| Source and uncertainty | Whether this is reported, imported, directly observed or unclear. | An external image alone does not establish a new current observed state. |

<a id="treatment-plan-version"></a>

### Treatment plan version

Maintaining/supplying function in the example: Authoring clinician; relevant patient decision separately attributed. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Plan subject/context | Whose clinical context and relevant problem/work the proposal concerns. | Anaya and the recorded dental work; not a universal new case entity. |
| Plan/version reference | Which authored version is under discussion. | P1 versus P2; these are aliases, not public-ID formats. |
| Preceding or revised-source association | What proposal/version this one changes. | P2 links P1and preserves the completed-item history. |
| Revision reason/scope | Which proposed work changed and why as recorded. | Future B2replaced by B2r; A1/B1 not reperformed. |
| Plan author | Who authored the proposed clinical work/change. | Dr Nisha; financial reviewer is not made plan author. |
| Authored/issued time context | When this proposal was prepared or actually issued as recorded. | P2 issued24Novdoes not rewrite23Novwork. |
| Related decision and explanation evidence | Which source records patient discussion/acceptance/refusal/deferral for the actual scope. | P1 decision does not automatically approve B2r; P2 future work deferred. |

<a id="plan-item-or-stage"></a>

### Plan item or stage

Maintaining/supplying function in the example: Authoring clinician and clinical reviewer. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Source plan/version | Which proposal/version contains or describes the item. | A1/B1 actual work uses P1 source; future B2ris P2 proposal. |
| Intended work description | What is proposed, distinct from actual performed action. | A1, B1 and B2 descriptions are clinically unspecified. |
| Intended targets | Which source-labelled tooth/sites/region the proposed item concerns. | TargetA for A1; targetB for the staged work. |
| Stage or sequence context | Its relationship to other intended work, if recorded. | B1 and B2are two stages; not every procedure needs a course hierarchy. |
| Item scope and qualification | What is included/intended and any recorded condition/uncertainty. | Revised future scope retained without inventing clinical instructions. |
| Prior/replacement item association | How an earlier proposed item relates to a later one without duplicating actual work. | B2→B2r proposal replacement; stable clinical meaning/storage algorithm still open. |
| Recorded item disposition and remaining action | What has actually been decided/performed/deferred and what remains. | B2r not performed; wording descriptive, no production status enum selected. |

<a id="actual-performed-clinical-work"></a>

### Actual performed clinical work

Maintaining/supplying function in the example: Actual performing/attesting function; recorder separately attributed. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Patient and actual clinical activity | Which person/source and actual attendance/contact the work concerns. | 23Novactual contact, not25Novcancelled booking. |
| Relevant plan item/version | The source instruction/proposal associated with this recorded action. | W-A1→P1/A1and W-B1→P1/B1. |
| Actual targets | Where the recorded action was actually performed. | Actual source scope, not copied from a booked label by default. |
| Actual work and scope | What was performed, including partial scope if actually documented. | A1/B1 fully performed; broader Bcourse only partly completed. |
| Clinical start/end or event time | The event time/interval as recorded. | Range or event attribution without a fabricated duration. |
| Actual performer and attestation | Who performed/reviewed/signed for the stated purpose. | Not inferred from `created_by` or requested doctor. |
| Supporting evidence and later correction | The attributable note/source and any separately recorded clarification. | Aclinical source correction does not duplicate the procedure or automatically refund it. |

<a id="image-report-and-other-supporting-evidence-association"></a>

### Image report and other supporting evidence association

Maintaining/supplying function in the example: Issuing source, records function and actual reviewer for their facts. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Origin and original reference | Who issued/created the source evidence and how it is identified. | Existing external image brought to clinic; not new imaging performance. |
| Patient and work association | Why this evidence concerns this patient/request/work. | Source/local association kept separately from household contact. |
| Anatomical coverage | Which targets/regions the evidence actually covers. | One image/report covers A and B; not one record per tooth by assumption. |
| Source version and issued context | Which original/amended evidence version is concerned. | Changed report version remains separate from a repeated test. |
| Actual receipt context | When/where/by which function the evidence was received. | Upload/receipt event alone not clinical review. |
| Actual reviewer and review time | Who reviewed this particular version and when. | Dr Nisha’s attributed review of the external evidence. |
| Resulting action association | What documented clinical action/revision/follow-up resulted, if any. | Reviewed evidence can support a proposal; it does not prove the proposal performed. |

<a id="particular-decision-and-communication"></a>

### Particular decision and communication

Maintaining/supplying function in the example: Patient/helper for statements; responsible clinical/records function for action context. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Decision/action purpose | Which proposed work, communication or release is concerned. | Discussion of P1 versus revised B2r, not blanket authority. |
| Relevant subject and source scope | Whom and which version/item the decision concerns. | Adecision must not silently expand to other teeth/work/versions. |
| Stating or deciding person | Who made the recorded statement/decision in what capacity. | Anaya’s deferral versus Vivek as appointment contact. |
| Supporting authority/source | What evidence supports the particular representative/action context where relevant. | Helper relationship or phone possession alone insufficient evidence. |
| Recorded decision and uncertainty | What was agreed, refused, deferred or remains unconfirmed as recorded. | Future B2r not undertaken now; no legal rule or enum chosen. |
| Intended communication recipient/purpose | To whom which information was meant to be sent and why. | Appointment message scope differs from clinical record disclosure. |
| Actual communication result/time | What transmission/receipt/acknowledgement is actually evidenced. | Sent message is not patient acknowledgement, understanding or accepted next work. |

<a id="existing-financial-record-association"></a>

### Existing financial record association

Maintaining/supplying function in the example: Service supplies actual-work facts; finance maintains its own financial records. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Issuing financial context | Which business/care/source account owns the stated financial document. | Clinic examination/work bills, not external image provider revenue. |
| Document/movement purpose | Estimate, bill, receipt, advance, application, refund request/decision/payout as actually concerned. | E2 proposal is not another₹9,000 bill. |
| Relevant item/work/scope association | Which proposed/performed item or agreed package/session basis supports the amount. | A1/B1 work links independently supported₹4,000 bill. |
| Agreed price or responsibility basis | Which stated agreement/decision supports the amount and its scope/version. | Fictional prices do not become universal per-tooth charge rules. |
| Stated amount and currency | The amount with its particular monetary meaning. | E1₹8,000 estimate; advance₹5,000; actual work bill₹4,000. |
| Allocation or residual context | Which existing collection/credit is applied, and what remains unapplied/disputed. | ₹4,000 advance application leaves₹1,000 unapplied. |
| Correction/refund execution evidence | Original source, reviewed decision and actual separately confirmed movement. | ₹1,000 refund actually confirmed in the example; request alone not payout. |

<a id="continuing-review-and-unfinished-work"></a>

### Continuing review and unfinished work

Maintaining/supplying function in the example: Current maintaining clinical/admin function and separately accepted next receiver. This does not grant permissions.

| Field purpose | Precise meaning | Illustrative value/context or exception |
| --- | --- | --- |
| Particular pending item/version | Which exact review or proposed work remains. | B2r, not all treatment represented by one open/closed flag. |
| Reason or decision context | Why the work remains and supporting source. | Recorded deferral; no presumed clinical resolution or inferred no-show. |
| Last attributed responsible function | Who is documented as maintaining the unresolved context. | Do not infer legal ownership from a label; actual local policy remains open. |
| Proposed next recipient/function | Who is intended to receive the next work. | Follow-up proposal is not accepted assignment. |
| Acceptance/receipt evidence | What the receiving function actually accepted/received. | Absence of evidence stays unknown rather than marked transferred. |
| Intended timing and relevant advice source | The recorded timing/conditions/source, not an invented urgency rule. | Advised review differs from confirmed appointment and later attendance. |
| Actual later action or continuing exception | What has actually happened next or is still unresolved. | Refunded account can coexist with unfinished care and unconfirmed follow-up. |

<a id="reuse-source-evidence-and-unresolved-field-precision"></a>

### Reuse source evidence and unresolved field precision

| Record-purpose set | Existing detailed owner/evidence route | Remaining refinement |
| --- | --- | --- |
| Person/registration, attendance, helper and contacts | [Reception fields](../patient-access/registration/field-mappings.md#patient-registration-and-appointments-working-field-inventory) and [patient conceptual slice](../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration) | Source/local identity association and purpose-specific authority, not another dental patient master |
| Chart/findings/targets, plan and actual work | [Dental sources/candidates](consultation/README.md#dental-tooth-linked-care-and-specialty-extension-review), [ordinary clinical fields](consultation/field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory), [slice relationships](consultation/entities/opd-consultation-and-note.md#dental-slice-relationships-and-boundaries) | Tooth/surface/dentition terminology, atomic measurement fields, item/version semantics and actual-source attribution |
| Image/report/decision and continuing work | [Clinical evidence/review fields](consultation/field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory), [document/custody concepts](../../platform/records/README.md#common-support-operations-working-field-concepts) | Actual reviewed version, representative/context sufficiency, communication and accepted next responsibility |
| Estimate/bill/advance/application/refund | [Existing financial fields](../finance/self-pay/refund-form.md#charges-funding-payments-and-reconciliation-working-field-inventory) | Agreed charge/application/return basis, independently confirmed movements and respective financial actors; no duplicate dental ledger |

Source ambiguity remains attributed. Descriptive decisions/completion words are not an approved status taxonomy. No body-site coding default, fixed count of teeth, clinical inference, immutable storage/version algorithm, global identity merge, financial entitlement or role matrix is chosen. The [worked consistency checks](consultation/README.md#record-consistency-holds-and-clearing-evidence) test purpose and evidence, not imposed clinical-care access gates. Full per-specialty dictionaries and physical implementation remain later.
