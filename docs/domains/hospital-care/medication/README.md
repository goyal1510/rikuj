# Medication

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="inpatient-medicine-order-administration-and-pending-handoff"></a>

# Inpatient medicine order administration and pending handoff

**Existing documentary tranche accepted with limits,18November2026.** The [visual chart trace and first record-workflow closeout](medication-chart-trace.md) retain their historical documentary acceptance; the saved-only inventory refresh below is returned for review. This fills the record boundary between pharmacy supply and nursing work, following the accepted [recruitment closeout](../../support-operations/recruitment/application-trace.md) and [research-wide backlog](../../../research/coverage-review.md#sequenced-next-online-research-backlog). It studies documented roles and handoffs, **not treatment choice, dosing or clinical instructions**. [Sources and version limits](source-notes.md) · [staff questions](staff-questions.md).

<a id="actual-hospital-source-and-scope"></a>

## Actual hospital source and scope

**Vardhman Mahavir Medical College and Safdarjung Hospital, New Delhi**, official **Nursing Procedure Manual**, created **28 December 2021**. Procedure §29, printed p42 / **PDF p48**, carries issue **01**, revision **00**, document **E / NABH / SJH / NSG-PR / 01-05**. It covers oral medication for admitted patients and links physician prescription, patient association, reporting to the physician and documentation. We study those record/role boundaries only; this is not an endorsement or reproduction of clinical technique.

The same official **198-page PDF** includes an actual blank **Medication Order & Administration Chart, PDF p189**, and a separate **Nurses Progress Notes blank, PDF p191**. Neither blank has an independently established printed page/revision/date; the 2021 association is to the containing manual. Cover/control pages describe annual review and amended copies, but no current controlled-copy or subsequent revision is verified. Creation/approval of a manual does not establish current ward adoption or actual care.

The medication chart visibly separates doctor-completed orders (signature/name/date/time instruction) from Nursing Officer administration entries. Its administration cells have time/signature labels under day/date groups; they do **not** separately label scheduled versus actual time. It is a blank, not evidence of any order, supply, administration or omission. [Original manual and exact locators](source-notes.md#source-register).

<a id="existing-homes-and-evidence-reused"></a>

## Existing homes and evidence reused

Reuse [patient identity](../../patient-access/registration/entities/patient.md), [OPD note and issued advice](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [prescription and dispensing](../../pharmacy/dispensing/entities/prescription-and-dispensing.md), [ward receipt assignment and pending work](../nursing/entities/ward-receipt-assignment-and-pending-work.md), [shift endorsement](../nursing/endorsement-trace.md), and [safety investigation/action/verification](../../support-operations/incidents/entities/incident-investigation-action-and-verification.md). The existing pharmacy study is outpatient; its supply/HIS/stock evidence is not a Safdarjung inpatient process. Stock custody is not patient administration, and an incident report is not a medicine order or routine handoff.

No new formal entity model, universal identifier, mandatory field list or cross-institution joined record chain is introduced. Prescription, order line, actual supply, administration attestation and subsequent clinical review require separate evidence even if one sheet or system displays several of them.

<a id="candidate-records-roles-and-boundaries"></a>

## Candidate records roles and boundaries

**Saved-only medication-record checkpoint,18November2026 — accepted at source-purpose/attribution/version learning-navigation limits.** Acceptance establishes no actual authorised received order, supply, administration, resolved clarification or accepted remaining work. These are source-supported learning distinctions, not mandatory objects, order states or an administration workflow. Full labels/tables stay in exact owners. No searches/downloads/new family, current clinical-authority/delegation/adoption check, clinical values/examples or new patient/correction fiction. The dated oral-medication procedure, undated chart/narrative blanks, outpatient software/procedures and other-institution endorsement remain separately scoped.

| Retained concept and plain meaning | Exact existing observation/mapping/source owner | Supported relationship and material missing join |
|---|---|---|
| Patient/stay/location and record/page/row reference | [Chart header/grid observations](medication-chart-trace.md#blank-in-visual-order), [admission/source association](../admission/entities/ipd-admission-and-bed-allocation.md) | Name/UHID/IP/location describe chart context, not verified identity, occupancy or nursing assignment. Sheet serial rows do not create persistent order/item references across pages. Correct person/stay/location, authoritative source and continuation/history association remain missing; no universal identifier/cardinality. |
| History/reported/copied information versus current attributed instruction | [OPD account/history boundary](../../clinical-care/consultation/field-trace.md#clinical-entries-in-form-order), [initial-record history context](../admission/ward-receipt.md#relevant-fields-in-visual-order), [chart authorship](medication-chart-trace.md#blank-in-visual-order) | Narrative/history or earlier medicine information is not automatically an active clinical order. No dedicated medication-history reconciliation field was established on p189. Allergy/history content mentioned in the separate initial-record owner is not a verified condition; blank context proves no absence. No allergy label or authority imported into the medication chart. |
| Prescribing/authoring/signing/transcribing versus receiving/supply/administering/recording roles | [Doctor/Nursing Officer headings](medication-chart-trace.md#blank-in-visual-order), [dated procedure/narrative comparison](medication-chart-trace.md#dated-procedure-and-related-sheet-comparison), [source authority](../../../platform/records/entities/release-authority-custody-and-hold.md) | Chart instructs Doctor completion of the order section with signature/name/date/time and separately names Nursing Officers for administration entries. It proves no actual prescriber, transcriber, delegated changer, pharmacist, administering person or action. Role/title/attendance/signature is no grant of clinical or source-amendment power; external records-release roles confer no internal medication authority. |
| Instruction/item and overlapping source parameter headings | [Exact chart columns](medication-chart-trace.md#blank-in-visual-order), [medicine-order home](entities/medicine-order-and-administration.md) | Source combined Name of Drug with Dose & Frequency sits beside Dose, Freq. and Route columns. These are headings only, with no drug/value/route/schedule example or interpreted abbreviation. No catalogue, unit/pack meaning, dosage conversion, automatic schedule or normalised fields. Exact instruction/item/source-version association is unverified. |
| Issued/received instruction, unclear question and authorised clarification | [Procedure/communication scope](medication-chart-trace.md#dated-procedure-and-related-sheet-comparison), [missing query/response evidence](medication-chart-trace.md#what-the-chart-does-not-record-explicitly) | Dated §29 describes physician-prescription and reporting/documentation boundaries in oral-medication inpatient scope. P189 has no query/responder/response/resolution or receiving-acknowledgement block. Actual authorised instruction received, specific uncertainty, competent response and communication to responsible staff remain missing; no care action/escalation deadline invented. |
| Changed/stopped instruction, original/corrected source and applicability | [Chart absence limits](medication-chart-trace.md#what-the-chart-does-not-record-explicitly), [record-authority/custody boundary](../../../platform/records/entities/release-authority-custody-and-hold.md) | No dedicated change/stop/effective-version/history field on p189. A copied list/new note/crossing out/blank cell or stock return does not establish an authorised changed/stopped order. Current authority, preserved original, attributed change and which recipients received it remain unverified; no order-state model or new correction/resolution. |
| Reported pharmacy issue/ward custody versus active order and administration | [Pharmacy procedure mapping](../../pharmacy/dispensing/dispensing-trace.md#cross-record-map), [K output/association limits](../../pharmacy/dispensing/patient-issue-report-trace.md#field-and-responsibility-mappings), [chart supply omissions](medication-chart-trace.md#what-the-chart-does-not-record-explicitly) | P189 has no pharmacy issue/stock/batch/ward-receipt/return reference. ESIC outpatient and Kerala Ayurveda/ISM examples prove no SJH inpatient supply, universal catalogue, matched instruction or actual ward custody. Reported issue/payment/stock is not current authorised order or completed administration. Actual instruction/item/unit/batch/received-supply association remains missing. |
| Administration entry/day/date/time/sign versus independently established action | [Nursing Officer entry groups](medication-chart-trace.md#blank-in-visual-order), [record-versus-care home](entities/medicine-order-and-administration.md#source-specific-observed-fields) | Time/Sign under Day/Date is entry capacity, not prescribed duration or administration count. No separate scheduled/actual/entry-time headings or signer key established. A completed entry is an attributable record claim, not independently established administration, event time or clinical correctness. No clock derivation, lateness or dose/schedule inference. |
| Blank/unclear entries and source-supported exception wording | [Missing exception legend](medication-chart-trace.md#what-the-chart-does-not-record-explicitly) | No printed refusal/omission/unavailable/withheld code/legend on this chart. No blank-cell inference that an administration was due/given/missed/refused/held or stopped. Those terms are unestablished possibilities, not source statuses/clinical findings. No monitoring/handling/safety or treatment recommendation. |
| Progress narrative, handover and accepted remaining work | [P191 versus p189 comparison](medication-chart-trace.md#dated-procedure-and-related-sheet-comparison), [RML endorsement/assignment boundary](../nursing/entities/ward-receipt-assignment-and-pending-work.md#nursing-assignment-and-endorsement) | P191 separately has shift narrative/signing prompts, no printed p189/medicine-line or incoming-owner acceptance reference. RML departmental endorsement names current orders/next work, not SJH implementation. Narrative “done,” signature/notification or roster presence proves no action, incoming receipt or accepted unfinished work. No responsibility transfer from shift change alone. |
| Later verification, source amendment and safety-event boundary | [Missing linkage/authority](medication-chart-trace.md#what-the-chart-does-not-record-explicitly), [source/copy custody](../../../platform/records/entities/release-authority-custody-and-hold.md), [incident/action verification home](../../support-operations/incidents/entities/incident-investigation-action-and-verification.md) | Entry correction, source order change, supply correction and incident report are different evidence. No blanket edit/clinical authority or compulsory incident decision from a documentation gap. A closed label is not resolved instruction or actual care; original/corrected history, communicated version and accepted next work remain missing. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved routes](medication-chart-trace.md#saved-inpatient-instruction-and-administration-boundary-navigation-check-18-november-2026) connect plain concepts to exact chart/procedure/version and supply/handover owners without copying full tables or joining institutions. Source labels versus intended procedure, reported software output, attributed entry and independently established action remain distinct. Old histories stay explicitly fictional/unextended; no new clinical value, patient/correction, medicine example or interpreted order abbreviation.

Three relationships remain most material: **correct person/stay/item/source version → current attributed instruction actually received by responsible staff; instruction/supply/ward custody → attributable administration entry versus actual action; and uncertainty/change/later version → authorised clarification, received communication and accepted remaining work.** Current authority/adoption, original/corrected history, source units and actual receipt/action remain unverified. No final field/types/keys/requiredness/cardinalities, permission matrix, ERD/schema/dictionary or ideal workflow.

A specific public clarification/version record could clarify intended format/authority, but no future online follow-up or query payload is proposed here. Actual instruction association, authorised communication/receiving staff and documented action require later specifically authorised local attributable evidence; no private access/outreach initiated. Ordinary attributable authorised instruction, correct source/person/item/unit/version, human clarification and receiving/documented action precede AI; all37 hypotheses remain untested, no forced new idea or validated value.

**Earlier question — parked for later specifically authorised local attributable evidence:** at one ward, what attributable evidence links a medication administration entry to the instruction version received by the responsible staff, while preserving any unresolved clarification? Later evidence question only; no patient access, clinical recommendation, signature-only acknowledgement test or chosen model. Stop for review.

<a id="one-meaningful-comparison"></a>

## One meaningful comparison

The **Safdarjung p191 progress-note blank** distinguishes narrative by shift, whereas its **p189 chart** associates administration entries with medicine lines. Neither proves that an incoming nurse accepted unresolved work. The already researched **RML Urology endorsement SOP, RMLH/SOP/URO/34, issue 01, 18 April 2024, pp88–89**, explicitly discusses clarification, current orders/next-shift plans and Head Nurse handling of endorsement conflicts. [Owning policy trace](../nursing/endorsement-trace.md#published-stages-roles-and-checks).

That is a **record-versus-handoff distinction**, not evidence RML uses Safdarjung's chart or that Safdarjung follows RML's specialty policy. RML's document approval panel is not a per-item acknowledgement. This comparison uses existing evidence; no claim of shared workflow, current compliance or national mandatory practice.

<a id="fictional-ordinary-record-chain"></a>

## Fictional ordinary record chain

**FIC-MED-01**, invented hospital H, patient P's stay A, medicine item M and order O1; not an actual case at either hospital. No medicine name, dose, quantity or treatment schedule is supplied.

1. An authorised prescriber's O1 and the correct person/stay association are assumed solely for this illustration; the ward's receipt and the issuing source/version are separately evidenced in the imagined records. Copying O1 is not a second clinical authorisation.
2. A separate pharmacy/ward supply record S1 and receiving/custody evidence relate to O1/M. They establish what their own actors attest, not administration. No issue/stock field is invented on the source chart.
3. A nursing entry A1 associates M and the relevant date/time/signature with that stay. A1 is an **administration record claim**; independently observed care, actual event time, entry time and stock reconciliation remain distinct evidence. The illustration supplies no clinical validation.
4. At shift change, narrative and current-order references can inform a handoff H1. Only attributable acceptance by the incoming responsible person would establish the handoff; a completed chart alone does not do so. Any later order revision requires its own authority and communication.

This describes relationships and evidence, not a performed test or observed treatment. O1/S1/A1/H1 are fictional explanatory references, not source fields or a proposed universal schema.

<a id="fictional-unclear-order-and-unresolved-entry"></a>

## Fictional unclear order and unresolved entry

**FIC-MED-02**, same invented setting, different item N: the available order copy O2 is unclear and an expected-looking administration cell has no attributable entry; a shift note merely says pending. The expectation itself needs verification. Nothing establishes whether N was due, refused, unavailable, administered but unrecorded, changed or discontinued.

The outgoing nurse's documentation gap and query would need the exact person/stay/item/order version, author/time and unresolved question. A designated authorised prescriber must supply any clinical clarification or changed order; pharmacy can establish supply/custody facts within its role, not rewrite a clinical order. Current local escalation/delegation rules and the accountable receiver remain to be established. This inventory does not instruct administration, withholding, replacement or a new schedule.

At the shift boundary, a sent query or narrative “pending” is not an accepted next owner. Preserve the original unclear O2 and any later attributable response/revised version, communication and acknowledgement; separately record verified supply facts and whatever administration/omission evidence actually exists. A corrected order does not retroactively prove an earlier administration, and an incident report does not complete either branch.

**Outcome remains unresolved:** order meaning/authority, reason for the unfilled entry, actual care, query response and accepted pending owner are unproved. Later closure would require source-specific authorised disposition, receiver/owner acknowledgement and independently appropriate recording/correction evidence; no invented signature, backdated completion or clinical decision fills the gap. No real case, escalation or contact undertaken.

<a id="ordinary-controls-and-review-limits"></a>

## Ordinary controls and review limits

Compare source/version-aware paper/chart review, an authorised signature key, separate supply/custody references and explicit human clarification/handoff acknowledgement before considering software. These are proposed evidence controls, not proved local adoption. Do not auto-fill administration, translate blank cells into omitted doses, calculate treatment schedules or make clinical/safety decisions. At the original inventory checkpoint no AI task was added; the historical [closeout assessment](medication-chart-trace.md#one-document-completeness-ai-hypothesis) recorded one human-reviewed document-completeness hypothesis. It remains untested; this cleanup adds no task. No clinical interpretation, automatic omission decision, trial, benefit or demand claim.

<a id="recommended-real-chart-and-candidate-review"></a>

## Recommended real chart and candidate review

Historical checkpoint retained in the [tracker medication milestones](../../../research/history/research-log.md#historical-medication-recommended-real-chart-and-candidate-review). Current status and next work are in the [single current review](../../../research/coverage-review.md#sequenced-next-online-research-backlog); no fresh verification is claimed here.

<a id="candidate-stage-validation"></a>

## Candidate-stage validation

Historical checkpoint retained in the [tracker medication milestones](../../../research/history/research-log.md#historical-medication-candidate-stage-validation). Current status and next work are in the [single current review](../../../research/coverage-review.md#sequenced-next-online-research-backlog); no fresh verification is claimed here.

<a id="documentary-closeout-validation"></a>

## Documentary closeout validation

Historical checkpoint retained in the [tracker medication milestones](../../../research/history/research-log.md#historical-medication-documentary-closeout-validation). Current status and next work are in the [single current review](../../../research/coverage-review.md#sequenced-next-online-research-backlog); no fresh verification is claimed here.
