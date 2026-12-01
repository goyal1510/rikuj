# Patient issue record candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-medicine-issue-record-candidates"></a>

# Patient medicine-issue record candidates

**18 November 2026 - candidates approved at edition, Ayurveda/ISM, language and screenshot limits.** The [NIC OPD-output trace](../../patient-access/registration/nic-opd-output-trace.md) is accepted with its clipped-preview, source/date/site, original/reprint/later-attendance and missing receipt/payment/doctor-handover limits. This extension investigates the next common handoff: prescribed instruction → pharmacy issue record → patient/collector receipt. Product/customer remains open; all **37 hypotheses remain U**.

Public manuals/static screens and local research prose only. No apps, login, OTP, patient/stock/queue lookup, QR decoding, live action, contact, submission, clinical/financial/legal decision, code/schema/migration/implementation, commit or push. No source sample names, identifiers, contact values, medicine/batch examples or amounts copied. Source renders are temporary. The selected K report trace is linked below; original source/context limits remain.

<a id="primary-sources-and-inspected-locators"></a>

## Primary sources and inspected locators

Checked18 November2026. Select **K as main**, because its actual patient-issue screen is followed by a patient-specific output. **J is the sole comparator**, adding ordered-versus-dispensed and billing controls. Older ESIC/NFC findings remain context, not newly fetched or joined records.

