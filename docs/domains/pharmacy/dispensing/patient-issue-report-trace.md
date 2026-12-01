# Patient issue report trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-issue-report-medicine-lines-references-and-partial-supply-history"></a>

# Patient Issue Report: medicine lines, references and partial-supply history

The Kerala report puts a patient, pharmacy store, doctor context and medicine/batch quantities on one issue document. This adds a concrete record type to the earlier pharmacy-process studies. It matters because we can now see what an issue report associates—and which extra evidence is still needed to connect it to an instruction, a remaining quantity and actual collection.

**18 November2026 - accepted at K/source/date/language and independently attributed mock-history limits.** The [K/J candidates](patient-issue-record-candidates.md) are approved at their edition, Ayurveda/ISM, language and screenshot limits. Detailed fields live here; product/customer remains open and all **37 hypotheses remain U**. Research/local prose only; no operational actions or source sample values retained.

<a id="original-edition-and-visual-locators"></a>

## Original, edition and visual locators

**K:** Kerala Indian Systems of Medicine, [Store & Inventory, NextGen e-Hospital handbook](https://ism.kerala.gov.in/images/pdf/user-manuals/Store__Inventory_Module_-_NextGen_E-Hospital.pdf#page=31), **printed30 / PDF31** Patient Issue Report; **printed29 / PDF30** immediate patient/material-selection context. Re-retrieved18 November2026: **35 pages, 3,287,993 bytes**, SHA-256 `7a0edd39b0591f98c6cbd9d9cd22de028cb49aa5202e087a1993fd934c9b8684`, matching the inventory. Both complete pages rendered and visually rechecked.

Cover/content identify Store & Inventory for ISM; screens identify **Govt Ayurveda Hospital Ayoor**. Production metadata18 November2024 and metadata title Microsoft Word - Pharmacy Module do not establish approval, effective edition or current use. This is an Ayurveda/ISM software handbook example, not a verified transaction or universal hospital/retail workflow. Malayalam narrative has not been reliably translated here; mixed-font extraction remains uncertain. Findings below rely on visually readable English labels and screen arrangement. No guessed translation, new source hunt or imported J/ESIC/NFC permission is used. [Original candidate inspection/source limits](patient-issue-record-candidates.md#primary-sources-and-inspected-locators).

<a id="observed-report-fields-in-visual-order"></a>

## Observed report fields in visual order

PDF31 shows a success-message image above a complete visible report screenshot. It is populated example output, not an empty input blank. No sample person, medicine, batch, identifier, date value, price or QR content is transcribed.

| Position / exact visible label | What the report associates and what it leaves open |
|---|---|
| Above report: **Issued items to Patient** | Software success assertion in the manual. Not independent evidence of physical handover, accepted collection or stock-ledger posting. |
| Report title **Patient Issue Report**; institution header **GOVT AYURVEDA HOSPITAL AYOOR** | Output purpose and displayed facility issuer/site context. Different from document publisher ISM and from main/substock transfer receipts. No present adoption or real issue verified. |
| Upper left: **Store Name** | Pharmacy/store context printed for this output. Selection context distinguishes OP/IP stores, but this printed store description alone supplies no unique store code or proved mapping to a particular stock account. |
| Left, next line: **Patient UHID / Beneficiary ID** | Combined person/reference label. Slash does not prove the two identifier types are equivalent, globally unique or interchangeable with Rajasthan HID/NIC references. No separate attendance or prescription reference is printed here. |
| Left, following lines: **Patient Name**, **Department** | Named person and department context. They do not prove correct-person selection, today's attendance, exact instruction or department-to-store acceptance. |
| Upper middle/right: **Receipt No.** | Output receipt reference. Number generation, uniqueness, scope across stores/years and relation to prescription or payment are not established. Do not rename it a financial receipt or prescription ID. |
| Below it: **Receipt Date**, then **Issue Date** | Separately labelled report timestamps. Rendered format is day/month/year and12-hour hour:minute with AM/PM; no timezone or seconds shown. These labels do not establish collection time, bank time, prescription time or stock-posting time, even where displayed timestamps coincide. |
| Middle/right, last line: **Doctor Name** | Doctor context associated with the report. It is not a prescriber signature/authenticated instruction, issuing-person identity, pharmacist authorization or collector. P30's Unit Incharge context does not independently establish those role equivalences. |
| Upper far right: QR image, without a separate readable content label | Machine-readable image is present; not decoded. No unique-receipt, authenticity, prescription-link or verification mechanism inferred from its presence. |
| **Item/ Drug Details:**; table first column **SNo** | Item-line grouping and displayed row order. Row number is not a prescription-line identifier or stable correction/version reference. |
| Next columns: **Item / Drug Name**, **Description** | Item/formulation description as displayed; source example includes formulation wording within item names, but a separately coded medicine/formulation/pack/unit relationship is not specified. A generic description column is not proof of exact product or supply unit. |
| Next: **Batch No**, **Exp. Date** | Batch and expiry associated with a reported line. Date display is day/month/year. No actual pack/stock verification, batch reservation or expiry-use decision follows. No count of packs or unit conversion is printed. |
| Next: **Quantity** | Quantity asserted for this reported issue line. It is not labelled ordered, previously collected, pending, dispensed-to-collector, administered or current stock balance. No dedicated unit-of-measure column is visible. |
| Financial columns: **Rate**, **GST%**, **Total amount with GST** | Rate/tax/line-amount context for the reported line. Rate denominator, currency, applicable tax treatment, calculation/rounding and payable/collected status are not established by this screenshot; no currency label is visible here. These fields supply no bank credit or paid-money evidence. |
| Last column: **Remarks** | Generic narrative space. Its presence does not supply a required shortfall, substitution approval, return reason, acknowledged receiver or pending-owner field. |
| Bottom row: **Total Amount** | Report-level amount display. Not an independent invoice, payment instruction, actual collection, allocation, refund or bank credit. No financial arithmetic or source values adopted here. |

There is **no visible dedicated field** for source prescription/reference/version, prescribing signature, attendance reference, supply unit, cumulative earlier supply, remaining quantity, issuing pharmacist/user/signature, patient/collector acknowledgement, substitution approval, return/reversal linkage or report amendment/version history. These are exact missing evidence—not extra labels to add to the source. The page footer/watermark identifies the handbook/department, not a patient's issue authorization or receipt signature.

<a id="immediate-selection-context-and-source-relationships"></a>

## Immediate selection context and source relationships

**Printed29/PDF30 upper screenshot:** Issue To Patient screen has Store Name selection, OPD/IPD branch, UHID-or-beneficiary lookup, current/previous patient lists and a selected patient-details panel. Department, category and Unit Incharge context are shown. This supplies supported screen structure, not accepted identity matching, a new attendance, a prescription version or a general role/access rule.

**Lower screenshot:** left-side material, quantity, dose and duration columns sit beside Material Details, a selected-material/batch/in-hand/expiry description and a separate editable Quantity input, with Save/Cancel controls. These quantities have different screen positions and potential scopes; do not calculate total prescribed supply from dose/duration or equate a selected quantity with actual handover. In-hand stock is not printed as patient remaining balance. The report on p31 does not carry every selection-screen field or prove their persistence/source join. Save and the success message are software assertions, not witnessed stock deduction, collection or money movement.

K's nearby **material-transfer receipts** belong to main/substock custody, documented separately in the [candidate inventory](patient-issue-record-candidates.md#screen-evidence-and-positive-candidate-inventory). Their issued/received quantities and receiver concepts cannot be imported into this patient's report. J's ordered/dispensed/substitution/billing controls and ESIC/NFC handover/remainder procedures likewise remain separate comparators.

<a id="field-and-responsibility-mappings"></a>

## Field and responsibility mappings

| Evidence connection | What is supported here | Extra evidence needed |
|---|---|---|
| Person/attendance → selected report | Patient reference/name, department and store context on K's output. | Correct-person association, exact attendance and authorized instruction/version/line reference. Same name/UHID alone is not the whole join. |
| Prescribing doctor → pharmacy issue instruction | Doctor context and material/quantity context are shown. | Authenticated instruction and authorized change, acceptance by the pharmacy, exact item/formulation/unit and who may act. Doctor Name is not issuing-person or collector attribution. |
| Selected stock/batch → reported issue line | Batch/expiry and quantity appear on the report; stock context appears on p30. | Exact stock account, actual picked batch, authorized transaction/ledger posting and unit agreement. A selection or reported issue does not prove physical custody changed. |
| First report → later partial supply | Each report can state its own reported quantity/reference/time. | Both reports' association to the same instruction/line, compatible units/product and complete prior-issue/correction/return history. K has no remaining-quantity field or verified automatic carry-forward contract. |
| Report → patient/collector | A document could describe the reported medicine issue and its reference. | Collector identity/authority, actual item/quantity handover, time and attributable acknowledgement; paper availability is not collection. |
| Report amounts → accounts | Line/report amount fields exist. | Applicable charge/credit arrangement, bill/receipt, payment/remittance/bank evidence and allocation. A reported-issue amount or sum of such amounts is not a bank credit. |

<a id="fictional-partial-supply-history-with-separate-supporting-evidence"></a>

## Fictional partial-supply history with separate supporting evidence

**Administrative illustration only:** one fictional person, one fictional medicine/material **M**, formulation **F**, and supply unit **one individual unit**. No real drug, dose, diagnosis, patient details or source example values are used. `FIC-*` names are narrative document handles, not source labels, issued identifiers or numbering rules.

The following extra mock evidence supplies what K's report lacks:

- **FIC-RX-v1:** a stipulated authenticated prescriber's instruction for **12 individual units of M/F**, with an identifiable instruction line; no prescribing change is stipulated. This is a fictional quantity premise, not advice derived from dose/duration or the handbook.
- **FIC-LINK-v1:** a separate stipulated association note links the same fictional person, instruction/line, issuing site/store, M/F and unit to the two reports below. It explicitly confirms the quantities are in the same unit, not packs versus individual units, and that the later report is additional—not a replacement/reprint. Exact issued-reference values are omitted.
- **FIC-HISTORY-v1:** for this arithmetic exercise, the mocked reported-issue history is complete: no earlier issues, omitted additional reports, voids, reversals, returns or substitutions. Both reports refer to one stipulated batch/material association, whose actual value is omitted. This is not a stock ledger or physical collection record.

| Fictional event / preserved record | Reported quantity and documentary arithmetic | Evidence boundary |
|---|---|---|
| **10 November2026:** FIC-RX-v1 and supporting association/history established. | Target12 individual units under the mock instruction. | Nothing in K itself supplies this target, unit or prescription-line join. No actual supply or clinical decision observed. |
| **11 November2026:** first report **FIC-I1-v1** is stipulated to record5 units against that instruction. Original reference, timestamps and content/version are preserved. | **12 − 5 = 7** units not yet covered by the stipulated reported-issue history. | Seven is an arithmetic result in this illustration, not a K field, a verified stock shortage, accepted pending task or quantity actually owed/collected. No issue/receipt-date semantics invented from the document labels. |
| **18 November2026:** later report **FIC-I2-v1** is stipulated to record7 additional units, associated by FIC-LINK-v1 to the same unchanged instruction/line and same unit. | Cumulative reported issue **5 + 7 = 12**; **12 − 12 = 0** uncovered by this limited documentary total. | I2 does not overwrite I1, alter its dates/quantity or become a corrected I1 version. Zero is not a source remaining-balance field or proof of actual collected supply, closed pending work, stock deduction, payment or administration. |

Both original report versions and all supporting mock records remain attributable. If the instruction/unit/join or completeness premise were missing, the12/5/7 arithmetic would not establish a valid remainder. A later reprint of I1 must not be counted as another5; a replacement/correction, substitution, return or different formulation/unit would require its own attributable evidence before any reconciliation. No such event is invented here. Issuing-person authorization, actual picked stock, patient/collector receipt and accepted follow-up ownership remain absent from both mock report claims.

<a id="existing-homes-ordinary-checks-and-review-boundary"></a>

## Existing homes, ordinary checks and review boundary

Reuse [prescription/dispensing](entities/prescription-and-dispensing.md), [patient](../../patient-access/registration/entities/patient.md), [consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [stock/request/issue](../../support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md), [bill](../../finance/self-pay/entities/bill.md) and [payment](../../finance/self-pay/entities/payment.md). Detailed fields stay here; existing definitions and older institutional comparisons remain unchanged.

Start with issuer/site/store and source version, correct person/instruction/line, exact item/formulation/unit/batch, report reference/time/version and complete prior-issue history. Then check actual issuing authority, stock evidence, acknowledged collector/quantity and money separately. This is ordinary documentary reconciliation, not an automated dispensing rule. No measured local error, net effort saving, control superiority or AI benefit established; all37 hypotheses remain U, with no new idea added.

Accepted with those limits. Actual unit/join/receiver/current-use and language evidence remain unresolved; no further source hunt, real records, live actions, decisions, code/schema/implementation, commits or pushes.

<a id="visual-source-arithmetic-and-navigation-validation"></a>

## Visual source arithmetic and navigation validation

**186 Markdown files / 3,364 local links / 0 errors**. Pharmacy/entity/source/tracker/current-review → exact fields/mappings/history → existing homes/return routes checked. Original hash/size matched; complete PDF30–31 re-rendered and visually checked for field positions, patient-versus-transfer context, date/reference/quantity/financial limits and missing source joins. Mock same-instruction/unit/completeness premises and5+7/12 arithmetic checked independently of source values. Temporary original/renders/check scripts removed after validation; no source sample values/screenshots or QR contents retained in research.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Pharmacy supply and returns; research only.** These **8 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../../support-operations/working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Prescription or supply-request source | Link the requested medicine to its issuing context; a prescription is not physical supply. | Pharmacy and receiving patient, representative or ward |
| Product and permitted substitution context | Distinguish what was prescribed, proposed and actually supplied; no substitution rule is chosen. | Pharmacy and receiving patient, representative or ward |
| Supply quantity and unit | Separate prescribed quantity, partial supply and actual handover. | Pharmacy and receiving patient, representative or ward |
| Stock source, batch and expiry context | Locate the relevant stock evidence when applicable. | Pharmacy and receiving patient, representative or ward |
| Recipient, destination and handover | Distinguish patient, collector and ward custody; a software issue message does not prove receipt. | Pharmacy and receiving patient, representative or ward |
| Supply date, performer and evidence | Keep recorded issue and supported physical supply attributable. | Pharmacy and receiving patient, representative or ward |
| Return, cancellation and disposition | Preserve returned quantity, reason and decision separately from any financial refund. | Pharmacy and receiving patient, representative or ward |
| Unfilled balance and follow-up responsibility | Explain pending clarification or supply without assuming administration or nonadherence. | Pharmacy and receiving patient, representative or ward |
