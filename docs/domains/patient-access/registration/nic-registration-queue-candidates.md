# Nic registration queue candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="nic-counter-registration-registration-queue-and-doctor-handover-candidates"></a>

# NIC counter registration, registration queue and doctor-handover candidates

**18 November 2026 - candidates approved at software-manual/static-screen/date/site limits.** This extends existing [patient](entities/patient.md), [request/arrival/handoff](entities/request-arrival-and-handoff.md) and [OPD consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md) research. The connected operations synthesis is accepted, with its planned-admission/emergency distinction and Indian terminology corrected in the existing map. Product/customer remains open; all **37 hypotheses remain U**.

Public manuals/static images only. No installation, login, patient/queue/status lookup, QR decoding/scanning, OTP, backend invocation, registration, input/submission, contact, operational/legal/clinical decision, code/schema/implementation, commit or push. Source screenshots were inspected temporarily; no names, identifiers, contact values, credentials, patient images or QR/barcode contents transcribed or retained here. The selected output trace is linked below; source/sample values remain excluded.

<a id="one-publisher-separate-documentary-artifacts"></a>

## One publisher, separate documentary artifacts

Retrieved18 November2026. **NIC/e-Hospital** is the coherent main set; no Rajasthan or other publisher comparator added. These document supported software screens/processes, not observed use at SDMH or every Indian clinic.