| Key / original | Edition, scope and visual inspection |
|---|---|
| **K - Kerala ISM [Store & Inventory, NextGen e-Hospital handbook](https://ism.kerala.gov.in/images/pdf/user-manuals/Store__Inventory_Module_-_NextGen_E-Hospital.pdf)** |35 PDF pages; actual cover identifies Store & Inventory/NextGen e-Hospital, prepared for Indian Systems of Medicine. Screens identify Govt Ayurveda Hospital Ayoor. Metadata title says Microsoft Word - Pharmacy Module; production metadata18 November2024 is not verified approval/effective date. No numbered release/current-use statement established. **Cover PDF1; printed24–25/PDF25–26, printed27/PDF28 and patient section printed28–30/PDF29–31** fully rendered/visually checked. Ayurveda/ISM context, not automatically allopathic hospital or retail pharmacy practice. |
| **J - Rajasthan official [ABDM documentation hub](https://rajswasthya.rajasthan.gov.in/link/abdmhelp.php) → [Pharmacy Operator manual](https://rajswasthya.rajasthan.gov.in/admin/upload/image_store/Pharmacy%20Operator%20user%20manual.pdf)** |16-page presentation. Actual cover says IHMS Pharmacy Operator, medicine-entry process; metadata title instead says Success Story - HPR Bulk upload. Content/cover govern identification. Metadata production4 June2026 is not an established operative edition or current deployment. Full **PDF1,4–10** visually checked: patient selection, item entry/confirmation and OP/IP pharmacy billing. No completed slip output, named current pharmacy adoption or medicine handover verified. |

K: **3,287,993 bytes**, SHA-256 `7a0edd39b0591f98c6cbd9d9cd22de028cb49aa5202e087a1993fd934c9b8684`. J: **700,994 bytes**, SHA-256 `ae339ffdce9ba6ac5d30b00ed87598900569843542a02c089499cf6341906252`.

**Language/legibility boundary:** K contains Malayalam narrative and mixed-font extraction artifacts. This inventory relies on visually readable English screen labels, cover, headings and page numbers. No uncertain Malayalam passage is translated or guessed; its additional procedural/exception meaning remains unverified. Screens show supported functions and example output, not independently observed transactions. No claim that K, J, ESIC, NFC or the NIC registration example share identifiers, edition, permissions or a patient.

<a id="screen-evidence-and-positive-candidate-inventory"></a>

## Screen evidence and positive candidate inventory

K's patient section shows store/OPD–IPD selection and patient list/details, medicine/material and batch/stock/quantity entry, Save and patient-issue output. The following groups identify what to investigate; they do not reproduce a full field specification or validate actual supply.

| Candidate / role or record | Source-supported evidence | Missing join or boundary |
|---|---|---|
| **Person, attendance and prescription association** | K PDF30 patient selection uses UHID/beneficiary context, current/previous patient lists and patient/department/unit-in-charge details; medicine rows show quantity, dose and duration. J4–6 show HID/mobile selection and outpatient-attendance context. | No accepted person match or universal UHID/HID equivalence. K's shown patient output supplies no explicit prescription-number/line-version or attendance-reference crosswalk. Doctor/name context is not authenticated instruction or actual pharmacist acceptance. |
| **Patient issue versus departmental stock transfer** | K29–31 explicitly cover patient issue; K25–26/28 instead show main-to-substock issue and material receipt/verification. Store selection and source/destination matter. | A Material Issue Receipt or Material Received Receipt proves no patient dispensing. Transferred, received, in-hand, patient-issued and consumed quantities remain distinct assertions; actual custody/receipt is unobserved. |
| **Medicine/material, batch and available stock** | K30 details expose batch, in-hand quantity, expiry and editable quantity alongside medicine rows; K31 patient report includes item/description/batch/expiry/quantity. J7–10 add item/code/available-stock, batch and quantity controls. | No physical batch match, current stock accuracy, allocation/reservation or stock-deduction event established. Item code, formulation/description, package and unit of measure need source-specific association; no dose-to-supply or bottle/tablet conversion inferred. |
| **Issue quantity, unit and partial supply** | K has quantity at instruction-row and selected-material entry/output levels; J6/10 show separate ordered and dispensed quantity columns, with selection/reason controls. These are useful candidate distinctions. | Patient remaining/pending quantity, split-batch issue, cumulative earlier supply, unit conversion, later collection and closure rules are not established. Do not subtract differently scoped quantities or treat an editable field as proof of partial issue. No quantity arithmetic or clinical supply decision made. |
| **Issue output, issuer and receipt evidence** | K31 **Patient Issue Report** has store/person/department/doctor context, receipt/issue references and times, medicine-line details, remarks and financial columns. Save/success message accompanies the example. | Report is a source assertion of issue, not witnessed handover. No dedicated patient/collector acknowledgement, issuing-pharmacist sign-off or verified source-prescription/version link observed in the shown report. Named doctor is not automatically dispenser, authenticated approver or receiver. |
| **Substitution, omission and return** | J6/10 contain substitution, reason and doctor-selection controls; J9 has an item-delete action. K29 has separate Return Material and ward/bulk/offline issue tabs. | Dropdowns/tabs do not establish authorized substitution, its reason values, actual deleted/returned stock or patient-return eligibility. No detailed patient-return/reversal or accepted prescriber-change evidence inspected. An unsaved-line delete is not a completed issue reversal. |
| **Bill/payment versus patient supply** | J10 shows Payment, credit/payment-mode, doctor selection and PDF/DMP output controls. K31 report includes receipt wording, rate/tax/total fields. | Payment/Confirm/Save buttons and receipt labels prove neither actual money nor medicine collection. Displayed financial values are not copied/applied; no ledger, paid receipt, bank credit, issue-to-bill allocation or refund inferred. |
| **Exception ownership and later completion** | Existing ESIC procedure names pharmacist checking/handover/acknowledgement; NFC describes a separately scoped remaining-medicine route. K/J add tangible issue-entry/output types. | Current authorized prescriber/pharmacist delegation, accepted pending owner, communication/collection evidence and corrected-version history still need their own records. Published process, screen entry and actual accepted work remain different evidence levels. |

No universal role matrix, medicine code, mandatory-field rule, queue, issue-number algorithm or all-facility dispensing contract is inferred. Software fields can describe intended/recorded work without proving the medicine or money moved.

<a id="relation-to-existing-pharmacy-and-financial-research"></a>

## Relation to existing pharmacy and financial research

Reuse [prescription/dispensing](entities/prescription-and-dispensing.md), [patient](../../patient-access/registration/entities/patient.md), [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [stock/request/issue](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md), [bill](../../finance/self-pay/entities/bill.md) and [payment](../../finance/self-pay/entities/payment.md). Existing [ESIC procedure/cross-record map](dispensing-trace.md#cross-record-map) and [NFC partial-supply evidence](partial-supply.md#what-the-second-counter-receives) retain their original dates/institution/contract limits. K/J add issue-screen and output **types**; they do not fill ESIC's exact HIS-field gap, NFC's actual remainder/receipt gap, or Jaipur clinic-to-pharmacy linkage. No duplicate entity page created.

Ordinary next checks are issuer/site/version, selected person and source instruction, exact item/formulation/batch/expiry/unit, recorded quantity versus supported prior issue, output references/times and separately acknowledged collection. Preserve original/correction history and accepted exception ownership. These are evidence questions, not an instruction to dispense, substitute, calculate a dose or authorize a transaction. No measured local error burden, control failure or advantage over existing software/checks established; all37 AI hypotheses remain U, with no new idea added.

<a id="recommended-next-artifact---review-first"></a>

## Recommended next artifact - review first

Recommend **K printed30 / PDF31, Patient Issue Report**, with K printed29/PDF30 patient/material selection only as immediate context. It is a concrete patient-linked report, with batch/expiry/quantity and separate receipt/issue dates, unlike the nearby store-transfer receipt. Learning value: what an issue output actually associates and what it omits about prescription/attendance, units, issuer, collector and payment. Preserve Ayurveda/ISM and Malayalam/edition limits; do not import J's ordered/dispensed controls or ESIC/NFC responsibilities into K's report.

Candidates approved; [K report fields, mappings and fictional same-instruction partial-supply history](patient-issue-report-trace.md) are accepted with source/date/language, mock-premise and missing collection/stock/payment limits. No further source hunt or live activity begun.

<a id="validation"></a>

## Validation

**185 Markdown files / 3,343 local links / 0 errors**. Pharmacy/index → candidate/source locators → existing prescription/dispensing and ESIC/NFC/financial homes → return routes checked. Source hashes, actual covers versus metadata titles, complete selected page locators and patient-versus-transfer context visually checked. No source example values/screenshots retained in research. All37 U unchanged.
