# Surgery and cssd

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ot-scheduling-and-cssd-instrument-accountability"></a>

# OT scheduling and CSSD instrument accountability

Candidate inventory accepted with its limits, **18 November 2026**. The [OT Register visual trace and first administrative tranche closeout](ot-register-trace.md) is accepted at its documentary evidence level. Two linked administrative chains remain distinct: schedule/request/readiness documentation and set requirement/issue/receipt/return. [Scoped entity home](entities/slot-set-and-return.md), [source notes](source-notes.md) and [staff questions](staff-questions.md) retain missing specimens/current-version and actual-execution gaps. No care, safety or sterilisation decision is made.

<a id="named-hospital-and-actual-record-evidence"></a>

## Named hospital and actual record evidence

Selected setting: **Saideep Hospital, Ahmednagar**, whose public manual library identifies **Saideep Healthcare and Research Pvt Ltd** in its publisher footer. Its **Operation Theater Manual** and **CSSD Manual** name the hospital and contain role/procedure tables. These are institutional documentary sources, not independently witnessed practice, verified current certification or permission instruments. A site containing “NABH” in its name is not proof of accreditation.

The OT manual includes an **actual blank OT Register**, PDF p38, with booking/confirmed-slot and rescheduling prompts. It is recommended for later detailed tracing. The CSSD manual identifies receiving/issue records and a large-set checklist, but their actual blank layouts were not obtained in this bounded check. Do not substitute the OT blank for a CSSD chain-of-custody form.

Dates matter: the OT review sheet states effective **20 November 2023**, with the same date in its next-revision cell; the CSSD sheet states effective **20 November 2023**, next revision **20 November 2024**. Component headers retain **1 November 2021**, Issue 01/Rev 01. A 2024 filename/upload path does not establish a fresh effective issue or current local acceptance. The exact accepted current versions remain open.

<a id="existing-concepts-reused"></a>

## Existing concepts reused

Reuse [patient](../../patient-access/registration/entities/patient.md), [IPD admission/bed allocation](../admission/entities/ipd-admission-and-bed-allocation.md), [ward assignment/pending work](../nursing/entities/ward-receipt-assignment-and-pending-work.md) and [establishment parties](../../organisation/facilities/entities/establishment-parties.md). A person, admission, procedure recommendation, slot and performed procedure are not interchangeable.

[Procurement/stock/issue](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md) supplies distinctions between request, item, quantity and accountable issue; a reusable set can contain multiple instruments and move through repeated custody events. It is not necessarily one consumable stock line or one individually serialised asset. [Equipment asset/service/readiness](../../support-operations/equipment/README.md) remains separate from room allocation, CSSD batch records and acceptance of a particular set. A maintenance visit, slot booking or labelled pack does not prove clinical readiness, sterility or use. [Record authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) and [incident/action verification](../../support-operations/incidents/entities/incident-investigation-action-and-verification.md) retain their own scopes; an administrative discrepancy is not automatically a reportable clinical incident.

<a id="candidate-inventory-a-scheduling-and-readiness-records"></a>

## Candidate inventory A scheduling and readiness records