| Key / primary source | Edition, applicability and inspected locators |
|---|---|
| R - [NIC Patient Registration manual](https://ehospital.gov.in/ehospitalsso/resources/pdf/Patient%20Registration%20UM.pdf) | Cover: e-Hospital User Manual, Patient Registration, **With National Health ID**, NIC e-Hospital & ORS Division.11 PDF pages, **2,875,550 bytes**, SHA-256 `bca2f6db0a6c601367b42745d608ee6ff83214f88118d66a63dc486c9e3773e7`. Metadata creation/modification17 December2020; production metadata is not verified approval/effective date. No numbered release/current-version statement established. Demo-hospital screenshots, not a proven operational site. PDF1,4–5,7–11 fully rendered/visually checked; extracted prose of all11 pages read. Locators are PDF pages. |
| Q - [NIC queue-app public flow](https://ehospital.gov.in/ehospitalsso/views/queue_management_app_details.jsp) | Assisted addition to **OPD registration queue**, with and without ABHA. No substantive revision/app-build date established. Static linked images inspected: choice [img_3.jpg](https://ehospital.gov.in/ehospitalsso/resources/queue_image/img_3.jpg), without-ABHA details [img_4.jpg](https://ehospital.gov.in/ehospitalsso/resources/queue_image/img_4.jpg), confirmations [img_9.jpg](https://ehospital.gov.in/ehospitalsso/resources/queue_image/img_9.jpg)/[img_10.jpg](https://ehospital.gov.in/ehospitalsso/resources/queue_image/img_10.jpg), counter display [img_11.jpg](https://ehospital.gov.in/ehospitalsso/resources/queue_image/img_11.jpg). Screens show different institution contexts, including a Delhi AIIMS display; not one joined hospital history. No live linked queue endpoint opened. |
| C - [NIC module context](https://ehospital.gov.in/ehospitalsso/ehosModuleList.jsp) | Separately describes registration/appointments and clinician documentation/orders. Feature description only; no doctor receiving-desk screen, consultation-start action or accepted patient/record handover observed. Appointment confirmation/cancellation claims do not document registration-queue cancellation. |

R's older National Health ID terminology and Q's ABHA wording remain separate; no shared deployed version, identifier conversion or cross-artifact transaction is established. Q's prose numbers the without-ABHA option inconsistently between its choice description and later heading; inspected choice image confirms both branches. Do not derive branch meaning from option number alone.

<a id="supported-route-and-candidate-distinctions"></a>

## Supported route and candidate distinctions

R shows registration user → new or returning-person screen → demographic/department/clinic selection → Save → OPD output; returning-person search/selection also offers further actions. Q separately shows operator-assisted demographic intake → registration-queue confirmation → static counter/token display. Neither supplies the bridge from that queue to R's saved registration or the doctor's accepted consultation work.

| Candidate / actor | Concrete screen evidence and boundary to retain |
|---|---|
| **New person versus returning attendance; registration user** | R PDF4–5 show new registration/menu;9–10 show search/results/selection, repeat-attendance action, duplicate slip and barcode actions. Existing-person retrieval, another attendance and reprint are different candidates; menu action is not executed acceptance. The manual does not provide duplicate-merge adjudication. |
| **Person identity and local references** | R9 search includes UHID, EHR ID, mobile, clinic, scheme and attendance-date range; results associate local/Health-ID references, person and department/clinic/date/type. R8 output shows separate local references. Meanings, persistence/uniqueness, issuer and association across attendances need evidence; name/mobile/ABHA equality proves no accepted match or merge. |
| **Demographics, age and source of supplied information** | R5/7 contain name components, birth date and year/month/day age controls, gender, guardian relation/name, mother's name, addresses and contact details. R7 prose distinguishes fetched demographics from manually completed fields. Q's without-ABHA details image has name/contact/address and age controls. No explicit approximate/unknown-birth-date rule or authoritative age source established; guardian, attendant and contact owner must not be equated. |
| **Requiredness and consent prompts** | R7 prose calls for billing type and remaining mandatory entries; static screenshots do not establish a complete validation contract or every required field. Q without-ABHA screenshot supplies no proven mandatory-field legend. R mobile-sharing/Health-ID consent prompts are source UI context, not current general sharing authority or proof consent was given. No OTP performed. |
| **Attendance versus clinical activity; registration user/clinic selection** | R8 shows department selection and clinic card; output includes department/unit/clinic, room, days and registration time. SOURCE `Patient Visit Information (PV)` and result-table `Visit Date`/`Visit Type` describe outpatient registration/attendance context here, not a universal consultation or imported encounter model. A prepared-by entry or available-doctor display is not proof of the treating doctor, consultation start or review. |
| **OPD output, references and counter acceptance** | R8 lower screenshot is a print-preview OPD record with local references/barcodes, clinic/token/room and registration information; clinical-documentation space is also visible. Generated output is the missing **type** of documentary evidence, not an inspected SDMH counter ticket or proof a patient collected it. Print/close controls and displayed fee do not prove print delivery, payment or doctor receipt. No verified appointment-request/counter-ID mapping obtained. |
| **Registration queue, operator and counter** | Q choice/details/confirmation screens support both ABHA branches. Confirmation has person/queue-reference context; static display headings distinguish counter, token and person. No department/doctor allocation or equivalence between Q queue number, display token and R8 clinic token established. Operator identity on a screenshot is not a general role/permission matrix. |
| **Queue actions and doctor receiver** | Inspected Q material does not document call/skip/transfer/cancel/no-show controls, reset/day boundaries, counter acceptance or consultation queue. C describes clinician capabilities but supplies no actual receiving screen/start/review/accepted-owner record. Preserve the expected next role separately from an accepted doctor or task. |

A registration reference, national identity reference, attendance/date, appointment request, queue entry, token and clinical note remain separate candidates. No universal numbering, status system, matching rules or department/doctor/day relationship is designed from these screenshots.

<a id="what-this-adds-to-the-saved-jaipur-route"></a>

## What this adds to the saved Jaipur route

The [SDMH request-to-counter mapping](field-mappings.md#cross-record-mapping) and [returning-person uncertainty](returning-walk-in.md) remain local gaps. R supplies actual documented search/result and generated-record **types** beyond SDMH's public booking fields. Q supplies an explicitly registration-oriented queue/display type. It does not prove SDMH uses NIC, that a clinic needs these exact fields, or that any two institutions share patient numbers or accepted handovers.

Reuse [patient](entities/patient.md), [reception activity](entities/request-arrival-and-handoff.md), [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [bill](../../finance/self-pay/entities/bill.md), [payment](../../finance/self-pay/entities/payment.md) and the existing [ABDM identity/authority boundaries](../../../platform/records/abdm-identity-registry-and-sharing-candidates.md). No duplicate entity pages. No new AI hypothesis warranted by a software feature list.

<a id="recommended-next-screen---review-first"></a>

## Recommended next screen - review first

Choose **R PDF8, lower generated OPD-record print preview**, with that page's department/clinic selection as immediate context. Its learning value is the local person-reference versus attendance/department/clinic/token/output distinction and what could be passed onward. Trace only readable labels and scope/version/issuer; no sample values or QR/barcode contents. The next trace must retain missing print delivery, counter receipt/payment and doctor-receiving evidence. The output is a demonstrated preview, not an empty issued ticket or observed hospital transaction.

Candidates approved; the [R8 output fields, mappings and fictional original/reprint/later-attendance history](nic-opd-output-trace.md) are accepted with source/clip/reference/history/receipt limits. No doctor-desk/current-interface hunt or additional comparator begun.

<a id="validation"></a>

## Validation

**183 Markdown files / 3,304 local links / 0 errors**. Reception/index → inventory → R/Q source locators and patient/reception/consultation homes → inventory return routes checked. R source hash, complete inspected page locators, Q static branch/output/display images and source-type distinctions checked. No personal/sample values retained. All37 U unchanged.
