# Ambulance duty claim trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="crh-journey-linked-employee-allowance-claim-trace"></a>

# CRH journey-linked employee allowance claim trace

**18 November 2026 - first patient-transport administrative extension accepted at its source/purpose/date/attribution limits.** The [ambulance-administration candidates](ambulance-administration-candidates.md) are approved with their source/purpose/date limits. This owns D's actual one-page landscape blank and one fictional overnight claim-preparation history. Product/customer target remains open; all **37 hypotheses remain U**. Research/local docs only: no real employee/patient records or values, private lookup, contact/call, booking, submission, clinical/legal decision, code/schema/implementation, commit or push. No journey appropriateness, safe transfer, paid service or response performance is inferred.

<a id="exact-original-and-render-locators-and-dates"></a>

## Exact original and render locators and dates

**D - Central Referral Hospital, 5th Mile Tadong, Gangtok**, publicly listed as Ambulance Duty Form in the HR section of the [official SMUERP downloads index](https://erp.smu.edu.in/common/download.aspx). [Original Word download](https://erp.smu.edu.in/common/downloads/-2715_223_180320200204PM.docx), actual heading **PER DIEM ALLOWANCE REIMBURSEMENT**. The download label does not change its printed reimbursement purpose into a dispatch or patient-handover record.

Re-retrieved18 November2026 unchanged: **33,149 bytes**, SHA-256 `20025e4d4ba0088b86debda37ad97b9487bdc5052f4ebc74f1d37c2d1227ef48`. Bundled renderer produced **one landscape page, printed1**, internally rendered PDF p1/PNG `page-1.png`; full page visually inspected. For repeatable original locators: `word/document.xml`, employee-header paragraphs; **first and only table**, one header row plus **seven blank data rows**, ten underlying data columns; footer role/date paragraphs. Departure/Arrival each span two grid columns in the header. XML checks support, rather than replace, the observed printed layout. Temporary source/renders removed after validation; the original URL/hash and these structural locators identify the inspected version.

The page has no printed form number, issue/revision/effective or template-approval date. Word package creation/modification are both **24 November2018, 10:30UTC**; package revision1 is file metadata, not a verified form revision. The2020 download filename is not an authorization date. Institution/address, footer page1, blank row Date and four review Date prompts each have their own meaning; none establishes current adoption.

[Owning SOP edition and association limits](ambulance-administration-candidates.md#primary-originals-editions-approval-and-inspection) remain: separate S, **SOP/CRH/COP/AS/26, Version01 Revision00**, cover issue/effective **10 February2017**, p4 overwritten/unclear day, Master Copy, Medical Superintendent document-approval stamp without a separate approval date. No proven controlled-edition or executed-record join between S and D. S's escort/clinical/readiness prose supplies no transport guidance here. The sole NHM102/108 programme comparator remains separate; no rules imported or fresh source hunt begun.

<a id="observed-header-and-employee-fields"></a>

## Observed header and employee fields

Top centre: hospital name, Tadong/Gangtok location and reimbursement heading. Beneath, two employee rows: **Name of the Employee** left and **Department** right; **E. Code** left and **Designation** right. All four use dotted writing lines. They identify an employee claimant/context, not a named driver/escort assignment or accepted clinical responsibility. No employee signature, claim period, supervising unit approval, vehicle, trip/call number or patient identity block is printed in this header.

<a id="observed-journey-fields-in-printed-order"></a>

## Observed journey fields in printed order

The table has a two-tier **visual** header: Departure/Arrival headings over their respective Place/Time subdivisions, while other headings occupy the full header height. The original stores each grouped heading within a spanned header cell; this does not add an extra data row. Seven repeated unpopulated rows follow; each has the same ten data columns. The source does not prepopulate serials or treat these seven rows as seven actual trips.

| Data position left to right | Printed short label or faithful label meaning | Observed shape and unresolved meaning |
|---|---|---|
| 1 | **S. No.** | One serial cell; not identified as a globally unique trip or claim number. |
| 2 | **Name of the Patient** | One cell. Separate from employee header; no patient signature or accompanying-person field. |
| 3 | **Date** | One date cell for the row. No printed definition as departure date, arrival date, duty date or claim date; no format or timezone. |
| 4 | **Hosp. No.** | One reference cell. No issuer/expansion or proof of equivalence to UHID/admission/transfer/trip references. |
| 5-6 | **Departure**, subdivided into **Place** and **Time** | Two cells. No separate departure-date field, clock format or explicit event such as dispatch, collection or hospital exit. |
| 7-8 | **Arrival**, subdivided into Place and Time | Two cells. No separate arrival date or destination receiving/acceptance attestation. Does not identify vehicle return or readiness. |
| 9 | **Amount claimed** | One cell. No printed currency, rate, unit, calculation, amount sanctioned or paid amount. A claim is not payment. |
| 10 | **Remarks** | One free-text cell, no printed predefined reasons, attachment/reference list or correction-history format. It cannot silently create a missing receipt or universal workflow status. |

No km/odometer, hours/days quantity, pieces, allowance band or chargeable-period formula is printed. The reimbursement heading alone does not define a per-diem entitlement or a calculation from departure/arrival. Clinical observations, triage, vehicle/equipment readiness and transport appropriateness are absent, not inferred from place/time claims. No mandatory asterisk, required-field legend, checkbox, Yes/No answer convention or demonstrated electronic validation is present.

<a id="four-review-roles-dates-and-signature-space"></a>

## Four review roles dates and signature space

Below the table, four groups run left-to-right, each with a role heading, institutional role and **Date** prompt. Open white space is available around these paragraphs. There are **no separately labelled Signature fields or ruled signature lines**, named individual/employee-code spaces, decision-time prompts or completed signatures/dates on D. Do not turn open space into a verified prescribed signature format.

| Printed review heading | Source-named institutional actor | What the blank does and does not establish |
|---|---|---|
| **Checked** | Nursing Superintendent, CRH | Names a checking role/date, but not exactly which journey/identity/duty evidence that person checks or an executed check. Not automatically S's ADNS or an escort. |
| **Vetted** | Billing Section, CRH | Names vetting context/date, without a stated tariff, formula, decision text or individual verifier. Not evidence that patient transport charges were collected. |
| **Authenticated** | HR Department, CRH | Names authentication context/date, not a defined attestation of attendance, assignment, identity proof or truth of each journey. |
| **Sanctioned** | Medical Superintendent, CRH | Names sanction context/date. No approved amount, partial/refused decision or payment reference field. The role label is not an actual sanction or the SOP's template-approval signature. |

Visual order is not proof of a mandatory sequential approval rule, delegation, authorized substitute or each attestation's scope. The source-named roles could undertake their labelled actions under actual local authority; the blank does not show that anyone has done so or what evidence they accepted. Sanction would still require separate proof of salary/allowance credit or other payment; it does not establish a patient invoice/receipt, insurer reimbursement or contractor payment.

<a id="record-mappings-and-missing-evidence"></a>

## Record mappings and missing evidence

Reuse [patient/person](../../domains/patient-access/registration/entities/patient.md), [admission references](../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [referral/receiving acceptance](entities/referral-and-receiving-acceptance.md), [emergency packet handover](../../domains/hospital-care/emergency/entities/emergency-reference-packet-and-acceptance.md), [asset/service/readiness](../../domains/support-operations/equipment/entities/asset-service-and-readiness.md), [workforce assignment/attendance](../../domains/support-operations/workforce/entities/engagement-assignment-return-and-attendance.md), [bill](../../domains/finance/self-pay/entities/bill.md), [payment](../../domains/finance/self-pay/entities/payment.md), [receipt/allocation](../../domains/finance/self-pay/entities/receipt-allocation-and-refund.md), [supplier invoice/issue](../../domains/support-operations/procurement/entities/request-stock-issue-and-supplier-invoice.md) and [record authority/version/custody](../../platform/records/entities/release-authority-custody-and-hold.md). No new entity or schema.

Employee code, patient hospital number and row serial need explicit association to any real assignment, journey, vehicle, claim and payment source; those links are not created by these existing concept homes. Claimed departure/arrival does not prove call receipt, dispatch, patient collection, destination team/packet acceptance, completed journey, employee attendance or vehicle return-to-availability. No actual movement log, receiving acknowledgement, driver/escort acceptance, vehicle ID, claim serial or payment reference exists on this blank. S's responsibility prose does not populate any of these missing records.

<a id="one-fictional-overnight-journey-linked-claim-preparation"></a>

## One fictional overnight journey-linked claim preparation

**FIC-CLAIM-A** is wholly invented paperwork. Abstract patient/employee/place/reference labels and all supporting records are fictional, not a populated D or actual travel. No clinical details, response target, appropriateness, paid transport or financial entitlement is asserted.

| Fictional evidence /history | Preserved facts and limited conclusion |
|---|---|
| Association context **F-ASSOC-A/v1** | Fictional preparer **F-EMP-A** uses employee code **F-EC-A**, department **F-DEPT-A**, designation **F-ROLE-A**. A supporting mock record associates patient **F-PAT-A**, hospital reference **F-HOSP-A** and admission **F-IP-A** with this intended claim row. Admission/reference/version fields are supporting context, not additional D columns. The fiction does not identify the claimant as driver or escort or prove accepted assignment. |
| Original draft **F-CLM-A/v1** | Retained unchanged. Row1 records patient F-PAT-A, Hosp.No. F-HOSP-A, Date **24 November2026**, departure **F-ORIGIN /23:40**, arrival **F-DESTINATION /01:10**. Claimant's place/time statements only; no actual patient receipt or vehicle/trip identifier supplied. Amount remains blank; no amount/rate calculated. |
| Separate chronology note **F-NOTE-A/v1** | Attributed to F-EMP-A for the example: claimed departure **2026-11-24 23:40**, claimed arrival **2026-11-25 01:10**, both **Asia/Kolkata, UTC+05:30**. This full date/timezone evidence is outside D; its single Date and two Time cells do not express it independently. No source-authenticated movement or receiving record is asserted. |
| Preparation question **F-Q-A/v1** | Fictional records preparer K flags overnight ambiguity: which date should the single Date represent, how should next-day arrival be referenced locally, and which supporting evidence/authority would the checking roles accept? The question cites v1/row1 and F-NOTE-A/v1. Raising it does not prove delivery to or acceptance by a reviewer. |
| Later clarification **F-NOTE-A/v2** | F-EMP-A reiterates that 01:10 is on25 November, retaining v1 and explicitly associating the clarification with the same patient/hospital row. Supporting history **F-HIST-A** identifies the speaker, original/proposed versions and reason. No new time/datezone fields added to D, and no local single-Date convention established. |
| Proposed draft **F-CLM-A/v2-proposed** | Preserves original Date24 November and time/place cells; proposes a Remarks reference to the separately retained chronology clarification. This is one fictional proposal for local review, not an approved documentation convention. V1 is not overwritten/backdated. How the journey should be represented/checked locally remains pending. |

**Illustrative interval only:** assuming exactly those fictional full timestamps in a fixed UTC+05:30 zone, 23:40→midnight is20 minutes and midnight→01:10 is70: **90 minutes** total. This is arithmetic on the fictional claimed chronology, **not a source-measured journey, response-performance metric, verified trip duration, approved allowance formula, payable hours or billable day**. No financial amount, rate, rounded period or entitlement follows. Earlier clock-only cells alone would not justify the next-day assumption.

There is no executed checking by a named Nursing Superintendent, Billing verifier, HR authenticator or Medical Superintendent, nor dated acceptance of the proposal, sanction decision or payment proof. Their four printed role headings remain available documentary distinctions; no signature/approval is supplied in the fiction. Even a later evidenced sanction would remain different from allowance credit, patient transport charges/collection and vendor invoice/payment. Claimed arrival and overnight clarification do not create destination patient/document acceptance, a completed task, actual vehicle return or readiness.

<a id="ordinary-documentary-controls-and-review-boundary"></a>

## Ordinary documentary controls and review boundary

First preserve the original draft, clarification and proposed representation; identify the claimant/source and exact employee/patient/reference association. Keep full supporting dates/timezone separate from the blank's ambiguous Date, and mark any calculation's assumptions. Distinguish a question raised, a reviewer accepting a convention, an attributable check/vetting/authentication/sanction and actual payment. These are documentary evidence distinctions, not a deployed claim rule or generic approval checklist. No AI hypothesis added; all37 remain U.

Later questions: current adopted form/authority and SOP date ambiguity; single-Date/overnight convention and clock meaning; authentic assignment/movement/receiving sources; acceptable patient/reference association; scope and attribution of each review role; delegated decision and approved-amount record; actual allowance credit versus patient/vendor accounts; vehicle availability evidence. No contact, later artifact or operational step started. This trace is accepted with its stated limits; missing dispatch/handover/availability records await a concrete new artifact lead.

<a id="visual-span-overnight-and-navigation-checks"></a>

## Visual span overnight and navigation checks

Re-rendered and inspected complete D page1. XML/table review confirmed one header plus seven blank rows, ten data columns and paired Departure/Arrival spans; employee fields and four open role/date blocks match the render. Original remains unchanged. Independently checked the illustrative overnight interval from explicit full timestamps:90 minutes; no amount/period inferred. Original/clarification/proposal references preserve one claimant/patient/hospital association without invented trip/vehicle/receiver/approval fields. **178 Markdown files / 3,110 local links / 0 errors**. Owned temporary original/render/check scripts removed after validation.