Source keys O, C and B resolve in the [source register](source-notes.md#source-register). These are candidates, not an accepted schema or a visual field mapping.

| Candidate | Observed record/context | Responsibility and limit |
|---|---|---|
| Patient/admission association | O blank p38 includes patient and UHID/IPID context alongside a separate registration reference. | Patient, admission and register/request references need explicit association; the blank does not define issuer or prove an actual admission. |
| Recommendation and slot request | O scheduling SOP, PDF pp14–15, starts with consultant recommendation and a surgical-team HMIS slot request. | Consultant/team versus OT confirmation. No actual HMIS screen or unique booking ID obtained. No procedure is selected by this research. |
| Proposed procedure and responsible team | O p38 has surgery and surgeon/anaesthetist/assistant prompts; the SOP coordinates relevant teams. | The generic Surgery label does not itself say proposed versus performed. Team listing is not accepted attendance, credentials or authority to act. |
| Requested versus confirmed slot | O p38 distinguishes OT slot booking and confirmed slot; SOP assigns coordination/finalisation to OT Manager. | No actual confirmation or conflict-resolution record. Date/time meanings and change history must be established locally. |
| Room/resources and staff | O p15 lists coordination of bed/equipment, surgeon/anaesthetist and patient availability; OT roles p11 address staff and readiness coordination. Other OT blanks identify OT number. | No OT-room field is invented on p38. A scheduled room, available asset and competent/accepted staff assignment need distinct records. No current roster or room/device readiness verified. |
| Consent, PAC and readiness evidence | O p15 identifies fitness/PAC and financial-clearance records/HMIS; p21 names a preparation checklist and receiving checks including patient identity/required consent and other readiness documents. | Documentation of these prerequisites is different from approving fitness or care. Exact consent/checklist blanks, accepted signatories, completion times and applicability remain unverified; this study gives no care/anaesthesia advice. |
| Distribution and changes | O p15 sends the finalised schedule to clinical/administrative units including CSSD; p38 has a reason-for-rescheduling prompt. | Schedule distribution is not recipient acknowledgement or a complete access matrix. Explicit cancellation authority, list versioning, room reallocation and notifications need local evidence. |
| Scheduled/postponed/cancelled/performed | O MIS p35 distinguishes scheduled and cancelled/postponed counts; p37 is a separate actual-event register specimen with event-time prompts. | Aggregate statistics do not prove an individual event; the p38 booking prompt alone is not a performed-procedure record. Delay, postponement and cancellation are not silently merged. |

<a id="candidate-inventory-b-instrument-issue-receipt-and-return"></a>

## Candidate inventory B instrument issue receipt and return

| Candidate | Observed record/context | Responsibility and limit |
|---|---|---|
| Set requirement linked to schedule | C SOP/07, PDF p26, links the OT posting list/requirements to preparation of issues; O schedule distribution includes CSSD. | OT In-charge is named in the activity text while the responsibility column names CSSD Technician. Preserve both sides of the handoff; actual request acceptance/quantity/needed-by references remain unseen. |
| Set/pack versus individual instrument | C packing/assembly, pp15–16, references pack-item checklists and authorised changes to pack contents. | CSSD technicians/checklist; CSSD In-charge authorises content amendments. No actual standard set list, individual serial/barcode or universal set ID obtained. Set name alone may not identify a particular issued pack. |
| Pack/batch labels | C labelling SOP/04, p17, specifies item name, batch number and packing/expiry dates. | CSSD technicians. These are process-specified label particulars, not an inspected label blank or proof of a unique instrument identity. No expiry calculation or handling instruction included. |
| Cycle/processing and release evidence | C identifies sterilisation records, cycle printout/record association and batch acceptance checks in pp18–30. | Record names and accountability context only; no parameters, methods, result interpretation or release decision supplied. A batch label or issue entry is not itself the record of accepted release. Exact release authoriser, record/pack linkage and current accepted evidence remain local. |
| Issue and receiving acceptance | C p26 names the CSSD Issue Register; C p15 describes a checklist in large sets with packing, user and used-set-receiver signatures. | CSSD technicians and separately attributable user/receiver roles. Do not infer that every routine issue has a receiver signature or that the checklist covers all pack types; no actual completed issue/receipt obtained. |
| Return to CSSD after use | C receipt SOP/01, pp11–12, assigns user-department intimation and counted collection entries with user countersignature. | OT In-charge/Floor Supervisor, CSSD technicians/helpers and user department. Issue, actual use, return request, counted collection and CSSD receipt are distinct events. No physical return demonstrated. |
| Count, damage or document discrepancy | C records refer to damaged items and pack-item checklists; receipt procedure counts types/numbers. | A missing item/signature needs an attributable reconciliation owner and decision, not automatic write-off or a clinical conclusion. Exact investigation/correction authority and accepted closure evidence remain open. |
| Unused issue versus used return | C has different issue, after-use receipt and recall contexts. | A postponed case may leave a set issued but unused. The ordinary used-return record cannot be assumed applicable to unused packs; accepted local return/reissue rules and signatures remain unverified. No reprocessing instruction inferred. |
| Batch recall accountability | C SOP/09 pp31–32 identifies an ICO recommendation/MS approval, issue-register-based batch list, collected-item tally and review records. | A distinct authorised recall route, not an automatic response to any count/document gap. Scope/affected items and actual decisions remain unverified. No recall or clinical action performed. |

<a id="linking-the-chains-without-inventing-a-joined-workflow"></a>

## Linking the chains without inventing a joined workflow

**In plain language — saved-evidence route, 19 November2026.** This is an optional branch of the [hospital-day composition](../../../journeys/illustrative-walkthrough-2-planned-hospital-admission-and-return-home.md#illustrative-walkthrough-2-planned-hospital-admission-and-return-home), not a surgical checklist, clinical protocol or observed operation. Keep the patient, inpatient stay, requested/performed procedure, slot, service record and particular instrument set/pack distinct. An instrument, set, pack/batch and asset reference have different purposes; the saved sources establish no universal identifier or patient-to-set join.

1. **Request and arrange a slot.** Saideep's published procedure names the consultant/surgical team for recommendation/request and OT Manager for coordination/finalisation. Its actual booking blank distinguishes requested/confirmed slot and rescheduling context; its generic Surgery and Date/Time prompts do not prove what was performed or when. A listed team is no accepted attendance or clinical authority. [Exact booking labels and edition limits](ot-register-trace.md#blank-in-visual-form-order), [separate supporting records](ot-register-trace.md#which-other-records-support-the-separate-stages).
2. **Communicate preparation and set requirements.** Saideep describes schedule distribution to relevant units, including CSSD, and separate preparation/receiving documents. CSSD's posting-list/requirement relationship names OT In-charge and technician responsibilities, not a verified common case record. Preparation entries, consent/readiness mentions and requested equipment/set are no actual clinical acceptance, available resource or recipient acknowledgement. Current signatories and actual issue/checklist/release layouts remain missing. [Scheduling boundary](#candidate-inventory-a-scheduling-and-readiness-records), [set requirement/issue/receipt boundaries](#candidate-inventory-b-instrument-issue-receipt-and-return).
3. **Distinguish proposed work from recorded performance.** Saideep's booking register and separate actual-event register have different purposes. Separately, Safdarjung's surgical-care SOP names surgeon-authored postoperative notes and anaesthesiologist documentation; those actual note/chart layouts were not obtained. Its readable sign-out prompts name nurse/team confirmation and recovery-concern review, not individual attribution, proof of performance or receiver acceptance. [Event-versus-booking records](ot-register-trace.md#which-other-records-support-the-separate-stages), [Safdarjung sign-out/record relationships](sign-out-checklist-trace.md#record-relationships-and-narrative-roles-and-timing).
4. **Follow responsibility through recovery to the next team.** Safdarjung's published narrative describes ward-nurse accompaniment, OT-nurse takeover and OT responsibility through recovery. That is different from evidence that the right patient/current papers and unfinished tasks reached a named ward/ICU team. No matched recovery/receiving blank or actual accepted transfer was obtained. [Source attribution/absence limits](sign-out-checklist-trace.md#attribution-identity-clocks-and-references), [bounded receiving-artifact gap](surgery-anaesthesia-recovery-candidates.md#recovery-to-receiving-unit-bounded-discovery--18november2026). The separate [empirical handover study](measured-perioperative-handover-evidence.md) retains its own setting/method limits; it does not complete this source chain.
5. **Account separately for instrument issue and return.** Saideep CSSD describes requirement, issue, user receipt, return intimation, counted collection and receiving/countersignature contexts. These records do not prove actual use, physical return, accepted contents or reconciled differences. A changed slot can leave an issued set or its return unresolved; no handling/reuse/release rule follows here. CSSD content-change authority and other discrepancy/recall authority remain separately scoped. [Set/unit/stock distinctions](ot-register-trace.md#unit-asset-and-stock-distinctions), [issue/return records and missing layouts](#candidate-inventory-b-instrument-issue-receipt-and-return).

**What can remain unfinished:** changed-slot notification, missing or unassociated performed records, unclear recovery/ward receipt, an unaccepted next task, or a disputed instrument return. Source publication, blank prompts, document approval, team names and signatures establish none of these as completed. Saideep OT/CSSD header/effective/review-date inconsistencies and Safdarjung's2023 effective edition/one-year-from-issue currentness hold remain in [source notes](source-notes.md) and [sign-out edition owner](sign-out-checklist-trace.md#source-edition-approval-currentness-and-legibility). They are not one adopted institutional pathway; actual responsibility, current delegates and source associations remain unproved. Existing fiction stays unextended; no originals reopened or search/private access/outreach authorised.

**Four questions for later specifically authorised staff/local evidence:**

- What connects the right patient/stay and requested procedure to the current booking, preparation records and intended receiving service, without treating their references as interchangeable?
- When a slot or requirement changes, who authorises it and what shows that the clinical team, OT and CSSD received the change and accepted any unfinished work?
- Which attributable records distinguish actual performed work and recovery documentation from the next team's receipt of the patient/current papers and accepted pending tasks?
- What associates the particular set/pack issue with actual user receipt and return, and who accepts or leaves unresolved a disputed quantity, contents or custody history?

<a id="separate-national-programme-benchmark"></a>

## Separate national programme benchmark

**MoHFW Maternal Health Division, LaQshya SOPs for District Hospitals, 2018**, is a separate programme/district-hospital benchmark, not proof Saideep adopted it or a universal rule for private elective surgery. Its scheduling, booking and performed-surgery documentation distinguish request/list/event records; it also names CSSD recall records. Its scheduling actors/deadline differ from Saideep's. Do not combine them into a new SOP or transfer technical practices across sources. [Benchmark locators](source-notes.md#separate-benchmark-and-source-limits).

<a id="ordinary-fictional-scheduled-case"></a>

## Ordinary fictional scheduled case

**FIC-OT-01**, wholly invented administrative illustration. Patient P has admission **F-IP01**; request **F-REQ01** recommends a procedure recorded only as **Procedure A**. An illustrative list **F-L01, version 1** reserves **Room R1 / Slot S1** and names the responsible team. These references and version fields are fictional, not printed identifiers verified in the source.

Assume attributable current evidence separately confirms acceptance of the request/slot, relevant consent/readiness documents and team/resource availability. CSSD requirement **F-Q01** asks for one named set **Set A**. Fictional pack **F-P01**, batch reference **F-B01**, has an associated authorised release record and issue **F-I01**; OT receipt is separately acknowledged. These are record assumptions, not a finding of sterility, safety or clinical fitness.

The ordinary administrative chain is only complete at a stage for which evidence exists. Even with a confirmed slot and acknowledged set issue, **performance/use are not proved**. If an independent performed-procedure record and authorised set-use/return records subsequently exist, compare their references and counts separately. For the illustrative return, an approved set list expects **12 reusable items** and the counted return records **12** with attributable user/CSSD acknowledgement: difference **0**, subject to correct item/type association. No real case, surgery, set processing or physical handling occurs.

<a id="fictional-postponed-case-and-incomplete-return-record"></a>

## Fictional postponed case and incomplete return record

**FIC-OT-02**, separate invented case. An accepted list entry has request **F-REQ02**, admission **F-IP02**, slot **S2**, and an issued **Set A / F-P02**. A later administrative notice says **postponed**, with revised timing unconfirmed. It must not be counted as performed merely because the original slot remains on a list or a set was issued.

In this fiction the OT Manager records the pending list change and communicates the changed requirement to the documented recipient groups, including CSSD; actual local cancellation/rescheduling approval and acknowledgements would need evidence. The pack is described as unused, so no used-return pathway or reprocessing rule is assumed. Suppose a later return document lists **11 items** against the set list's **12**, but lacks a receiver's acknowledgement. The numerical difference is **1 item**, yet what physically returned, whether all items are comparable, and the disputed handoff stage remain unverified. A count mismatch does not prove loss, use or a batch failure.

The accountable OT/CSSD records staff would need to reconcile the identified issue, current set list, pack/batch references, changed schedule and attributable return/receipt evidence through the actual approved process. CSSD content-change authority is not permission to silently redefine the expected set from 12 to 11. Do not invent a receiving signature, close a discrepancy from an aggregate total or declare a set ready/unready for care. The research outcome is **postponed/unconfirmed new slot; return quantity/receipt unresolved; performance/use not evidenced**. The source does not establish a completed real reconciliation or a universal discrepancy adjudicator.

<a id="recommended-real-artifact-and-review-boundary"></a>

## Recommended real artifact and review boundary

Inventory-stage recommendation, now completed in the [visual trace](ot-register-trace.md): the **actual blank Saideep OT Register, OT manual PDF p38, SDH/OTM/4.10, component page 6**, was selected for the detailed **visual-order administrative trace**. It visibly distinguishes booking, confirmed slot and rescheduling reason alongside patient/admission/team prompts. Read with scheduling SOP **PDF pp14–15** for source purpose, keeping its generic Surgery and Date/Time labels ambiguous until local meaning is known. Clinical prompts on the blank should be identified only as record boundaries; no clinical values/advice are to be supplied.

CSSD process records provide a separate linked comparison, not a fabricated second blank. Exact receiving/issue/set checklist and release-record specimens remain missing. This inventory checkpoint was accepted. The completed trace adds exact fields, history follow-up, a scoped entity summary, one untested AI paperwork hypothesis and first-tranche closeout, accepted with its limits. No technical procedures, live records, contacts, operations, code/schema, commits or pushes; actual execution remains unverified.

<a id="candidate-stage-validation"></a>

## Candidate-stage validation

Checked **116 Markdown files and 2,189 local links**: no missing local path, heading or retained anchor. Reviewed entry/index → inventory → institutional source/register blank and separate benchmark paths, plus existing patient/admission, stock/asset and records/incident homes. Fictional counts checked: 12 expected − 12 recorded = 0; 12 expected − 11 recorded = 1, with physical receipt and item/type comparability still unverified.

The real blank’s header/booking-change prompts and cited role/date pages were visually inspected; CSSD actual receiving/issue/checklist layouts remain absent. These checks validate documentary navigation and example consistency, not current adoption, readiness, sterility, operation/use, return or discrepancy closure.

<a id="surgery-anaesthesia-and-recovery-extension"></a>

## Surgery anaesthesia and recovery extension

[Safdarjung candidate inventory](surgery-anaesthesia-recovery-candidates.md) is approved separately from this accepted Saideep tranche. The [p11 sign-out trace](sign-out-checklist-trace.md) is accepted with its stated limits, retaining source edition/approval/currentness and footer-overlap limits. It owns five topics, missing attribution/references and one fictional booking/performed-note bill-source query; no joined institutional pathway inferred.

<a id="recovery-to-receiving-unit-discovery-checkpoint"></a>

## Recovery-to-receiving-unit discovery checkpoint

[Five-search candidate outcome](surgery-anaesthesia-recovery-candidates.md#recovery-to-receiving-unit-bounded-discovery--18november2026): no verified Indian recovery/receiving blank obtained; image-only Safdarjung extraction distinguished from visual inspection, five-search outcome approved. [Same-manual NM1108a follow-up](surgery-anaesthesia-recovery-candidates.md#jmmcri-same-manual-follow-up--18november2026) also obtained no public recovery/receiving blank and is approved at inspected-link limits; no further retry/hunt or procedure-only trace.

[Indian-affiliated perioperative handover candidate E1](surgery-anaesthesia-recovery-candidates.md#empirical-indian-perioperative-handover-candidate--18november2026) screening is approved at its stated site/period/design limits. [One E1 measured-handover home](measured-perioperative-handover-evidence.md) owns full methods/all-five-table review, selected arithmetic and uncertainty; accepted after wording corrections. No additional searches/comparator padding.
