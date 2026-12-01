# Bathinda form trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="bathinda-grievance-form-fields-and-fictional-refund-correspondence"></a>

# Bathinda grievance form fields and fictional refund correspondence

**18 November 2026 - first documentary tranche accepted with source limits.** The [candidate inventory](README.md) is approved at its bounded source scope. This owns the live public form's inspected patient-care/attendant branch and one documentation-only fictional concern. Target/customer remains open; all **37 hypotheses remain U**. No personal values were entered, CAPTCHA solved, OTP requested, grievance submitted, status query made or record-creation backend called. No real complaint, external message, medical/legal decision, implementation, commit or push.

<a id="live-original-observation-and-source-limits"></a>

## Live original observation and source limits

**B1:** AIIMS Bathinda's [public Grievance Form](https://aiimsbathinda.edu.in/GrievanceForm.aspx), re-observed **18 November 2026** in an empty browser tab. Institution/page identity, top and lower layout, conditional branch and separate empty status panel were checked through rendered screenshots and accessibility state. Read-only inspection of the visible controls' attributes checked limits; no server validation was exercised. This is a dated observation of a live page with no verified form revision/effective date or pagination, not an immutable downloaded edition.

Only these categorical choices were selected: patient-care/service category, attendant submitter and fee/overcharge-related subcategory. No name, contact, hospital reference, message or other personal value was entered. Selecting those choices was observation, not evidence of a filed grievance. The [source register within the inventory](README.md#originals-editions-and-currentness) owns **B2** committee constitution/order of 20 August 2026, **B3** citizen charter and sole separate **S** Saideep comparator. No new general search or expanded process source.

B2/B3 describe institutional routes and commitments, not acceptance of this particular case. The incomplete individual-handling SOP remains explicit. Committee review in the third week of each month is a cadence, not an individual response SLA. Saideep's counselor/night-manager roles, follow-up and feedback analysis are not Bathinda's assigned case workflow.

<a id="visual-grouping-conditional-visibility-and-requiredness"></a>

## Visual grouping conditional visibility and requiredness

At the inspected desktop layout, the page heading and form title precede the inputs; a separate status-launch button sits above/right of the form. Read the **paired rows left-to-right, then top-to-bottom**:

1. Name / Father Name.
2. Email / Mobile.
3. Full-width grievance category.
4. Subcategory / submitter type, after the patient-care choice.
5. Combined patient-reference / relationship, after the attendant choice.
6. Full-width subject, then full-width message.
7. CAPTCHA image and empty transcription input, then Submit / Reset.

There are **11 business inputs** in this branch. Each has a visible **asterisk**; no numbered entry rows or printed name/signature blocks. This is an entry form, not a multi-row grievance register. The CAPTCHA input has an instructional placeholder; no adjacent asterisk was visible. None of this verifies which blank/invalid values the server would accept or reject. The inspected controls lacked native HTML `required` attributes; other client/server validators may exist and were not tested.

The initial unselected page lacked the patient-care subcategory and patient-reference/relationship pair. Choosing patient care exposed its subcategory; choosing attendant exposed the latter pair. Choosing the fee-related subcategory did not reveal an additional bill, amount, refund or attachment control in the observed state. Do not turn hidden HTML controls for other categories/student/staff branches into simultaneous visible patient fields. Other viewport layouts and branches were not exhaustively traced.

<a id="identity-and-contact-fields-in-visual-order"></a>

## Identity and contact fields in visual order

| Order / exact rendered label | Blank / visible limits | Referent and unresolved meaning |
|---|---|---|
| **1 - Name*** | Single-line empty input; prompt to enter a name. | Submitter context suggests the complainant, not a separately identified patient's name. No explicit split given/family name or identity-verification block. |
| **2 - Father Name*** | Paired to the right of Name; empty single line. | No clarification of whose father or purpose beyond label/context. Do not treat it as the patient's representative, patient identity or authorization signature. |
| **3 - Email*** | Next row left; empty single line. | A supplied contact address is not verified mailbox control, reply delivery or authority to receive patient/staff records. |
| **4 - Mobile*** | Same row right; prompt requests ten digits; visible-control `maxlength` is **10**. | Ten-character input constraint/hint is not tested digit validation, verified possession, preferred channel or communication receipt. |

No displayed length limit or `maxlength` attribute was found for the first three inspected controls. That does not establish unlimited server storage or acceptance. No contact verification, OTP flow or validation message was triggered.

<a id="category-submitter-patient-reference-and-relation-fields"></a>

## Category submitter patient reference and relation fields

| Order / exact rendered label | Observed grouping / choice | Boundary |
|---|---|---|
| **5 - Grievance Related To*** | Full-width selector; selected **Patient Care and Medical Services**. | Topic/category, not a verified service failure or determination of liability. Other main categories remain separate branches. |
| **6 - Sub-Category*** | Left of submitter selector; initial unselected option; selected **Overcharging of fees or unauthorised out-of-pocket expenditure** for inspection. | A complaint classification, not proof a charge is unauthorized. Other displayed patient-care options concern alleged clinical care/delay, emergency/scheme denial, availability of medicines/tests/beds/ambulances, and Other. No local resolution rules established by those labels. |
| **7 - Grievance Submitted By*** | Right of subcategory; selected **Attendant of Patient**. Patient and other institutional user types are separate choices. | Being an attendant/relative is distinct from patient, verified representative and authorized recipient of confidential information or payment. |
| **8 - UHID / CR No. / Admission No.*** | Next row left; **one combined single-line input**. | The label offers identifier alternatives, not a crosswalk or evidence that UHID, CR and admission numbers are interchangeable, unique across facilities or valid for the same record. No separate patient-name/identifier-type selector observed. |
| **9 - Relation with Patient*** | Same row right; placeholder gives Father/Mother/Son examples. | A free-text relationship assertion, not a signed mandate, identity check, disclosure authorization or refund-payee authority. Examples do not establish an exhaustive permitted list. |

No separate department, service date, bill/receipt, disputed amount, assigned reviewer, acceptance or complaint-reference input appears in this inspected entry branch. Those meanings may need supporting context; they are not invented mandatory fields. No initial request/receipt date is entered here, and no generated timestamp/reference was observed.

<a id="subject-message-and-remaining-controls"></a>

## Subject message and remaining controls

| Order / exact rendered label | Observed control / limit | Meaning |
|---|---|---|
| **10 - Subject*** | Full-width single line; visible **Max 60 chars**, initial **0 / 60** counter; `maxlength` **60**. | Short issue title; no factual or legal validation. No sample text was entered to exercise counting. |
| **11 - Message*** | Full-width empty multi-line box with entry prompt; no displayed length limit or `maxlength` found. | Can narrate the concern and requested answer, but no separate requested-resolution/approved-remedy block. No unlimited-length or server-acceptance conclusion. |

Below Message are the CAPTCHA image/transcription input and **Submit / Reset** controls. Their presence does not establish a completed complaint or acknowledgement. No CAPTCHA text was transcribed or solved and neither submission nor verification was invoked.

**Absent from the inspected visible branch:** file upload; evidence checklist; preferred response language/channel; separate consent/representative mandate; response text or attachment; sent/received timestamps; reviewer allocation/acceptance; approved refund/payee; complainant satisfaction; escalation/reopen or final closure control. Header language selection/translation is page presentation, not a stored reply preference. A privacy-policy link is not a case-specific access grant; no uninspected policy contents are assumed.

<a id="separate-empty-status-panel"></a>

## Separate empty status panel

**Know Your Grievance Status** opens a distinct modal. Top-to-bottom: **Complaint No***, then **Mobile No***, then **Get Status / Close**, with an additional close icon. Both inputs remained empty and Get Status was not activated. This establishes a lookup layout, **not** reference generation, authentication sufficiency, actual status values, reviewer assignment, sent response, receipt or closure. No result was obtained or private reference guessed. Do not use the lookup's complaint number as a field on the entry form.

<a id="field-to-record-mapping-and-authority-gaps"></a>

## Field to record mapping and authority gaps

| Meaning | Input or separate record | Reused relationship / limit |
|---|---|---|
| Patient versus submitter | Name/contact and submitter choice versus combined hospital-reference input. | [Patient/admission record](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) is distinct from person raising a concern. Same-name/relationship matching cannot authorize disclosure. |
| Disputed charge versus payment/refund | Category/subject/message may describe supporting bill and receipt references. No structured bill or payment field. | [Bill](../../finance/self-pay/entities/bill.md), [payment](../../finance/self-pay/entities/payment.md) and [receipt/allocation/refund](../../finance/self-pay/entities/receipt-allocation-and-refund.md) keep charged, reported paid, approved remedy and actual returned funds distinct. |
| Representative and permitted response | Relation/contact only; actual identity, mandate, permitted scope and recipient need separate evidence. | [Record authority/release](../../../platform/records/entities/release-authority-custody-and-hold.md) is not replaced by claimed kinship, a phone number or a model's inference. |
| Accepted reviewer, investigation and answer | No case owner/evidence/action/response inputs here. | [Workforce responsibility](../workforce/entities/engagement-assignment-return-and-attendance.md) distinguishes appointed/allocated from accepted case responsibility. Actual review, approved response and receipt require attributed records. |
| Complaint versus incident/appeal/closure | Narrative may refer to another record only where supported. | [Incident/action/verification](../incidents/entities/incident-investigation-action-and-verification.md), insurer appeal, legal claim and patient complaint retain distinct authority and closure evidence. A case status is not prevention effectiveness. |

<a id="one-fictional-attendant-billing-and-refund-concern"></a>

## One fictional attendant billing and refund concern

**Every FIC person, date, identifier, record, message and amount below is invented. None was entered in the live form.** Mock records are narrative supports, not scans, valid hospital identifiers, genuine signatures or proof of any actual payment.

- **FIC-PATIENT-A** is the patient subject; **FIC-ATTENDANT-A** is the complainant and claims to be the patient's son. **FIC-HOSP-REF-A** is an example-only hospital reference of unspecified local type. No equivalence across UHID/CR/admission is assumed.
- **FIC-BILL-A** is a mock bill containing a disputed ₹500 service line. **FIC-RECEIPT-A** is a separate mock receipt described in the account as recording ₹500. Matching amounts alone do not verify payee, payer, allocation, duplicate charging or entitlement to a refund. Source dates, line identity and linkage would require their own evidence in real use.
- **FIC-DRAFT-A**, dated 20 November 2026, requests an explanation of that line and, if an authorized review finds an adjustment due, information about the refund decision. It alleges no established overcharge. No remedy, deduction, compensation or legal outcome is decided.

| Fictional content | Visible input capable of describing it | Context that remains separate |
|---|---|---|
| FIC-ATTENDANT-A's identity/contact | Name, Father Name, Email, Mobile concern the submitter context; father-name referent would need clarification. | No usable contact values supplied in this account or live page. Identity/contact verification and patient authority remain absent. |
| Claimed son of FIC-PATIENT-A, linked hospital matter | Attendant choice, combined reference and relationship input. | Patient's separate identity, validity/type of FIC-HOSP-REF-A, relationship verification, mandate and permitted response scope are unproved. |
| Billing concern | Patient-care/fee-related choices; hypothetical subject **Request explanation of a billed service** (within 60 characters); Message can describe FIC-BILL-A, FIC-RECEIPT-A, disputed line and requested answer. | Bill/receipt and ₹500 are labelled supporting context, not extra input columns or proof the category's allegation is true. No upload control was observed. |

Draft preparation is not submission. The fictional account supplies no filed-record acknowledgement, generated complaint number, accepted reviewer, reviewed evidence or approved refund. B3's acknowledgement commitment and B2's committee constitution cannot fill those event gaps.

<a id="later-fictional-resolution-claim-and-no-answer-report"></a>

## Later fictional resolution claim and no-answer report

Two later mock correspondence items refer to the same concern; they do not establish intermediate hospital events:

| Documentation-only evidence | Preserved assertion | Unproved event / consequence |
|---|---|---|
| **FIC-M2**, 21 November 2026, 10:00: a mock case-file message attributed to **FIC-SENDER-A** says the matter is resolved and a response was sent. | Keep the sender's claim and date intact. The sender has **no established institutional role or authority** in this account. | No authenticated hospital decision, copy/recipient/channel of answer, send/delivery log, approved remedy, live status change or refund. This is not a documented next actor or committee decision. |
| **FIC-M3**, 21 November 2026, 11:00: **FIC-ATTENDANT-A** reports no answer received about FIC-DRAFT-A. | Preserve the complainant's later account alongside M2. | Does not by itself establish whether an authorized answer was sent elsewhere, failed delivery or was never sent. No satisfaction or closure signature inferred. |

No original draft or message is overwritten to reconcile the conflict. **Research stopping state: resolution claimed; authorized answer and receipt unestablished; refund approval/payment unestablished.** These are documentary descriptions, not invented hospital status values or reopen transitions. A bare resolution/sent claim cannot stand in for an answer received by the authorized recipient; receipt would still differ from satisfaction or agreement. Conversely, no-answer testimony alone does not prove wrongdoing or invalidate an unseen decision. There is no patient-safety, clinical or legal finding.

<a id="documented-next-actors-and-ordinary-checks"></a>

## Documented next actors and ordinary checks

B3 names the website/duty office in the Hospital Administration control room as entry routes. B2 supplies the Hospital Administration nodal officer/member-secretary and chaired committee for institutional review of grievances/appeals. Those are the available **documented role routes**, not proof of this case's routing, accepted reviewer, refund delegate, individual reply sender or final closure authority. The full individual-handling/appeal/reopening SOP and acknowledged unresolved owner remain missing. No staff member was contacted. Saideep cannot supply Bathinda's absent case assignment or response receipt.

Ordinary templates and references would separate complaint, acknowledgement, accepted allocation, permitted evidence, review/approved remedy, response copy and correspondence history, received answer, satisfaction and any actual refund transaction. Representative checks establish who may receive what; stable links and original assertions allow the conflict to be examined without rewriting history. No absent field is made compulsory by this research. No model can make an unverified allegation true, infer disclosure authority or certify payment from narrative similarity. No measured advantage warrants another AI hypothesis.

<a id="verification-and-review-stop"></a>

## Verification and review stop

Screenshots and rendered/accessibility state confirmed paired rows, eleven starred business inputs, branch-only fields, displayed subject/mobile limits, empty CAPTCHA and separate two-input status panel. Only category choices changed. The fictional subject fits the displayed limit; FIC-DRAFT-A, M2 and M3 preserve separate authorship/times and no generated acknowledgement, approved remedy, response receipt or actual refund is invented. [Current navigation validation](../../../research/coverage-review.md#current-documentary-validation) owns the latest count. Accepted with source limits; no later grievance artifact or operational step started.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Feedback and grievances; research only.** These **5 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Complainant, patient and contact purpose | Avoid assuming the submitter and patient are the same person or authorised representative. | Complainant, receiving function, investigating service and response owner |
| Issue, relevant service and submitted evidence | Link the complaint to its subject without automatically converting it into a safety incident. | Complainant, receiving function, investigating service and response owner |
| Receipt, acknowledgement and routing | Separate submission, acknowledgement and accepted responsibility. | Complainant, receiving function, investigating service and response owner |
| Investigation, response and action | Preserve findings, proposed reply and action evidence as different purposes. | Complainant, receiving function, investigating service and response owner |
| Communication, unresolved issue and closure review | Keep delivery or acknowledgement separate from satisfaction or verified resolution. | Complainant, receiving function, investigating service and response owner |
