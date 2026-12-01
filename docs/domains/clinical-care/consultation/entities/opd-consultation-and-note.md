# Opd consultation and note

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-consultation-and-clinical-note"></a>

# OPD consultation and clinical note

The **patient is a person**; an **OPD consultation is an outpatient clinical activity** involving that person; the **clinical note is its documentation**. Appointment preference, registration, arrival and consultation are different evidence. This home synthesizes the reviewed forms/procedure without asserting a universal consultation identifier or that one page equals one consultation. [Entity index](../../../catalogue.md#second-entity-group) · [Refreshed OPD learning inventory](../README.md#candidate-inventory) · [Two saved instruction/result routes](../field-trace.md#saved-opd-instruction-and-result-navigation-check-18-november-2026).

<a id="clinical-conceptual-erd-three-connected-views"></a>

## Clinical conceptual ERD three connected views

[Subsequent proposed data dictionary](../../dictionary/README.md#clinical-erd-data-dictionary) now supplies field names/types/requiredness and explicit relationship mappings. The diagrams below retain the conceptual view; their earlier pre-dictionary statements do not supersede the later authorised dictionary.

**30 November 2026 — expressly authorised conceptual design extension.** This extends the [organisation/people](../../../organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people) and [local patient-registration slice](../../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration), using the [dental worked case](../README.md#dental-clinical-slice-worked-case), its [candidate field purposes](../../dental-field-purposes.md#dental-clinical-slice-field-purposes) and [specialty coverage review](../../../specialty-coverage.md#detailed-specialty-coverage-map). Three connected views are drawn in four panels: access, clinical work, and supporting material/device and money links. These are C design recommendations, not newly observed source forms or adopted clinical/legal policies.

**Notation and scope.** Mermaid ER notation describes meaningful record associations. `||` means one at that endpoint, `o|` zero or one, and `o{` zero or more; reverse symbols have the corresponding meaning. Optionality means an association can be absent/not established in the recorded context; it does not mean a clinical subject or source fact may be invented. Diagram names are conceptual labels, not selected table/backend names. Repeated labels in different panels denote the same meaning. The endpoints of a purpose-specific link record identify the records it links, not how many tables/FKs we will implement. Contextual zero-or-one links describe a primary recorded association; additional historic/uncertain source references remain separate evidence rather than being overwritten.

The multiplicities are **proposed for this design slice**, not final physical constraints or universal mandatory-entry rules. No SQL attributes, keys, data types, mandatory columns beyond the six agreed base columns, exact status enums, access implementation or migrations are created. Cross-subject consistency, association provenance, actual work and source certainty must be checked separately; drawing a line neither verifies identity nor grants access. None of the panels introduces a compulsory Junction, global case/episode or cross-business patient master.

<a id="view-one-access-and-actual-care"></a>

### View one access and actual care

```mermaid
erDiagram
    PATIENT_RECORD o|--o{ APPOINTMENT_REQUEST : may_identify
    APPOINTMENT_REQUEST o|--o{ APPOINTMENT : may_result_in
    PATIENT_RECORD o|--o{ APPOINTMENT : may_identify
    APPOINTMENT o{--o{ SERVICE_SESSION : arranges_time_in
    PATIENT_RECORD o|--o{ ATTENDANCE : may_identify
    APPOINTMENT o{--o{ ATTENDANCE : may_explain
    PATIENT_RECORD o|--o{ CLINICAL_CONTACT : may_identify
    ATTENDANCE o|--o{ CLINICAL_CONTACT : may_contextualise
    INPATIENT_STAY o|--o{ CLINICAL_CONTACT : may_contextualise
    CLINICAL_CONTACT ||--o{ CLINICAL_PARTICIPATION : has_attribution
    PERSON o|--o{ CLINICAL_PARTICIPATION : may_identify_actor
    PATIENT_RECORD ||--o{ SOURCE_ASSOCIATION : is_candidate_or_checked_subject
```

**Plain meaning:** a request, an arranged appointment, actual arrival/processing and an actual consultation/care contact remain distinct. A contact is patient-specific clinical work in a stated source/setting/time context, not the person's identity, a bill or a whole treatment course. A ward review, remote interaction, unplanned treatment or imported source does not need a fabricated OPD appointment/arrival. Actual care subject and contributor/source context must be retained even when a local registration or known staff account is not yet associated. Provisional/unidentified particulars remain possible under the earlier patient design; no national identity prerequisite is introduced.

| Relationship or boundary | Proposed meaning and repeatability | Evidence/information owner and open refinement |
| --- | --- | --- |
| Patient record ↔ request/appointment/attendance/contact | Repeated local activities can concern the same continuing person/source context; the optional local association permits pre-registration or externally attributed records | [Reception owner](../../../patient-access/registration/entities/request-arrival-and-handoff.md); care subject/source cannot simply be omitted, but local identity matching/uniqueness is not decided |
| Request ↔ arranged appointment | A source request can produce no arranged slot or several arrangements/changed bookings; an appointment can be recorded without a separate prior request | Requested and confirmed time/service/clinician retain distinct meaning; do not impose a mandatory request before a walk-in or direct arrangement |
| Appointment ↔ service-session context | Preserve each intended service/site/team/time association rather than one universal session identifier | Group/linked sessions may be relevant; actual capacity, prioritisation and booking constraints remain later decisions |
| Appointment ↔ attendance | Neither is required to imply the other; association can cover separately recorded administrative occasions | More than one supported association can exist, but linking unrelated patients/services is not permitted by a many-to-many symbol. Duplicate processing/reprints are not extra care |
| Attendance ↔ clinical contact | A recorded attendance can support several separately attributed clinical contacts; a contact can lack an administrative attendance | At most one primary attendance is shown per contact in this proposal. Broader occasion/grouping policy remains open; source references and actual event granularity must be explicit |
| Stay ↔ clinical contact | A stay can include repeated ward assessments/clinical contacts without each being a new stay | No contact automatically creates an admission or closes a stay; primary stay context and historical onward links differ |
| Contact ↔ actual participation/person | Several contributors can have distinct roles and periods: actual clinician, observer, recorder, reviewer or attesting person | Known person association is not required to fabricate an account for an outside author. [Engagement/authority](../../../organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people), source contributor and audit writer remain different |
| Local record ↔ source association | A source association proposes/checks a particular local subject against an outside reference/record, retaining basis and uncertainty | The link has one candidate local record, but several candidates/checks may exist until resolved; this is not an automatic merge or sharing permission |

<a id="view-two-findings-plans-performed-work-and-review"></a>

### View two findings plans performed work and review

```mermaid
erDiagram
    PATIENT_RECORD o|--o{ CLINICAL_ASSESSMENT : may_identify_subject
    CLINICAL_CONTACT o|--o{ CLINICAL_ASSESSMENT : may_contextualise
    PATIENT_RECORD o|--o{ FINDING : may_identify_subject
    PATIENT_RECORD o|--o{ PLAN_VERSION : may_identify_subject
    PATIENT_RECORD o|--o{ PERFORMED_WORK : may_identify_subject
    PATIENT_RECORD o|--o{ EVIDENCE_VERSION : may_identify_subject
    PATIENT_RECORD o|--o{ CLINICAL_REVIEW : may_identify_subject
    CLINICAL_CONTACT o|--o{ FINDING : may_contextualise
    PATIENT_RECORD o|--o{ ANATOMICAL_TARGET : may_identify_subject
    FINDING o{--o{ ANATOMICAL_TARGET : concerns
    FINDING o{--o{ CLINICAL_ASSESSMENT : informs
    CLINICAL_ASSESSMENT o{--o{ PLAN_VERSION : may_support
    CLINICAL_CONTACT o{--o{ EVIDENCE_VERSION : may_be_documented_in
    CLINICAL_ASSESSMENT o{--o{ EVIDENCE_VERSION : may_be_documented_in
    EVIDENCE_VERSION ||--o{ REVIEW_EVIDENCE_LINK : identifies_source
    CLINICAL_REVIEW ||--o{ REVIEW_EVIDENCE_LINK : considers
    CLINICAL_REVIEW o{--o{ CLINICAL_ASSESSMENT : may_support
    CLINICAL_REVIEW o{--o{ PLAN_VERSION : may_support
    PLAN_VERSION o{--o{ PLAN_VERSION : revises
    PLAN_VERSION ||--o{ PLAN_ITEM_VERSION : describes
    PLAN_ITEM_INTENT ||--o{ PLAN_ITEM_VERSION : has_description
    PLAN_ITEM_INTENT o{--o{ PLAN_ITEM_INTENT : replaces_prior_proposal
    PLAN_ITEM_VERSION o{--o{ ANATOMICAL_TARGET : intends
    PERFORMED_WORK ||--o{ WORK_PLAN_LINK : is_recorded_in
    PLAN_ITEM_VERSION ||--o{ WORK_PLAN_LINK : is_source_for
    CLINICAL_CONTACT o|--o{ PERFORMED_WORK : may_contextualise
    PERFORMED_WORK o{--o{ ANATOMICAL_TARGET : actually_targets
    PERFORMED_WORK o{--o{ EVIDENCE_VERSION : has_support
    EVIDENCE_VERSION o{--o{ EVIDENCE_VERSION : revises
    CLINICAL_REVIEW o|--o{ FOLLOW_UP_ITEM : may_propose
    PLAN_ITEM_VERSION o{--o{ FOLLOW_UP_ITEM : may_leave
    FOLLOW_UP_ITEM ||--o{ HANDOFF_RECORD : has_attempt_or_acceptance
```

**Plain meaning:** record what was actually found, what was assessed, what was proposed and what was actually performed. Preserve the exact instruction and evidence versions used at the time. A repeated measurement, eye-specific observation, whole-mouth assessment or tooth-surface finding need their own relevant detail; they are not merely values of a single last-body-part field. An activity can lack an anatomical target (for example a conversation); lack of that association does not imply a missing body part.

| Concept/association | Proposed design meaning | Boundary, source and remaining decision |
| --- | --- | --- |
| Finding and target | A finding is dated reported/observed/measured information; a target is its patient-specific anatomical scope with the original coding/laterality/dentition/site context where relevant | Reference anatomical definition, patient-specific state and hospital location differ. Preserve value/unit/method/source/uncertainty using [existing clinical fields](../field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory) |
| Findings ↔ assessment | Several findings/source facts may support several attributed assessments over time. Assessments also retain their own direct source/patient context and optional actual contact association | An imported/provisional assessment must not require a fabricated finding/review/plan to exist. Diagnosis/interpretation is clinician-recorded; no result automatically generates a final diagnosis or clinical rule |
| Evidence version | A particular source note, image, study/report or other supporting document version, with its original issuer/reference/time/subject | This is shared provenance meaning, not one untyped file/JSON record replacing specialised clinical content. Imported evidence can exist without a local performed-work record. Direct contact/assessment documentation links allow a consultation note without inventing a procedure; one source document can describe several contacts/entries and a contact can have several sources |
| Review ↔ evidence links | One review can consider several evidence versions; a version can be reviewed repeatedly. Each review-evidence link concerns one review/version pair | A single note can document multiple source reviews; received/uploaded/signed is not actual clinical interpretation or accepted next work |
| Plan version | An attributable proposal with author/time/scope and explicit links to what it revises | A revision association is directional and source-supported, not permission for circular/retroactive history. Branch/merge, effective period and storage constraints remain later refinements |
| Item intent ↔ item version | Intent identifies the particular intended work; its versioned description states targets/scope/stage in a specific plan version | Recommend reusing an unchanged intent across plan revisions. Same tooth/label does not prove same intent; new or materially changed intent needs an explicit source relationship/decision, not automatic matching |
| New intent ↔ prior replaced proposal | A directed proposal-replacement association identifies the **new intent** and the **prior intent being replaced**, plus the source decision/version/time/scope supporting that meaning. Several explicit links can explain a split/combination if documented | In the dental fixture, the B2r intent explicitly replaces the future B2 intent; unchanged A1/B1 reuse their existing intent. Replacement of a proposal does not create work, reassign W-A1/W-B1 to P2 or reverse historic charges. Do not infer replacement from equal tooth/code/name. Self/circular replacement is not a meaningful history; exact enforcement remains later design |
| Plan item version ↔ actual work links | Work-plan links identify the actual source instruction/item-version associated with performed scope. One work event can address several items and staged work can address an item repeatedly | Unplanned/imported work may lack a known plan association. A retrospective review/reference must not be relabelled as the instruction used at the time; preserve the link purpose and uncertainty |
| Actual work and target | Record actual scope/targets, performer and event time/interval separately from the planned values | A booked slot/paid amount does not prove performance; partial/not-performed work is not collapsed into overall contact completion |
| Actual work ↔ evidence | Several sources may support an actual action, and a source may describe several actions/targets | A report amendment is a new source version, not automatically another test, collection, procedure or charge |
| Follow-up item | Particular clinical review/proposed work remaining, with original source/item/version and last attributed maintaining context | Not a mandatory generic task/queue/status model. A plan can leave pending work without a prior review record; handoff/contact attempts and actual acceptance remain separately attributable |
| Review/follow-up/handoff | Record proposed receiver, actual receipt/acceptance, relevant dates and what remains unresolved | Financial closure, departure, referral issue or message-sent does not establish accepted responsibility; clinical ownership/urgency/escalation policy is not decided here |

**Critical revision recommendation:** preserve performed-work identity/history. In the dental fixture, W-A1 and W-B1 remain associated with the source P1 item descriptions actually used. P2 can display/reference completed history while proposing B2r; that does not create new performed work or another fulfilment of the same action. If clinical intent genuinely changes, use the explicit new-intent → prior-replaced-intent association and actual source decision; the P2 → P1 version relationship alone is not enough to identify which item changed. The exact item-ID/version storage mechanism and final status taxonomy remain open.

<a id="view-three-supporting-links"></a>

### View three supporting links

This view has two panels because material/device traceability and money have different facts/owners. They connect through actual work and the same scoped source/patient/issuer meanings; neither requires every patient to have all supporting records.

<a id="material-lineage-devices-and-particular-care-decisions"></a>

#### Material lineage devices and particular care decisions

```mermaid
erDiagram
    PATIENT_RECORD o|--o{ SPECIMEN : may_identify_subject
    PATIENT_RECORD o|--o{ DEVICE_USE : may_identify_subject
    PERFORMED_WORK o{--o{ SPECIMEN : may_use_or_produce
    SPECIMEN o{--o{ SPECIMEN : is_derived_from
    SPECIMEN ||--o{ SPECIMEN_CUSTODY : may_have
    PRODUCT_DEFINITION o|--o{ DEVICE_UNIT : may_describe
    DEVICE_UNIT o|--o{ DEVICE_USE : may_identify_unit
    PRODUCT_DEFINITION o|--o{ DEVICE_USE : may_describe_product
    PERFORMED_WORK o|--o{ DEVICE_USE : may_record
    DEVICE_UNIT ||--o{ DEVICE_CUSTODY : may_have
    PLAN_ITEM_VERSION o{--o{ SCOPED_CARE_DECISION : may_concern
    PERFORMED_WORK o{--o{ SCOPED_CARE_DECISION : may_relate
    EVIDENCE_VERSION o{--o{ SCOPED_CARE_DECISION : may_support
    SCOPED_CARE_DECISION o{--o{ COMMUNICATION : may_explain
```

| Association | Proposed meaning | What must remain separate |
| --- | --- | --- |
| Work ↔ specimen | A performed collection/processing/test can concern several materials and a material can support several actual actions | Request, collection, specimen/container, test, report and clinical review have different source identifiers/times. Role of material use/production must be stated; no new collection is inferred from a new specimen label |
| Specimen ↔ source specimen | Preserve directional source-to-derived relationships, including several derivatives or several explicitly recorded sources where applicable | A material may be received with no known parent; do not invent lineage. Derivation needs source/role/event attribution and no self/circular derivation; exact physical enforcement remains later design |
| Material custody | Preserve sending/receiving custodians, actual movement/acceptance, item/quantity/unit/context and discrepancy | Dispatch is not receipt, and custody is not clinical administration or a current retention/disposal rule. Use [specimen owner](../../../diagnostics/laboratory/entities/specimen-and-rejection.md) |
| Product definition ↔ physical device ↔ use | Model/reference definition, particular physical unit and a documented fitting/use/change or reported-history account have different meanings | The unit association is optional: a patient-reported prior device use can retain source-described product/type, subject, reported/observed distinction and event/recording uncertainty with no known unit. Product-definition association is also optional; do not fabricate a catalogue entry, serial or physical unit. Conversely an observed physical unit can be recorded without a known manufacturer serial, using actual description/source evidence. A prescription or stock issue is not actual use. Device-use subject/source/time remains explicit even without a local procedure link; use [equipment owner](../../../support-operations/equipment/entities/asset-service-and-readiness.md) |
| Device custody | Device movement/custodian/loan/return is distinct from implanted/used patient state and actual care | A device can move without patient use. Patient association, unit identity, ownership and relevant action purpose cannot be inferred from location alone |
| Particular care decision | Record the actual work/plan version, subject, stated scope, participants/authority evidence and explanation/acceptance/refusal/uncertainty | Care consent, financial approval, employment scope and record-sharing authority are different decisions. This panel is only care-purpose context, not blanket consent or an imposed legal rule |
| Decision ↔ communication | Preserve what was intended/sent/received, by whom/when and for which purpose/version | Transmission does not prove comprehension, valid representation, clinical review or accepted onward work. Broader notices keep their own purpose rather than requiring a care-consent record |

<a id="financial-evidence-and-application"></a>

#### Financial evidence and application

```mermaid
erDiagram
    ESTIMATE_VERSION o{--o{ PLAN_ITEM_VERSION : prices_proposal
    ESTIMATE_VERSION o{--o{ CHARGE_ITEM : may_relate
    PERFORMED_WORK o{--o{ CHARGE_ITEM : may_support
    CHARGE_ITEM o{--o{ BILL_ITEM : supports_stated_amount
    BILL ||--o{ BILL_ITEM : contains
    COLLECTION ||--o{ PAYMENT_ALLOCATION : is_source
    BILL ||--o{ PAYMENT_ALLOCATION : receives_application
    BILL_ITEM o|--o{ PAYMENT_ALLOCATION : may_detail_application
    COLLECTION o{--o{ REFUND_REQUEST : may_be_referenced
    REFUND_REQUEST o|--o{ REFUND_DECISION : may_precede
    REFUND_DECISION o|--o{ REFUND_PAYOUT : may_authorise
    REFUND_PAYOUT o{--o{ COLLECTION : returns_from
```

| Association | Proposed meaning | What cannot be inferred |
| --- | --- | --- |
| Estimate ↔ planned item/version | State the proposed price/scope and separate remaining versus cumulative estimate meanings | Estimate/plan acceptance is not a bill, payment or performed work; estimate version is not forced to follow every clinical change |
| Actual work ↔ charge | A charge may be supported by several actions or an agreed session/package basis; actual work may support several financial purposes | Not every charge requires a local performed-work record (for example an independently agreed nonclinical/future scope), and no action automatically creates a bill. Preserve issuer/agreement/service evidence |
| Charge ↔ bill item | Record the particular stated amount, scope, responsibility and original/corrected context | A clinical revision does not reprice historical bills automatically. The diagram allows source-supported grouping/splitting; it is not a financial-authority or ledger design |
| Collection ↔ allocation ↔ bill/item | Each application in this panel concerns one original collection and one bill; item detail is optional where supported | A receipt can remain unapplied or be split across applications; several collections can support one bill. Item detail must belong to that bill. Never invent item amounts from a bill-level-only source |
| Refund request/decision/payout | Preserve request, checked decision and actually realised payout separately, including incomplete external source history | Optional associations preserve unknown source linkage; they do not permit bypassing actual local authority. A request/approval/instruction is not received repayment |
| Payout ↔ original collections | Preserve how much of which original movement is returned, even where a payout groups supported parts | The relationship needs attributed amounts/basis, not amount matching alone; allocation reversal/refund/credit differ. Refund does not delete original collection or close clinical work |

Full private-insurance/scheme/employer claims, remittance/deposit/bank matching, reversals and period-close detail remain in the [financial source owner](../../../finance/self-pay/entities/receipt-allocation-and-refund.md). They are not erased by this limited supporting panel. `COLLECTION` means a separately evidenced collection/advance source in this panel. Internal credits, adjustments and their application sources remain distinct financial-owner concepts rather than being relabelled as cash collections. There is no assumption that all money belongs to one hospital ledger; payer/claimant reimbursement, independent businesses and agreed financial authority remain distinct. No debit/credit or posting implementation is created.

<a id="cross-view-meaning-and-field-owner-map"></a>

### Cross-view meaning and field-owner map

| Shared meaning | Primary field/research owner | Design treatment |
| --- | --- | --- |
| Local patient, source scope, helper and contacts | [Patient conceptual design](../../../patient-access/registration/entities/patient.md#first-conceptual-erd-patient-registration), [reception fields](../../../patient-access/registration/field-mappings.md#patient-registration-and-appointments-working-field-inventory) | Preserve locally attributed subject/reference and uncertainty; no global identity merge or shared access |
| Booking/arrival/contact/contributors | [Access relationships](../../../patient-access/registration/entities/request-arrival-and-handoff.md), [clinical fields](../field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory) | Different events/roles/times, optional primary context and no auto-completion |
| Finding/target/assessment and structured specialty detail | [70 dental field purposes](../../dental-field-purposes.md#dental-clinical-slice-field-purposes), [42 specialty candidate groups](../README.md#detailed-specialty-structural-review) | Keep type/value/unit/method/time, source and anatomy/scale context; not one generic last value or universal blob |
| Plan intent/item version/actual work | [Dental purposes and item history](../README.md#plan-versions-targets-and-partial-completion), [prior candidate associations](#dental-slice-relationships-and-boundaries) | Proposed stable intent plus explicit scoped revisions/fulfilment; no history rewrite or automatic duplicate performance |
| Source evidence and review/next work | [Clinical evidence fields](../field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory), [record custody](../../../../platform/records/entities/release-authority-custody-and-hold.md) | Exact version considered, original provenance, actual review and accepted handoff have distinct facts |
| Material/device/physical custody | [Specimen](../../../diagnostics/laboratory/entities/specimen-and-rejection.md), [equipment](../../../support-operations/equipment/entities/asset-service-and-readiness.md) | Directed material lineage, distinct physical unit, actual patient use and custody—not a generic anatomical target |
| Scoped decisions and communication | [Care/decision purposes](../../dental-field-purposes.md#dental-clinical-slice-field-purposes), [access source/change context](../../../patient-access/registration/entities/request-arrival-and-handoff.md#practical-review-of-changed-bookings-and-outside-references) | Keep action/purpose/version/subject/actor/authority source, unknown outcomes and record-sharing boundary |
| Financial basis and actual movements | [Financial fields](../../../finance/self-pay/refund-form.md#charges-funding-payments-and-reconciliation-working-field-inventory), [money worked checks](../README.md#financial-control-totals-for-this-fictional-case) | Separate clinical facts from agreed price, bill, collections/applications, refunds and outstanding money |

The agreed [six shared columns](../../../catalogue.md#shared-entity-table-columns) apply when actual entity tables are later designed. They are not attributes repeated in these diagrams: UUID/public reference, creation/update times/actors do not replace anatomical codes, clinical event time, actual clinician, source version or complete history. Original S/D source observations remain unchanged; this entire extension is C design synthesis.

<a id="four-walkthrough-checks-against-the-diagrams"></a>

### Four walkthrough checks against the diagrams

| Scenario | How the ERD represents it | Result and deliberate limit |
| --- | --- | --- |
| Dental changed/partly completed plan | Anaya's local record connects separate appointments/attendances/contacts. Findings and existing image concern A/B. P1item descriptions link W-A1/W-B1through work-plan links; P2can refer to completed history while changing the future B2rproposal. B2rleaves a follow-up item, not a performed event | Work remains P1source history; cancelled booking and deferred future item do not become treatment. E1₹8,000andE2₹9,000are estimates, not extra bills.₹5,500collections−₹1,000realised refund=₹4,500bills/applied money; clinical future work remains unfinished |
| Eye care | Two eye-specific targets/findings and relevant evidence can support one plan; the actual procedure has its separately recorded target. Lens/device detail attaches through its own source specification, physical unit/use where applicable; reported old spectacles can retain source-described use without a known physical unit | A broad image can cover both eyes; no last-side overwrite or fabricated device unit/catalogue record. This does not supply the full ophthalmic examination or optical fulfilment dictionary |
| Rehabilitation | Plan/item versions describe goals/course context; actual session work links to the relevant intended item(s), with actual therapist/time/scope and measurement history. Several contacts/work records can relate to one continuing plan | Twelve intended sessions are not twelve completed treatments. Partial session scope and package-count/charge policy remain independent; not every service is forced into course/cycle/session levels |
| Specimen diagnostics | Requested item/source context connects actual collection/test work, source specimen, derivatives, relevant custody and exact report versions/reviews; imported report need not invent local specimen/performance | A derivative is not a second patient collection; an amended report is not another test charge. Actual source/patient/target association and qualified clinical interpretation remain distinct evidence |

<a id="explicit-consistency-checks-before-physical-design"></a>

### Explicit consistency checks before physical design

1. Patient/source context is coherent for each stated role across linked appointment, contact, finding, work, evidence and money; any different donor/recipient/related-person subject needs its explicit role rather than being silently equated; unresolved identity stays attributed and is not an automatic global merge.
2. Anatomical definition/system, patient-specific scope/state and hospital location are different; source code/laterality/surface uncertainty is not silently converted.
3. Preserve actual planned version and event/entry attribution; a retrospective relationship or later assessment does not rewrite the instruction/evidence used at the time.
4. Reusing an intent/history in a revised plan creates no new performed-work identity or duplicate financial posting. Record genuinely changed intent/replacement explicitly.
5. Review-evidence and work-plan link purposes are attributable; a received/uploaded document or appointment-completed flag cannot stand in for actual clinical work/review.
6. Source-to-derived lineage is directional and cannot claim self/circular derivation; labels and custody do not themselves prove collection/performance or source match.
7. Device model, physical unit, intended prescription, reported history versus actual observed use and custodian remain separate. Unknown unit/catalogue identity must stay unknown; no serial/batch, stock location or historical report automatically gives current patient state.
8. Allocations are checked against the correct source/bill and supported item detail; a matching total can still hide misallocation. Refund decisions/payouts preserve the original money history.
9. Clinical plan/work and financial balance have different completion meaning; a zero bill balance, signed summary or patient departure does not clear unfinished clinical items.
10. Known provenance/purpose/evidence does not confer permissions. Actual local authority, sensitive sharing and financial approvals need their own later scoped rules.

These are design consistency requirements, not deployed constraints, clinical-care access gates, medical rules or an approval workflow. No fake unknown source/actor/date should be created to satisfy diagram multiplicity.

<a id="open-refinements-and-next-boundary"></a>

### Open refinements and next boundary

- **Context granularity:** definition of a clinical contact, primary attendance/stay context, multi-service arrangements and timing ranges; a universal episode/Junction remains unselected.
- **Version/intent identity:** criteria for unchanged versus replaced intent, chronological revisions, branch/merge and how superseded descriptions are preserved. The diagram proposes semantics, not an immutable-storage algorithm.
- **Typed detail:** atomic fields, units/code/scale/system versions, clinical source kinds, role names and meaningful partial work in each specialty. A final dictionary is the next refinement, not delivered by these labels.
- **Relationship constraints:** exact min/max, required source context, permitted unknowns, aggregate limits and directional lineage checks need field-level review; conceptual multiplicity is not a ready-made FK/RLS/trigger design.
- **Authority and money:** actual rights/approvals, representative evidence, scoped sharing and financial posting/balance source remain separately decided, not inferred from the ERD.
- **Deeper areas:** institutional/stay details, specialty-specific maternity/fertility/oncology/blood/OT detail, medication administration and all financial exception paths remain in their source homes; this extension does not complete every subsystem.

**Delivery boundary:** this extends the clinical conceptual ERD across the three requested views and tests the existing dental/eye/rehabilitation/diagnostic cases. It is reviewable proposed design, not a final data dictionary, physical schema, database migration, implementation, UI or hosting change. No new health-source campaign or real patient/live action; staff feedback remains later and all37AI hypotheses remain U.

<a id="working-clinical-capture-concepts"></a>

## Working clinical capture concepts

**23 November 2026 — area3 common foundation.** These17 concept/record purposes explain clinical capture, not17 tables or a clinical protocol. [Flow and exceptions](../README.md#opd-consultation-and-clinical-capture-workflow-review) → [90 grouped field concepts](../field-trace.md#opd-consultation-and-clinical-capture-working-field-inventory) → [logical mappings](#working-clinical-capture-relationships). Source-observed S, described D and candidate C information remain distinguished.

| Concept or record purpose | Plain meaning and boundary |
| --- | --- |
| OPD clinical activity and context | The clinical interaction/review being documented; different from appointment, arrival, registration or a printed slip |
| Clinical note and version/entry context | Documentation of relevant work; a document may carry several purposes or dated entries, without a one-page/one-consultation rule |
| Reported history with its source | What patient/helper/prior record contributes, including source limitations; not automatically a current observed finding |
| Observation and examination record | Findings or measurements with relevant performer/time/unit/context; a broad vitals heading does not define a mandatory measurement set |
| Current/recent medicine review | What is reported/reviewed as being used; different from a newly issued prescription, pharmacy supply or administration |
| Allergy/reaction review context | Recorded information and its source/review/uncertainty; unasked/unknown/unrecorded is not a documented negative history |
| Assessment/problem/diagnosis | The clinician's assessment with relevant provisional/final or uncertainty context; no compulsory final diagnosis/code |
| Care plan/advice | The intended next work and clinician-authored instructions; not proof every instruction was issued, understood or performed |
| Prescription/medicine instruction | The intended prescribed item/instructions and their issue/change context; no drug choice/dose recommendation or supply assumption |
| Investigation request | Work actually requested, its issuer and intended receiver; different from an investigation mentioned in history or advice |
| Planned versus performed procedure | Separate intention and actual recorded performance; no generic procedure-completion form, technique or readiness criteria inferred |
| Result/report and source version | Source findings, attribution, release context and any correction; a received copy is not clinical review |
| Clinical review and resulting action | A clinician's review of particular information and the recorded consequence, potentially later than the original note |
| Supporting/issued clinical document | Supplied paper, attachment, report or patient copy with source/purpose/version; receipt, issue and permitted sharing differ |
| Particular care decision/explanation context | Relevant consent/refusal/assistance record where applicable; not a blanket admission, guardian or data-sharing authority |
| Follow-up and unfinished clinical work | Intended review and pending information/action; advice, a confirmed appointment and actual return are different |
| Referral/admission recommendation and onward context | Intended destination/reason/document and later arrangement; recommendation is not destination acceptance, transport or actual admission |

<a id="working-clinical-capture-relationships"></a>

### Working clinical capture relationships

These20 logical connections explain information flow, not schema keys, final cardinalities, permissions, lifecycle states or observed cross-institution transactions. Reuse the patient/reference/attendance from area2 and site/service/team/person concepts from area1.

| Things connected | Meaning to preserve | Main exception or boundary |
| --- | --- | --- |
| Patient/source registration ↔ clinical activity ↔ attendance context | Know whom and which relevant clinical occasion the record concerns | Appointment/UHID/slip alone does not prove consultation or identify a universal activity number |
| Clinical activity ↔ actual clinicians/contributors | Identify who saw, observed, recorded, supervised or attested | Requested doctor, covering doctor, recorder and signatory can differ; no automatic permission grant |
| History entry ↔ patient/helper/prior-document source | Preserve the origin and relevant time of reported information | A copied older account does not become today's elicited/verified finding |
| Observation ↔ measurement/performance context | Keep value/unit/time/performer/source context together | Earlier measurement, reported observation and current examination are different |
| Medicine review ↔ reported use/source ↔ current clinical context | Separate reviewed use from original prescription and supply records | Dispensed item or prior prescription does not prove current taking/adherence |
| Allergy/reaction context ↔ source/reviewer/clarification | Keep a recorded review and its uncertainty understandable | Empty/unreviewed entry is not a negative finding or automated interaction clearance |
| Assessment ↔ reviewed history/findings/results | Relate a clinician-authored assessment to its evidence | Result arrival does not automatically create a final diagnosis or change an earlier assessment |
| Care plan ↔ prescription/instruction | Identify the intended treatment instruction and issue context | Draft/prepared, issued, explained and received are distinct |
| Prescription ↔ pharmacy clarification/supply feedback | Connect downstream work to the relevant intended instruction | Partial supply, changed item or question back to clinician is not automatic completed administration |
| Investigation request ↔ sample/study/performed work | Relate requested work to downstream diagnostic records | Rejected/recollected samples or repeat studies need their own source context; no one-to-one assumption |
| Procedure plan ↔ recorded performed procedure | Explain intention and actual performance separately | Unperformed/cancelled work does not become a completed procedure or automatic charge |
| Request/performed work ↔ report version | Keep source identifiers and the relevant result association | Imported/external report is not automatically a new order or accepted identity match |
| Report version ↔ clinical review ↔ resulting action | Identify what information was reviewed and what was recorded next | Later/amended review can be documented without automatically inventing a new booking or rewriting earlier knowledge |
| Clinical activity ↔ note/document/dated entries | Separate the care activity from its documentation | One slip may include note/prescription/multiple entries; several documents may concern related work |
| Note/entry ↔ author/recorder/signatory | Preserve attribution and distinct time meanings | A signed source field supplies no universal co-signature, clinical role or amendment authority |
| Original note ↔ correction/addendum/later review | Explain a later clarification and the original context | No chosen immutable-storage/overwrite policy, universal correction workflow or retrospective knowledge claim |
| Particular planned work ↔ consent/refusal/explanation document | Keep the decision's purpose/scope with its context | Named relative/witness/helper or a general declaration is not blanket current legal authority |
| Follow-up advice ↔ later booking/review/attendance | Connect intended continuation to separately recorded later work | Intended return, booked slot and completed clinical review differ; pending results can outlast the contact |
| Referral/admission recommendation ↔ intended/received onward work | Keep sending record, destination and later acceptance/arrival distinct | Internal opinion, external referral, physical transfer and IPD admission are different branches |
| Changed note/order/plan ↔ recipient/unfinished-work context | Explain who needs the change and what remains unresolved | Notification, receipt, clinical review and accepted next action are not automatically the same event |

**Review boundary:** patient identity, clinical authorship, source/version, requested/performed/reviewed work and ongoing responsibility are explainable here without actual local proof. Detailed department/clinical protocols, prescribing rules, diagnostic acceptance, finance, permissions and data architecture remain later decisions or their own areas. No clinical recommendations or AI benefit claimed; all37AI hypotheses remain U.

<a id="opd-consultation"></a>

## OPD consultation

The [header observations](../field-trace.md#header-in-form-order) distinguish requested consultant from **Name of Consulting Doctor**, combined **OPD/UHID No.**, reporting date and referral date. A hospital-issued UHID can persist across OPD consultations; neither that number nor a dated appointment proves that a doctor saw the patient. [RML PMR roles/sequence](../field-trace.md#rml-pmr-roles-sequence-and-limits) separates central registration, initial assessment, follow-up documentation and patient handover within that department.

Source scope: Government of Meghalaya **Out Patient/Day Care Consultation Standard Medical Sheet**, p1, with no substantive form date established in the reviewed trace; separate **RMLH/SOP/PMR/16, 18 April 2024**, §§6.1.1, 6.4.1 and 6.5. [Original Meghalaya blank](https://meghealth.gov.in/docs/Standard_Medical_Legal_Documents/17-OPD_Slip.pdf). The sheet's day-care title does not establish an IPD admission or overnight occupation. Neither source demonstrates SDMH/Advance Pulmo Care's current local record.

<a id="clinical-note"></a>

## Clinical note

[Clinical entries in form order](../field-trace.md#clinical-entries-in-form-order) is the detailed field home: history, examination, provisional/final diagnosis, conditional investigations, treatment/advice and author/sign-off context. Reported history, earlier dated findings and findings documented at this consultation have different attribution. Multiple dated entries can occur on a slip; a later note is not proof that an unavailable report had been reviewed earlier.

The [fictional late-report sequence](../field-trace.md#fictional-late-report-and-new-investigation) keeps report date, receipt and clinician review distinct. Advice for investigations is not necessarily an issued [lab request](../../../diagnostics/laboratory/entities/lab-request.md), and note text about treatment is not evidence of actual [dispensing](../../../pharmacy/dispensing/entities/prescription-and-dispensing.md#dispensing-and-actual-supply). The source preserves the distinction between clinical content and the artifact carrying it; no diagnosis, prescribing or amendment authority is inferred here.

<a id="related-concepts-and-unresolved-handoffs"></a>

## Related concepts and unresolved handoffs

[Patient](../../../patient-access/registration/entities/patient.md) → local OPD registration/consultation → attributable note → separately evidenced request, prescription or referral are candidate relationships, not verified cross-hospital exchange. [Prescription/dispensing](../../../pharmacy/dispensing/entities/prescription-and-dispensing.md), [referral/receiving acceptance](../../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) and [IPD admission](../../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) explain the downstream boundaries. A consultant recommendation on an OPD sheet does not itself establish IPD admission.

Current consultation numbering, author roles, signed-note corrections/version history, late-report ownership, who may read/share and exact field transfer remain open in [OPD staff questions](../../../../research/deferred-field-validation.md#opd-consultation-records-and-outputs). [Draft-reading assessment](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remains untested/unmeasured. Detailed tables stay in the trace.

[OPD reception activity](../../../patient-access/registration/entities/request-arrival-and-handoff.md) precedes documented consultation; [record-release authority/custody](../../../../platform/records/entities/release-authority-custody-and-hold.md) governs a separate copy-request comparison. Registration/request, clinical authoring and permission to share are not one event.

<a id="practical-review-of-item-scope-instruction-versions-and-pending-results"></a>

## Practical review of item scope instruction versions and pending results

**23 November 2026 — C refinements to existing clinical mappings.** The [two-setting walkthrough](../../../../journeys/practical-review-one-small-clinic-and-one-hospital.md#practical-review-one-small-clinic-and-one-hospital) checks the detail below without adding new clinical entity groups or source-observed claims.

| Existing association | Candidate detail that must be explainable | Responsible maintaining function |
| --- | --- | --- |
| Request → particular requested work → sample/performance/report | Which requested item was performed, partly fulfilled, cancelled, repeated or remains pending; source references and any replacement/recollection link where applicable | Issuing clinician and diagnostic/performing service each maintain their own facts |
| Issued instruction/version → recorded supply or performed work | Which instruction/version the downstream evidence actually relates to, effective/change context as recorded, performer/source and meaningful event versus entry times | Clinician maintains issued/change context; performing service/pharmacy maintains actual work and clarification |
| Amended report/version → later review → next responsibility | The received version, review entry, resulting instruction, intended recipient, receipt/acceptance evidence and any still-unaccepted work | Reporting service, reviewing clinician and intended next function for their respective actions |

An amendment to one report does not prove other tests were repeated or the entire request cancelled. A revised prescription does not rewrite the earlier supply; it also does not establish which later version was used without evidence. A delivered report or patient departure is not clinical review. Cost, patient liability and credits from repeated/cancelled work remain in area5 with their own basis; there is no automatic charge or refund rule. Clinical action, escalation policy and detailed authority remain unselected.

<a id="dental-slice-relationships-and-boundaries"></a>

## Dental slice relationships and boundaries

**26 November 2026 — C proposed clinical relationships, before formal ERD extension.** [Worked case](../README.md#dental-clinical-slice-worked-case) and [70field-purpose rows](../../dental-field-purposes.md#dental-clinical-slice-field-purposes) retain evidence/source limits. These links explain meaning and repeatability without choosing keys, tables, exact minimums or physical cardinalities.

| Association | Meaning and repeatability to preserve | Case check or unresolved boundary |
| --- | --- | --- |
| Local patient/context ↔ actual clinical contact | One person/source registration can concern repeated actual contacts, separately associated with appointments/attendance | Returning patient is not a new dental identity; cancelled slot not an actual contact |
| Actual examination ↔ dated chart/entries | Findings describe their recorded as-of scope/time and source, potentially across several documents/entries | C1 and C2do not become the same current snapshot; one image/upload not one examination |
| Patient/source ↔ anatomical target context | Target definition/code/system differs from patient-specific finding/state | Original numbering/dentition/site context retained; no default code conversion or fixed instantiated tooth inventory |
| Chart/finding ↔ target(s)/surface(s) | Particular findings can concern a whole region or several relevant targets at appropriate granularity | Do not force one-to-one tooth/finding or infer health from unrecorded positions |
| Source evidence ↔ clinical review ↔ plan proposal | Exact image/report version actually reviewed supports the recorded clinician action | Existing image can cover A/B; review is neither new imaging performance nor plan completion |
| Plan/version ↔ proposed items/stages | Several items/targets/stages may be described, and a proposal can outlast appointments | P1 has A1/B1/B2; no universal course hierarchy required for all specialties |
| Prior plan/item ↔ later revision/replacement | Keep changed future scope separate from unchanged already performed work | P2/B2rreplaces the future proposal; W-A1/W-B1stay23NovP1 work, not copied new performances |
| Planned item/version ↔ actual work | Each actual action keeps its source instruction/version, actual targets, performer/time/scope and evidence | Several items can be performed in one contact, and staged work can span contacts; completion not inferred from calendar or money |
| Clinical author/performer ↔ record writer/audit actor | Actual care/source roles are attributable separately from creation/update actors | A recorder/importer or `updated_by` is not automatically the dentist or actual performer |
| Particular decision/authority ↔ actual scope/version | Discussion/acceptance/refusal/context relates to its stated work and subject | P1 evidence does not automatically cover revised B2r; helper phone not blanket consent |
| Clinical record/item ↔ agreed financial basis/document | Clinical work evidence and estimate/issued-charge purposes are separate; responsibility/basis is maintained financially | E2 total not a second bill; a changed tooth finding not an automatic financial correction |
| Collection/credit ↔ application/residual ↔ separate refund | Reuse existing financial records/associations, preserving each money purpose |₹5,000 advance→₹4,000 application+₹1,000 residual; separate confirmed payout, not another dental payment object |
| Changed plan/item ↔ communication/booking consequences | Relevant recipients/actual notice and changed booking retain their own context | Cancelling25Novslot does not erase23Novwork or close B2r |
| Pending item/version ↔ intended/accepted next responsibility | Retain exact remaining action and actual receiver acceptance separately from proposal | Financial closure does not complete clinical review or transfer all responsibility |
| General clinical meanings ↔ specialty-specific detail/material lineage | Shared source/target/plan/work/review meanings can be reused without pretending all specialty structures are the same | Eye laterality/lens, rehab goals/instruments and source-derived specimen custody retain extra detail; no generic tooth analogue for every object |

**Design result:** source-attributed clinical work and its history, planned-versus-actual items, target granularity and independent financial evidence are reusable. Specialty observations, physical/material lineage and action/authority context need purposeful detail. A generic event/JSON/EAV system, unified status machine, Junction, full clinical ERD, table schema or permission implementation is not implied or created.
