# Nic opd output trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="nic-generated-opd-record-references-reprint-and-later-attendance"></a>

# NIC generated OPD record: references, reprint and later attendance

**18 November 2026 - accepted at software-manual/static-screen/date/site and fictional-history limits.** The [NIC candidates](nic-registration-queue-candidates.md) are approved at their software-manual/static-screen/date/site limits. This owns R PDF8's visible generated OPD-record preview, immediate selection context and one fictional returning-person history. Product/customer remains open; all **37 hypotheses remain U**. Public research/local prose only: no actual registration/reprint, patient/queue/status lookup, login, OTP, QR/barcode decoding, contact, submission, clinical/financial/legal decision, code/schema/implementation, commit or push. No screenshot names, identifiers, contact values, user details, portraits, barcode or QR contents transcribed/retained in research.

<a id="source-version-and-complete-page-inspection"></a>

## Source version and complete-page inspection

**R:** NIC/e-Hospital & ORS Division, [Patient Registration manual with National Health ID](https://ehospital.gov.in/ehospitalsso/resources/pdf/Patient%20Registration%20UM.pdf#page=8). Re-retrieved18 November2026: **11 pages, 2,875,550 bytes**, SHA-256 `bca2f6db0a6c601367b42745d608ee6ff83214f88118d66a63dc486c9e3773e7`, matching the inventory. Full **PDF8–10** rendered and visually rechecked. These are PDF locators. Existing [source/version and Q/C boundaries](nic-registration-queue-candidates.md#one-publisher-separate-documentary-artifacts) retain December2020 production metadata, no verified release/effective date, demo-site screenshots and separate undated ABHA queue material. Current deployment, SDMH adoption and present acceptance remain unverified.

PDF8 contains two screenshots: upper registration-input continuation/department-clinic card, prose about selection/Save/output, then a lower print-preview screenshot. This is **generated output containing demonstration entries**, not a blank input form or an issued patient record. The lower screenshot shows only part of the output: clinical-writing space reaches the bottom of the viewport and is cut off. No unseen continuation, signature/footer or complete printed layout is inferred. Source labels below are retained; sample contents are omitted.

<a id="observed-output-fields-in-visual-groups"></a>

## Observed output fields in visual groups

Reading order is by visible panels, then columns within a panel. A label does not establish mandatory input, trusted identity, correct source association or a completed event.

| Visible position / source label | Observed meaning and limit |
|---|---|
| Preview controls: **PRINT**, **CLOSE** | Available output-window actions. Not evidence of execution, printer success, physical collection or a duplicate-document audit. These controls are outside the clinical record. |
| Header: **eHOSPITAL DEMO HOSPITAL**; **OUT PATIENT RECORD** | Demonstration facility heading and outpatient-record purpose; logo, bilingual institution line and printed site/address text also appear. They do not identify a verified operational issuing site or SDMH. No sample address copied or inferred to govern another facility. Publisher NIC and displayed facility issuer are different roles. |
| Header right: **UHID**, **EHR ID**, each beneath a barcode | Two separately labelled local references. No source-proven expansion, unique-key rule, per-person/per-attendance persistence, generation algorithm or equality with other institutions' references is established. Barcode contents not read. |
| Header left: **CONSULTING ROOM NO**, **CLINIC**, **TOKEN NO**, **DAYS** | Proposed destination/clinic and clinic-token/day information on this output. Room, clinic, department, unit and token are not assumed interchangeable. Days printed here do not establish actual doctor's availability, attendance date, a live called position or current roster. |
| Body left, upper: **Name**, **Department**, **Dept No.**, **Date of Registration**, **Unit** | Person description, service grouping, an additional departmental reference and registration date/time. Dept No. is preserved as labelled, not renamed a universal attendance ID. Display uses day-month-year and a12-hour time with AM/PM; no timezone is printed. Registration time is not automatically queue entry, arrival, print, assessment or consultation start. |
| Body left, lower: **Age**, **Billing Type**, **Mobile No.**, **Address** | Age is rendered with year/month/day markers; no separate DOB field is visible in this output portion. Precision does not prove exact known birth date. Billing category is not cover/credit approval; contact may belong to patient/attendant/another person, whose source/authority is not established here. |
| Body right, upper: QR image; **National Health ID** | A separate national-identity reference line appears near the QR image. R's prose says the generated QR matches the Health-ID card; contents were not decoded or verified. Preserve older source terminology, without silently certifying later ABHA semantics or a local-person match. No Q queue reference is printed as such. |
| Body right, lower: **Fees**, **Sex**, **S/O** fragment, **Patient Type**, **Prepared By** | A currency-denominated fee display, demographic/relationship fragment, administrative type and preparer attribution. No complete guardian/attendant field is invented from S/O. No bill/receipt/transaction reference, payment mode or collected/paid attestation is visible. Prepared By does not identify the treating doctor, their acceptance or authorized clinical sign-off. |
| Clinical-writing area: **Date and Time of initial assessment**, **Clinical History**, **Examination Findings**, **Investigation**, **Diagnosis** | Visible labels with writing space, not completed clinical content. Assessment time has its own prompt, separate from registration time. Diagnosis label is near the clipped lower boundary; full remainder is not visible. No actual assessment, investigation order, clinical review, treatment, author/signature or outcome follows from empty space. |

<a id="selection-search-and-reprint-context"></a>

## Selection, search and reprint context

On **R8 upper screenshot**, SOURCE `Patient Visit Information (PV)` is the registration/attendance context. Department dropdown, clinic/location card, doctor-availability message, new/repeat/total counts and Save are visible. Prose describes department then clinic selection and output generation. Counts and a demo message establish neither actual capacity nor consultation completion. This trace does not recreate demographics or the earlier Health-ID/OTP workflow.

**R9** search criteria and result rows associate local/person references with department, clinic, SOURCE `Visit Date` and `Visit Type` in outpatient-attendance context. **R10** row action menu prints **Re-visit**, **Duplicate**, **Print Barcode**, **Create/Link Health ID**; prose calls the duplicate option **Duplicate Slip**. Those are distinct offered actions, not equivalent completed events. Selecting an existing row is not a verified same-person decision, and duplication is not a duplicate-person merge. A successful reprint's content, retained registration time, new print timestamp, revision marking, fee and audit behaviour are not shown. R8 is the generation example; it is not an inspected result of choosing Duplicate or Re-visit.

<a id="field-and-responsibility-mappings"></a>

## Field and responsibility mappings

These are evidence relationships, not a schema, mandatory validation design or universal NIC reference contract.

| From → next use | What the output could carry | Separate evidence still required |
|---|---|---|
| Registration user/selected record → output | Issuer, person/local references, department/clinic/unit/room, registration time and preparer context. R describes user actions, not a universal counter-role delegation. | Correct-person verification, authorized creation/selection, exact source association and successful persisted record. Equality of names/mobile/Health-ID values does not establish these. |
| Output preview → patient/collector or next desk | A selected version could convey the destination and references for onward retrieval. | Print event/result, copy identity/version, authorized collector, delivery/collection time and acknowledgement. A Print button or later request for a copy proves none. |
| Output → doctor/clinical note | Administrative context plus clinical-writing space could accompany the patient. Reuse [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md). | Correct document received, named accepted doctor/work, actual consultation/assessment/review and attributable clinical entry/sign-off. Prepared By and registration time do not fill this bridge. |
| Fee display → billing/cashier | Category/fee context for comparison with [bill](../../finance/self-pay/entities/bill.md) and [payment](../../finance/self-pay/entities/payment.md). | Applicable tariff/charge, billed/collected/paid amount, receipt, bank evidence and allocation. No source/sample amount copied or money calculated. |
| Retrieved original output → duplicate copy versus later attendance | The selected original's issuer/reference/time/version can be preserved independently of a later attendance record. | What Duplicate actually reproduces, current person association and which references persist/change on another attendance. Do not invent a numbering rule to fill this gap. |

**Q remains separate.** Its [static queue/display evidence](nic-registration-queue-candidates.md#supported-route-and-candidate-distinctions) shows an assisted **registration** queue, with/without ABHA, confirmations and counter/token display. It supplies no proven equivalence between Q's queue number/display token and R's clinic token/UHID/EHR ID/Dept No., no shared edition/site, and no doctor receiving queue. No live endpoint or app invoked in this trace. The [SDMH counter/confirmation/queue gap](field-mappings.md#cross-record-mapping) remains local even though R adds the missing type of administrative output.

<a id="one-fictional-returning-person-history"></a>

## One fictional returning-person history

**All handles/dates and associations below are invented supporting premises, not source sample data or observed NIC behaviour.** No person name, address, contact, actual identifier, medical content or monetary value is used. `FIC-*` handles identify narrative evidence, not an algorithm or prescribed identifier format.

A fictional hospital's **FIC-ASSOC** staff-checked association note explicitly links one fictional person to a single fictional local-UHID value across two independently recorded attendances. The value is not reproduced. This is the sole supporting premise for same-person/same-local-UHID association; no match is inferred from a name/mobile/ABHA. The note is additional fiction, not a field or workflow found in R. It does not supply doctor receipt, payment or global identity continuity.

| Fictional history and retained evidence | What it supports / what it leaves open |
|---|---|
| **10 November2026, original attendance A:** FIC-A-RECORD and original generated output **FIC-A-OUT-v1**. Mock source explicitly records original registration at09:10 India time, issuer/site and selected clinic. Local reference associations are attributable to that original record; their values are omitted. | One stipulated original registration/output, not a verified consultation. Timezone comes from the supporting mock, not R's date display. Original output/version/reference association remains preserved. No actual print, collection, payment, doctor's acceptance or clinical entry stipulated. |
| **14 November2026, returning for an old copy:** FIC-COPY-REQUEST identifies attendance A and its original outputv1. Staff's **FIC-RETRIEVAL** note stipulates successful retrieval of that same saved record. **FIC-REPRINT-RESULT** separately stipulates production of another copy of the unchanged A-v1 content, preserving its original registration time and references. | This is retrieval/reproduction of the10 November output, not evidence of a new14 November OPD registration, consultation or clinical note. The mock result distinguishes print production from collection; no person/next-desk receipt is stipulated. Its separate request/reprint dates do not overwrite A's registration date. The manual does not guarantee this unchanged-content behaviour; the mock does. |
| **18 November2026, later attendance B:** independently recorded **FIC-B-RECORD** and **FIC-B-OUT-v1**, with a mock registration time10:20 India time and its own selected clinic/attendance context. FIC-ASSOC explicitly supplies the same-person/same-local-UHID association to A. | B exists because a separate mock registration record is stipulated, not because someone retrieved/reprinted A. B's department/clinic-token/local-output references must be read from B's own record. No change/persistence rule or numeric values for EHR ID, Dept No., clinic token or national ID are stipulated. Do not transplant A's fields or assume exact R8 layout for B. |
| **Later comparison:** preserve A-RECORD/A-OUT-v1, copy request/retrieval/reprint evidence and B-RECORD/B-OUT-v1 independently; FIC-ASSOC explains their limited person linkage. | None is a replacement clinical version or correction to A. Q queue entries are not invented/linked. No output receipt, counter payment/acceptance, consultation start, review or accepted pending owner is established for either attendance. |

This exercise separates **event identity** from merely different filenames or dates on print requests. A new supporting record establishes B in the fiction; reprinting A does not. A local implementation could have other reference/reprint rules, but R does not resolve them here. No automatic same-person match, record merge, new-attendance creation or printed-copy amendment is recommended or performed.

<a id="ordinary-checks-and-review-boundary"></a>

## Ordinary checks and review boundary

First compare selected issuer/site, source row and record association, original registration time, output/version and the request's intended purpose. Preserve original content and attributable retrieval/reprint history; ask what specific record establishes a later attendance rather than relabelling a copy. Check destination/token meaning, delivery/receipt, actual doctor/work acceptance and financial evidence independently. These are ordinary document/history checks; no new AI idea or processing authority is supplied.

Reuse [patient](entities/patient.md), [reception request/arrival/handoff](entities/request-arrival-and-handoff.md), [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [bill](../../finance/self-pay/entities/bill.md), [payment](../../finance/self-pay/entities/payment.md) and [ABDM identity/authority](../../../platform/records/abdm-identity-registry-and-sharing-candidates.md). No duplicate entity definitions. Current reference persistence, reprint audit, collected output, accepted counter/doctor handover and present version/adoption remain unresolved. Accepted with those limits; no further NIC artifact or hunt begun.

<a id="visual-reference-history-and-navigation-validation"></a>

## Visual reference history and navigation validation

**184 Markdown files / 3,328 local links / 0 errors**. Reception/entity/source/tracker/current-review routes resolve through grouped fields, mappings and original/reprint/later-attendance history, with return links to existing homes. Same original hash; complete R8–10 visually rechecked, including output clipping, grouped fields, menu/prose difference and reference/time/fee/preparer limits. Fictional original/reprint/later-attendance sources checked for attribution and date order. No personal/sample values, QR/barcode contents, screenshots or executable requests retained in research. All37 U unchanged.
