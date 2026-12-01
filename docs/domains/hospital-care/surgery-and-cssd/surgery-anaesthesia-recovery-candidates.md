# Surgery anaesthesia recovery candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="surgery-anaesthesia-and-recovery-administrative-candidates"></a>

# Surgery anaesthesia and recovery administrative candidates

**18 November 2026 — candidate inventory approved at its stated source/date/legibility limits.** This extends the existing [OT scheduling/CSSD area](README.md), using one named institution: VMMC & Safdarjung Hospital, New Delhi. No new external comparator was retained. The earlier [Saideep booking trace](ot-register-trace.md) remains a separate institution/edition, not an upstream record in a verified Safdarjung case. The preceding [general-nursing transfer-checklist tranche](../icu/transfer-checklist-trace.md) is accepted at its general-nursing/adult-ICU/source-date limits. First customer/product remains open; all **37 task hypotheses remain U**.

This owns the approved documentary candidate inventory; the later bounded trace is linked below. No actual patient/chart/identifier, contact, submission, clinical/legal decision, implementation, commit or push. Clinical content is identified only as source-record context, without care instructions, thresholds or readiness decisions.

<a id="original-source-edition-and-inspection"></a>

## Original source edition and inspection

**S — Safdarjung SOP on surgical care of patients.** The [official manual listing](https://vmmc-sjh.mohfw.gov.in/manual-sop-guidelines-and-policy-documents), inspected 18 November 2026, lists the surgical SOP dated 1 March 2023. The [original institutional PDF](https://vmmc-sjh.mohfw.gov.in/sites/default/files/SOP%20on%20Srugical%20of%20Patintes.pdf) has **14 PDF/printed pages**, all rendered and visually inspected. Footer identity **E/NABH/SJH/SOP/07**, **Version02, Revision00**, effective **1 March 2023**, controlled document. The cover abbreviates the identifier. Retrieval: **315,012 bytes**, SHA-256 `b243466f6604793a3083a9814b5b1f71444d3524f3632cf612d3c57b7dfd4f13`.

Cover p1 credits preparation to Quality Cell/Dr Vibha Uppal, review to Dr Neeraj K Gupta (Sr CMO SAG) and Dr Shilpee Kumar (OIC Quality Cell), and approval to Dr B L Sherwal, Medical Superintendent, with a signed approval block. Distribution names Quality Cell, Medical Superintendent, operation theatres, surgical wards and minor OTs. No separately printed preparation/review/approval date was established; the effective date is not a separately verified approval/issue date. Document approval is distinct from a particular patient's consent, case authorization, staff privileges or accepted assignment. Public availability does not establish current internal access or a current controlled copy.

**Currentness hold:** p10 §9 states one-year validity from issue. A separate issue date or subsequent renewal was not established; the effective date is in 2023. The listing's availability and November 2026 footer do not renew the SOP. Findings describe this published edition, not a verified operative 2026 policy.

**Actual blank:** Annexure A, **PDF/printed p11**, is an institutional Surgical Safety Checklist incorporated into this SOP. It contains three phase columns. Lower text in the first two columns is obscured/overlapped by the document footer; unreadable content remains unknown and must not be reconstructed from a generic WHO template. No separate patient/case identifier-entry header, date/time or named participant/signature block is visible. Identity-confirmation prompts are not evidence of identifier textboxes or attributable completed checks. Annexures B/C, pp12–14, concern document amendments and staff training; their dates/signatures must not be imported into patient records.

<a id="documentary-route-and-manageable-candidates"></a>

## Documentary route and manageable candidates

S p2 covers preoperative, operative and postoperative surgery, with surgeons, anaesthesiologists, nurses and paramedical staff. Its administrative sequence links a ward-supplied list to OT coordination, documented assessment/consent, escorted case-sheet handoff, a phased checklist, separate surgeon/anaesthesia documentation and onward recovery/ward care. This prescribed sequence proves no actual arrival, completion, receipt or accepted pending task.

| Candidate record or handoff | Observed source and actor | Boundary or missing artifact |
|---|---|---|
| Planned list, booking and actual OT arrival | S p3: OT in-charge prepares a list with surgeons using ward lists. P7 describes a ward nurse accompanying the patient and case sheet, followed by OT-nurse takeover. | No actual list/booking blank, confirmation, changed-list version, postponement/cancellation notice or arrival timestamp enclosed. A listed patient is not a patient brought to OT. Earlier Saideep confirmation/rescheduling prompts remain separate evidence. |
| Patient, procedure, site and source identity | S p4 specifies name and MRD number for identity and assigns preoperative checklist verification to Pre-OP/OT in-charge. P11 contains phase-specific identity/site/procedure confirmation. | No actual local patient/admission/OT-case cross-reference layout, laterality convention or source-document version established. A verbal confirmation prompt cannot populate patient or procedure identity. |
| Assessment record and consent authority | S pp3–4 assigns documented preoperative assessment to the operating surgeon or credentialed team doctor; surgeon/team doctor obtains surgery consent. P7 distinguishes general admission consent. Changed operative plans/consent documentation occur in p4 context. | Assessment authorship, organizational privileges and patient/representative consent are different authorities. No actual assessment, consent or amended-consent blank enclosed; no authority/fitness conclusion inferred. |
| Team assignment and accepted roles | S pp2–4 names professional roles/credential context; p11 includes team introductions and phase-specific surgeon, anaesthesia-professional and nurse participation. | No named surgeon/assistant/anaesthetist/nurse/technician roster, accepted assignment, attendance log, substitution approval or current privilege record inspected. Introduction is not a recorded assignment/signature. |
| Three-phase checklist | S p8 identifies checks before anaesthesia, incision and departure from the operating room; p11 provides the actual three-column blank. | Phase assertions stay separate from completion evidence. The lower first/second columns are partly unreadable; marking conventions and clocks are unverified. The readable departure column is the next-artifact candidate below. |
| Surgical session and multiple procedures | S p8 discusses complex surgery involving doctors from different specialties; p11 refers to recording a procedure name. | Neither establishes a session identifier or one-to-one session/procedure relation. One session may include multiple procedures/components; their grouping, sequence, attribution and document links need evidence. No database cardinality is inferred. |
| Surgeon-authored operative record | S p4 calls for postoperative notes containing the performed procedure, postoperative diagnosis, plan and patient status, before transfer out of recovery; p8 also names a brief operative note before ward transfer. | No actual operative-note blank or completed record enclosed. Preserve each timing statement without silently choosing one. A planned procedure and the checklist assertion do not replace an attributable performed record. |
| Anaesthesia record | S p8 assigns anaesthesia-event/procedure documentation and follow-up through recovery/surgical ICU/ward to the anaesthesiologist. | No anaesthesia-chart blank, event clock, author/signoff layout or linked record/version enclosed. Surgeon notes and anaesthesia records remain separate authored evidence. |
| Implants, consumables and reusable counts | P11 departure checks address instrument/sponge/needle counts and equipment concerns; nursing checks appear in the middle column. | No implant lot/serial, consumable issue/use/wastage, patient charge source or CSSD pack-release link established. A count assertion is not stock consumption, implant traceability, accepted sterilization release or a supplier invoice. |
| Specimen identity and lab handoff | P11 departure column includes specimen labelling with patient name. | No specimen-specific identifier, site/container/requisition layout, laboratory accession or accepted lab receipt enclosed. A label assertion is not custody transfer or a result. |
| Recovery handover and onward destination | S p7 assigns OT staff responsibility until departure from recovery; p8 names continuing anaesthesia documentation and ward-transfer notes. P11 includes multidisciplinary recovery-concern review. | No actual recovery receiving chart, receiving clinician/nurse signature, arrival/acceptance time or accepted ward/ICU destination/bed. Reviewing concerns does not prove receipt or acceptance of resulting tasks. The earlier nursing packet checklist is separately dated context, not verified adoption here. |
| Performed documentation and bill source | S names operative and anaesthesia records but the inspected material provides no case-level bill-source blank or charge-posting authority. | No verified procedure-to-charge/package/component link, implant/consumable billing reconciliation, payer authorization or reversal record. Performance documentation is not automatic bill posting; multiple procedures/components may belong to one session. |

Elective/routine and emergency surgery are named in S; the inspected source does not establish a complete distinct day-care pathway, admission classification or variant-specific administrative blanks. Minor-OT distribution is not evidence that every record applies identically to every procedure/site. No throughput, delay, error, safety effect, cost or paid demand is measured here.

<a id="reuse-existing-entities-and-later-questions"></a>

## Reuse existing entities and later questions

Keep [slot/set/return](entities/slot-set-and-return.md), [patient](../../patient-access/registration/entities/patient.md), [admission/bed allocation](../admission/entities/ipd-admission-and-bed-allocation.md), [staff credentials](../../organisation/facilities/entities/doctor-credentials.md) and [ward receipt/assignment/pending work](../nursing/entities/ward-receipt-assignment-and-pending-work.md). Record custody belongs with [release/authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md); items with [stock request/issue](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md); specimens with [laboratory specimen/rejection](../../diagnostics/laboratory/entities/specimen-and-rejection.md); billing with [bill](../../finance/self-pay/entities/bill.md). Onward movement reuses [summary/departure/bed readiness](../discharge/entities/summary-departure-and-bed-readiness.md) and the [accepted transfer-checklist trace](../icu/transfer-checklist-trace.md). No duplicate entity or joined cross-institution case is created.

Later local questions: current approved source/blank; list-change authority and acknowledgements; patient/admission/session/procedure references; actual arrival and accepted team assignment; role-specific author/signoff scope; consent/source-version linkage; multi-procedure/component grouping; implant/consumable/specimen references; recovery receiver and destination acceptance; independent transfer/task/bed-readiness evidence; bill-source approval/reconciliation. These are unresolved research questions, not a requested contact, operating checklist or proposed automation. No new AI hypothesis is added.

<a id="one-recommended-actual-next-artifact"></a>

## One recommended actual next artifact

**Select S Annexure A, PDF/printed p11, the readable right-hand SIGN OUT column**, retaining the entire three-phase page as context. Its administrative candidates concern confirmation of recorded procedure name, counts, specimen labelling, equipment issues and review of recovery concerns. These can support a later bounded documentary trace while keeping assertion, attributed authored record, physical receipt, task acceptance and bill source separate.

The [owning sign-out trace](sign-out-checklist-trace.md) is accepted with its source/legibility limits: five topics, attribution/reference gaps and one fictional booking/performed-note query. Sign-in/time-out remain context with lower-text gaps; no reconstruction or borrowed signatures. Elapsed-validity and source-render limits remain explicit; no further source hunt begun.

<a id="candidate-stage-validation"></a>

## Candidate-stage validation

All 14 source pages were visually inspected, including the full p11 page and higher-resolution confirmation of its footer overlap. Checked **173 Markdown files / 3,003 local links / 0 errors**; all **37 U** assessments unchanged. This verifies documentary navigation and source presentation, not current adoption, clinical performance, receipt, billing or effect. Owned temporary originals/renders/scripts were removed after validation.

<a id="recovery-to-receiving-unit-bounded-discovery--18november2026"></a>

## Recovery-to-receiving-unit bounded discovery -18November2026

A recovery departure and a receiving nurse's signature would document different events. Neither alone proves consultant review or accepted ownership of every pending instruction. **Five targeted searches completed; no verified Indian hospital recovery/receiving blank obtained in this bound.** **Five-search outcome approved at its no-verified-blank/source-inspection limits.** This is a candidate/search-outcome checkpoint, not a detailed trace, new clinical protocol or reconstructed matched patient chain. The connected research checkpoint is approved at saved-evidence/navigation limits.

<a id="search-bound-and-actual-inspection"></a>

### Search bound and actual inspection

Queries, in order:

1. `site:vmmc-sjh.mohfw.gov.in recovery nursing manual post operative handover form pdf`
2. `site:rmlh.nic.in postoperative recovery room handover form pdf`
3. `site:aiims.edu "recovery" "handover" form pdf`
4. `hospital India "recovery room" "form" "IP No" pdf`
5. `hospital "post anaesthesia" "receiving" "nurse" form India pdf`

| Primary lead / result | What was actually inspected; limit |
|---|---|
| [Safdarjung official nursing-manual listing](https://vmmc-sjh.mohfw.gov.in/document-no-enabhsjh-01-05-dated-28122021-nursing-procedure-manual) and [original198-page Nursing Procedure Manual](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf) | Original re-downloaded18November2026,4,689,594bytes; SHA256 `25c75fcd0451aedca1830cb20b2a28082a90797fba22cd95b1131ea77af6c72d`. All-page extraction yielded no text: **image-only extraction failure is not proof of absent forms**. Complete PDF5–8 visually checked (control and contents, printed1–3 at PDF6–8); terminal PDF185–198 reviewed as a rendered overview to identify form types, not a detailed legibility/field audit. Shown forms include general assessment/reassessment, medication, progress notes and intake/output; no dedicated recovery/OT-to-receiving blank identified there. No whole-manual visual search claimed. Existing [N source/version](../icu/README.md#primary-originals-editions-approval-and-scope) retains28Dec2021 creation/30Dec2021 approval and empty implementation date. Annual review language does not verify current controlled copy. |
| [Jubilee Mission Medical College & Research Institute electronic nursing manual](https://update.jmmcri.org/eNPM/Mob/), index **NM1108a**, displayed pre/postoperative section | Primary institutional-host text obtained through web reader and normal HTML download. Header labels JMMCRI/NABH/DM/2, Issue2/Rev1,1January2026; webpage's repeated page/header numbering is not a verified PDF pagination contract. Index places the section at displayed p90. Relevant text names OT→recovery→ICU/ward→home stages, but **no corresponding recovery/receiving blank identified in bounded text inspection**. Not visually inspected as an executed/blank chart; no field inventory or clinical content adopted. No employment/clinical authority, current controlled implementation or completed handoff inferred. |
| Other indexed results | Safdarjung/RML-hosted DGHS2025 manual results were general procedure leads, not obtained recovery blanks in this pass. Third-party copies/excerpts and foreign forms were excluded without opening/adopting their content as Indian operating evidence. No populated records or generic foreign template used. |

No new hospital family with a verified blank was selected. The Jubilee text is a **follow-up lead only**, not a decorative comparator or a replacement for missing forms. Saved2023 Safdarjung surgical SOP/sign-out and general transfer checklist were not reread/promoted as new recovery fields; their validity and general-versus-specialty limits remain in their owning studies.2021/2023/2025/2026 documents do not form one adopted protocol.

<a id="positive-candidate-distinctions-and-exact-missing-joins"></a>

### Positive candidate distinctions and exact missing joins

**New observed recovery/receiving fields: none.** Source-mentioned stages/records must remain distinct from inspected blanks. Existing sign-out/general nursing fields retain their existing homes; they are not recast as recovery arrival/discharge/receipt fields.

| Administrative join to investigate | Exact gap retained; not an invented field list |
|---|---|
| Patient/stay/OT case → performed/anaesthesia record | No new source demonstrates which patient/IPD/OT references link the same performed procedure, anaesthesia record/version and recovery record. A planned slot or procedure-name prompt is insufficient; reuse [slot/set/performed context](entities/slot-set-and-return.md). |
| OT sender → recovery arrival → onward destination/actual reception | No verified recovery or receiving layout establishes sending/receiving attribution, actual arrival/departure versus entry time, intended ward/ICU versus actual reception, or patient-level accepted assignment. Reuse [ward receipt/assignment](../nursing/entities/ward-receipt-assignment-and-pending-work.md) and [ICU transfer inventory](../icu/README.md); no receiving signature reinterpreted as consultant review. |
| Packet/items/pending work → accepted receiver | No recovery blank joins document/version handover, equipment/lines, specimen custody, consumable/stock movement, unresolved instruction/result and named accepted next task. Reuse [specimen](../../diagnostics/laboratory/entities/specimen-and-rejection.md), [equipment readiness](../../support-operations/equipment/entities/asset-service-and-readiness.md), [stock](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md) and [record custody](../../../platform/records/entities/release-authority-custody-and-hold.md). No item fields, clinical values or consumable charge invented. |
| Role/current access → correction/exception/accepted ownership | No local permissions, named competent assignment, original/amended handover history, delayed destination acceptance or unreceived-packet resolution obtained. Document-control approval is not staff privilege or case review. Ordinary identity/reference/version checks, attributable receipt, task-specific acceptance and retained exceptions precede any automation question; current documentation use remains unverified. |

All clinical labels remain source context only; no thresholds, scores/interpretation, fitness, recovery/discharge/treatment or transport decision. No new AI assessment: all37 hypotheses stay U. No current workload, actual documentation quality, error rate, software adoption, measured benefit or local authority validated.

<a id="exact-outcome-and-one-follow-up-lead"></a>

### Exact outcome and one follow-up lead

**Stop after five searches.** No detailed field trace/example, sixth search or extended hospital hunt. One specific future lead is the institution's [NM1108a pre/postoperative section](https://update.jmmcri.org/eNPM/Mob/#NM1108a): determine whether a separately issued corresponding recovery/receiving chart is publicly linked and obtainable, with its own version and site applicability. No such blank was claimed to exist; at that five-search checkpoint the follow-up had not begun. Its later authorized bounded result is recorded below; no contact was requested. If none is obtainable, the layout/receiving gap remains open rather than filled from procedure or marketing.

Return this bounded candidate/search outcome for review. [OT home](README.md) · [entity index](../../catalogue.md) · [source register](../../../research/sources.md) · [single current review](../../../research/coverage-review.md). No real records/identifiers, clinical/operational action, contact/login, implementation/schema/code/migration, commit or push.

**194 Markdown files /3,569 local links /0errors; all37 U unchanged.** Area/entity/source/current-review/return links and precise saved-versus-new source locators checked. Source inspection is explicitly bounded; no recovery blank or matched patient chain established.

<a id="jmmcri-same-manual-follow-up--18november2026"></a>

### JMMCRI same-manual follow-up -18November2026

**Approved at inspected-section/link/no-obtained-blank limits.** No public recovery/receiving blank linked or obtained through this bounded follow-up. No new web searches, other hospital sources, site crawl or further procedure-only trace. Three relevant views/sections within **one public HTML manual** were checked—below the five-linked-artifact ceiling; no separately downloaded record artifact was found.

- **Exact section:** [NM1108a](https://update.jmmcri.org/eNPM/Mob/#NM1108a) is an internal named anchor; selecting its index link visibly reaches the pre/postoperative-care heading. The index identifies this section at displayed p90. It is narrative/procedure content, not a recovery chart. The manual index and relevant section links did not expose a separate recovery, receiving or record/form index/download. Link inspection stayed within this manual; no guessed endpoint/directory or portal was used.
- **Edition versus record:** the displayed manual header is **JMMCRI/NABH/DM/2, Issue2, Rev1,1January2026**, with a repeated page20of265 heading. These are displayed manual particulars, not a verified controlled implementation date, physical-PDF page contract or version for an actual recovery/receiving record. No such record was obtained, so its version remains unknown.
- **Same-manual receiving/transfer check:** index link **NM1801a** names the patient-transfer/mode-of-transportation section at displayed p160. Its named anchor is placed in a paragraph containing the neonatal-resuscitation heading **NM1703a**; the transfer-procedure heading/body appears separately later in the same HTML. Do not treat a fragment URL alone as proof of the correct section or an exact record locator. This was a locator check, not a new neonatal/transfer study; no clinical content or procedure steps mapped.

Initial web-reader open timed out; normal verified-TLS HTML download and public browser inspection succeeded. No authentication, employee/patient records, populated clinical data, TLS bypass or external action. The narrow conclusion is about the **inspected links/sections**, not proof the hospital has no internal recovery forms or that the entire website lacks a public copy.

**No new observed record fields or candidate blank to promote.** Patient/stay/OT and performed/anaesthesia references; actual recovery arrival/departure versus entry times; intended destination/actual reception; sender/receiver attribution; document/item/specimen/consumable/pending-task handover and accepted unresolved ownership all remain absent as a verified recovery-layout join. No consultant review, task acceptance, current role/access authority or completed patient chain follows from a procedure heading, nurse signature concept or manual date. Existing source/currentness/clinical-score restrictions remain unchanged; no fictional completed handoff added. All37 hypotheses remain U, with no new AI claim.

**Possible next evidence direction, recommendation only:** an original empirical **Indian OT/PACU-to-ward/ICU handover-quality or burden study** that states setting/period, participants and handover denominator, data-collection method, omission/clarification definitions, interruptions and measured handover/correction effort. Separate documented omissions from actual unaccepted work, staff-reported burden from observed time, and before/after association from causal effect; preserve missing endpoints rather than assume harm or savings. Problem frequency and correction effort are now larger gaps than repeating known procedures. No study selected, searched or read in this follow-up; no clinical or AI effectiveness claim.

This closes the authorized same-manual public-source check. JMMCRI lead closed: do not retry the exhausted NM1108a lead. Existing source/procedure/receiver gaps stay open pending reviewer direction. **194 Markdown files /3,570 local links /0errors; all37 U unchanged.** Owning/index/source/current-review/return routes checked. No new summary file, trace or operational action.

<a id="empirical-indian-perioperative-handover-candidate--18november2026"></a>

### Empirical Indian perioperative handover candidate -18November2026

**Screening approved after194-file/3,577-link/0-error navigation check**, at single-study/affiliation-not-confirmed-study-hospital/unknown-recruitment-period/design-wording limits. Classification: **Indian-affiliated; actual study hospital/recruitment setting unconfirmed**, not verified Indian-site prevalence. Reviewer selected **E1 only**: Dubey/Santha2024, [original PMC11556491](https://pmc.ncbi.nlm.nih.gov/articles/PMC11556491/), DOI10.4103/aam.aam_47_24. One original full-text pre/post study with internal observed baseline, not two independent studies; no separate eligible Indian baseline full text obtained.

Four-query screening history:

1. `India postoperative handover observational study PACU checklist communication anaesthesia full text`
2. `Indian hospital perioperative handover checklist intervention observational study omissions time PMC`
3. `India hospital anaesthesia handover prospective observational baseline information transfer omissions full text study`
4. `"handover" "India" "postoperative" "observational" -site:scribd.com -site:studocu.com -site:pubmed.ncbi.nlm.nih.gov -site:pmc.ncbi.nlm.nih.gov`

PGIMER LIVES2025 and Shree Krishna conference synopses were not promoted to full-methods baseline candidates; KMC poster not a second study, foreign/review/unrelated shift material not padding. JMMCRI lead remains approved/closed without retry. No further search or recovery-blank chase.

[One substantive E1 methods/all-five-table review](measured-perioperative-handover-evidence.md) now owns precise measures, selected administrative results/arithmetic and inference holds; accepted after wording corrections. It is not a routine receiving-form trace, local practice/AI validation or a pooled comparison. All37 U unchanged. No new source/field/entity definition, clinical action, implementation or shipping.
