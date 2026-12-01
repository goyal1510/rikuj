# Staff questions

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="ot-scheduling-and-instrument-accountability-questions"></a>

# OT scheduling and instrument accountability questions

For the [candidate inventory](README.md), **18 November 2026**. No contact or patient data accessed.

1. Which accepted current OT and CSSD manual issues apply? Can document control explain the OT effective/next-revision date anomaly and older component headers, rather than infer currency from a 2024 filename?
2. What actually links the patient, admission, procedure recommendation/request, HMIS slot request, proposed/confirmed slot, room and responsible team? Can the hospital identify its actual current screens/list/register blanks and issuer-scoped references without patient data?
3. Who can request, approve, confirm, move, postpone or cancel a slot and who records each changed list version/reason? Which recipients acknowledge the latest list, including CSSD? What proves a case performed, distinct from booked or issued materials?
4. Which attributable current consent, PAC/fitness, preparation/readiness and resource/staff documents are required for this case type? Who signs/accepts each, at what scope? No clinical criteria or treatment decisions are sought in this administrative study.
5. What authorises each role's access to the schedule, patient records and readiness documents? Does distribution to billing/stores/CSSD expose only appropriate information, and how are proxies, corrections, audit trails and retention governed? A recipient list is not an access matrix.
6. How does a particular schedule/request version become a CSSD requirement: set type/count, needed-by reference and receiving acknowledgement? What does OT In-charge supply and what does the CSSD Technician accept or clarify under the source's dual attribution?
7. Which current standard set-content list, individual/pack identifier and batch/cycle/release records are used? Are instruments individually identified or only grouped? Can those records be associated without assuming a barcode, serial number or direct patient-to-cycle database join?
8. Who records/authorises pack release and who issues, receives and verifies quantities? Can the actual issue-register, collection/receiving-register and large-set checklist blanks be identified? Where do signatures apply, and are small packs covered differently?
9. What records show actual use, used return, or unused return after postponement separately? Which roles confirm count/type/condition and receiver receipt? What happens to an outstanding issued set when the case's slot changes? No physical handling or reprocessing method is requested.
10. Who owns an item-count, damage or missing-document/signature discrepancy, preserves both versions, verifies the expected contents and approves correction/reconciliation? How is this distinct from CSSD In-charge's content amendment or a separately authorised batch recall?
11. Which record shows actual returned items and closure, rather than a return request or aggregate issue/receipt total? How do the OT event record and material usage records relate without assuming that issued equals used?
12. Is the p38 OT Register the accepted current booking/status blank? Before detailed tracing, identify its date/time, registration/UHID/IPID, slot and rescheduling meanings, local sign-off and any separate room allocation/cancellation fields. Component approval signatures are not case-specific acceptance.

Candidate review comes before detailed form tracing. Current local delegation, accepted specimens, actual readiness/use/return and resolved discrepancies remain open. No clinical/sterilisation instruction or operational action is proposed.

<a id="register-trace-and-first-administrative-closeout"></a>

## Register trace and first administrative closeout

For the [OT blank/process trace](ot-register-trace.md), not outreach or an operating procedure.

1. What do body Date/Time, Reg No, combined UHID/IPID and Surgery mean on this current accepted blank? Is it booking, event logging or both, and which separate issuer-scoped references establish request/admission/performed event?
2. Which current records add room/duration, confirmer, team acceptance, list/version/change author, explicit cancellation/postponement/performed status and acknowledgements? The preprinted template signatures do not answer this.
3. How are S2/postponement and a later confirmed S3 retained without erasing history or double-counting procedures? Who approves/reconciles resource conflicts and sends/acknowledges the latest requirement to CSSD? What evidence proves performance separately?
4. Where are actual current consent/clinical readiness and team/resource acceptance documented, and by whom? No approval can be inferred from a PAC cell, named anaesthetist or template signature. Clinical/safety decisions remain with the responsible team.
5. What unit and identity distinguish a set type, particular pack, instrument count, batch/cycle/release, stock issue and asset/device? Which actual blanks bind these references to the case/requirement without assuming serialisation or a universal patient-to-cycle key?
6. Which exact record/authority covers unused return following postponement, compared with the source's used-set collection pathway? Who verifies an unsigned 11-item return against the expected 12 and what attributable receipt/decision closes it? A contents amendment or recall approval is not automatically discrepancy authority.
7. If a replacement pack is issued, how are original F-P02/issue/return and replacement F-P03/release/issue/receipt retained separately? Who authorises substitution and prevents a new acceptance or aggregate total from silently closing the old item/acknowledgement gap?
8. Which duties confer access to the necessary schedule or custody information, and what patient/clinical detail is actually appropriate for each recipient? Which correction/retention/audit policy applies? Process distribution lists alone do not establish this.
9. Before any separately authorised paperwork-reading AI comparison, what minimum inputs/environment are permitted, who checks source-linked omissions/attribution, and what baseline denominator includes total human review/correction effort? No live record processing, automated acceptance or clinical interpretation is established.

First administrative tranche closes only at documentary/visual-blank evidence level. Missing specimens, current issue, individual decisions and real reconciled cases remain open.

<a id="surgical-care-extension-questions"></a>

## Surgical care extension questions

[Owning candidate gaps and later questions](surgery-anaesthesia-recovery-candidates.md#reuse-existing-entities-and-later-questions) cover current edition, actual list/arrival/role records, session/procedure grouping, separate authorship/consent, item/specimen custody, recovery acceptance and charge-source links. No outreach started.

[Sign-out trace questions](sign-out-checklist-trace.md#ordinary-documentary-controls-and-review-boundary) retain local marking/association/attribution, separate authenticated note and bill authority, and missing lab/maintenance/recovery receipt/task evidence. No outreach started.
