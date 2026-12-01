# Storage request trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="barc-external-component-storage-and-de-reserve-form"></a>

# BARC external-component storage and de-reserve form

**18 November 2026 — first documentary tranche accepted with source and local-applicability limits.** The [candidate inventory](README.md) is accepted with source limits. This owns the observed B-S fields, role distinctions and two fictional cases; no additional entity page or AI hypothesis. Patient /hospital case record /requesting doctor are our descriptive terms; printed source labels remain unchanged.

<a id="exact-source-and-visual-check"></a>

## Exact source and visual check

**B-S:** Bhabha Atomic Research Centre Hospital, Pathology Unit–Blood Bank, [BLOOD/BLOOD COMPONENTS STORAGE FORM, original one-page blank](https://www.barc.gov.in/bmg/md/html/bloodbank/STORAGE_REQUEST.pdf#page=1). Retrieved18 November2026:80,755 bytes; SHA-256 `c58ce48ebd6e7dc7b82b80db638cd88c484b994635cd553615def8245fa9ee1c`. Full page rendered and visually read, including lower section and bottom lines. No printed form code, revision/effective date or independent current acceptance instruction verified.

**B:** own [Blood Transfusion Services User Manual2023–2024](https://www.barc.gov.in/bmg/md/html/bloodbank/BLOOD.pdf#page=10),17pp; PDF p10 /printed9 and cover p1 visually checked. Retrieved18 November2026:693,361 bytes; SHA-256 `404b11d6404f55bf369f996bef8858a7cc6d8184dea23e0d3e7e1ff7e9f4e04b`. Cover names Head Pathology Unit /Hospital Transfusion Committee authorization. The year range is not an established expiry or present revalidation. Browser PDF retrieval failed in this pass; direct original-host downloads yielded readable PDFs.

P10 describes outside procurement: blood-centre staff check availability and issue Form2; the relative procures the component. A completed storage request accompanies a component sent for storage. If no longer used for that patient, the treating doctor fills the lower half for de-reserving. It does not assign the upper signatory's exact staff grade or identify a bottom-block signatory. No clinical directions elsewhere on the page are adopted here.

The [inventory's separate regulator retrieval gap](README.md#source-roles-and-original-artifacts) remains: merged-rule download was not readable. National historical storage-approval material is not a current legal determination or evidence of BARC's approval category. No national blank is substituted for this institution's records.

<a id="visual-order-and-notation"></a>

## Visual order and notation

Read top-to-bottom, left-to-right within each row. Headings and preprinted statements are distinguished from entry spaces. “Date” stays date; no format, time zone, precision or timestamp is invented. Blank prompts alone do not establish field-by-field mandatory status: B p10 calls for a completely filled storage request, while the lower half is conditional on non-use. No asterisks, validation rules or electronic enforcement are shown. Requiredness of individual conditionally inapplicable entries remains unknown. Printed wording/spelling below is retained.

Before the patient table, hospital/pathology-unit headings and the form title are followed by the printed scope line **(For storage of Blood/Blood component issued by outside blood bank )**. These are source context, not filled supplier or acceptance fields.

<a id="patient-reference-group"></a>

## Patient reference group

| Order /exact label | Observed layout and meaning | Attribution /limit |
|---|---|---|
| 1 **PATEINT’S NAME**; **(Full Name In Capitals)** | Top table, left label; wide right area above **NAME /MIDDLE NAME /SURNAME** subdivisions. | Explicit capital-letter instruction; no assumption that patient writes it. Name is not the unit/request number. |
| 2 **AGE** | Next row, left prompt and blank. | No printed age unit, date-of-birth field or accepted precision. |
| 3 **SEX** | Same row, next prompt and blank. | No printed choices or coding. |
| 4 **CHSS No** | Same row, larger reference space. | Patient-system reference; issuer/format and equivalence to case/IPD/UHID numbers not established by this blank. |
| 5 **WARD** | Rightmost prompt/blank. | Location context, not signed ward receipt or a named responsible doctor. |

No separate hospital case-record number, request ID, patient-sample accession or crossmatch-report number is printed here. Reuse of a name/CHSS value requires source association; similarity alone is not matching proof.

<a id="storage-request-and-requester-group"></a>

## Storage request and requester group

**STORAGE REQUEST** is the next heading. Each table row below has its label left and an entry space right.

| Order /exact label | Fact the space could carry | Attribution /limit |
|---|---|---|
| 6 **NAME OF ISSUEING BLOOD BANK /WITH LICENCE NUMBER** | Outside supplier's name and licence reference in one space. | Supplier provenance; not BARC's licence, current licence validation or permission granted by this form. |
| 7 **CROSS MATCH REPORT DATE** | Date attributed to the report. | Report date is not report ID, sample collection time or storage acceptance. No report issuer/signature space here. |
| 8 **COMPONENT (WB/PRBC/FFP/PLT)** | Component type; four abbreviations printed. | Not a unit identifier or documented clinical selection. No quantity/volume field in this row. |
| 9 **BLOOD UNIT NO** | Physical component-unit reference. | Not donor identity, consumable lot, sample accession, referral number or issue-slip ID. No barcode/issuer rule shown. |
| 10 **BLOOD GROUP** | Group entry. | Not evidence of independent verification or compatibility/release decision. No value supplied in our cases. |
| 11 **DATE OF ISSUE** | Issue date in outside-component context. | Layout suggests supplier issue, distinct from bottom **Bag issued on**; issuer/event association needs original label/issue record. Not explicitly timestamped. |
| 12 **DATE OF EXPIRY** | Component expiry date. | No time, format or validity/reuse decision supplied by this date alone. |
| 13 **DURATION OF STORAGE /(approximate)** | Requested approximate duration. | No printed hours/days unit, numeric format or actual start/end interval. No calculated elapsed time. |
| 14 **REQUESTED BY:** / **SIGNATURE:** | Separate lines, left/right beneath table. | Apparent requester name and signature; no grade, registration number, countersignature or accepted designation printed. B p10 does not expressly restrict this upper signer to treating doctor. |
| 15 **DATE:** / **TIME:** | Next left/right lines of the same requester block. | Layout associates them with this request/signature, not automatic component-arrival or storage-acceptance time. Signature time versus preparation time is not specified. |

<a id="conditional-de-reserve-group"></a>

## Conditional de-reserve group

The intervening printed instruction conditions this section on the bag no longer being required by the patient. It is not an unconditional record of cancellation.

| Order /exact label | Observed place /meaning | Attribution /limit |
|---|---|---|
| 16 **DE-RESERVE REQUEST** / **DATE:** | Heading left; date prompt right, above lower table. | Request-section date, not physical return date; relationship to the repeated requester date below is unspecified. |
| 17 **Above bag was sent to the Blood Bank for storage on /Date** | First table row; blank right. | Retrospective sending-date assertion by lower requester. “Sent” does not establish receipt or acceptance. “Above bag” points back to upper unit, not a new printed unit field. |
| 18 **This unit is no longer required for this patient due to the /reason** | Next row; reason space right. | Allocation/non-use explanation; not a clinical finding or certified disposition. |
| 19 **Blood bank is requested to utilize it as appropriate.** | Preprinted full-width statement, no separate choice/decision space. | Request language. No accepted reuse, new recipient, safety approval or discard authority follows from it. |
| 20 **REQUESTED BY:** / **SIGNATURE:** | Separate left/right lines below table. | B p10 assigns this lower-half completion to treating doctor; signature attributed to that request, not a blood-bank reuse decision. Named/delegated doctor and actual signature remain unverified. |
| 21 **DATE:** / **TIME:** | Next left/right lines. | Lower requester attribution date/time. No rule says it equals heading date, sending date or later action date. No timing arithmetic. |

<a id="blood-bank-action-group"></a>

## Blood-bank action group

**FOR BLOOD BANK:** is the bottom heading. It identifies the responsible organizational side, not an individual signatory.

| Order /exact label | Layout /proposed event reference | Limit |
|---|---|---|
| 22 **Accepted for storage on:** | Left date line. | Place to record acceptance, separate from upper request. No printed name, signature, time, quantity or stock-entry reference. Blank is no event; a fictional filled date remains an assertion requiring attribution. |
| 23 **Bag issued on:** | Same row, right date line. | Later blood-bank issue reference, not automatically supplier issue date or ward receipt. Recipient/destination, issuer and issue-register ID absent. |
| 24 **If not utilized, Sent back for de-reservation on** | Next line spanning bottom, ending in a date space. | Neither object sent back nor recipient is named. It might concern returning paperwork to obtain de-reservation; the form/manual do not settle that reading. Do not call it a physical bag-return receipt or final de-reservation acceptance. No individual signature/time here. |

<a id="relationships-the-blank-supports-and-leaves-open"></a>

## Relationships the blank supports and leaves open

The page associates one named patient reference with an upper unit reference and a lower “above bag” request. It supplies no printed count, volume, pack-size unit, split/aliquot ID, pool-membership list or repeat-unit grid. Singular wording does not establish universal one-form-per-unit policy. B-R's requested-unit count remains in its [own inventory row](README.md#candidate-records-roles-and-links); no quantity is imported into B-S.

Supplier issue→storage request→storage acceptance→later issue are different asserted events, not proven events from an empty template. Lower de-reserve request changes the proposed patient allocation; actual unit whereabouts, stock availability, return acceptance, reissue and discard each need separate evidence. Blood group and expiry transcription cannot establish those decisions. Donor provenance and donor-record access remain separate from patient/unit linkage; this page has no donor-identity or access-grant prompt.

<a id="fictional-ordinary-external-procurement-to-storage-case"></a>

## Fictional ordinary external-procurement-to-storage case

**Every FIC token and date below is invented; this is an administrative illustration, not a filled form, actual record or care recommendation.** BARC's published pathway supplies the role context only. Suppose a relative has procured a component from **FIC-SUPPLIER-A** after a claimed Form2 referral, and a storage request accompanies it. No real Form2, supplier receipt, signature or component exists in this research.

| Fictional fact /destination | Source field that could carry it | What remains unproved |
|---|---|---|
| **FIC-PATIENT-A**, **FIC-CHSS-A**, **FIC-WARD-A** | Patient name, CHSS No, WARD. | Match to hospital case record, authorized copying and current ward. Age/sex remain unfilled, not guessed. |
| **FIC-SUPPLIER-A /FIC-LIC-A**; **FIC-UNIT-A** | Supplier/licence and BLOOD UNIT NO. | Licence scope/current validity, authentic supplier unit label, procurement and custody. Tokens are not valid identifiers. |
| Hypothetical report date **19 November2026**, supplier issue date **19 November2026**, expiry date **30 November2026** | CROSS MATCH REPORT DATE; DATE OF ISSUE; DATE OF EXPIRY, respectively. | Authentic report/label, date formats and transcription. Component/group left unfilled pending source; no compatibility or expiry-acceptance inference. No subtraction or claimed storage duration. |
| **FIC-REQUESTER-A**, request **19 November2026**, **11:00** | Upper REQUESTED BY /DATE /TIME; adjacent SIGNATURE remains unfilled. | No upper actor grade established by manual; invented name/time do not prove signature, dispatch or arrival. Approximate duration remains unfilled rather than invent a unit. |
| Suppose a later note asserts acceptance **19 November2026** | Bottom Accepted for storage on. | Actual authorized blood-bank attribution and receipt/stock entry still missing. Bag issued and sent-back lines remain blank; no later ward receipt/administration assumed. |

**Unresolved work /next documented side:** B-S designates the blood bank for the acceptance block; B p10 names blood-centre staff for outside availability/Form2. It does not identify the storage-receiving clerk or individual authorized accepter. Need attributable storage receipt, correct supplier-unit-patient association and local stock/register link, plus genuine request signature. Ordinary request completedness remains unmet in the fiction; this is not a source-compliant completed request or accepted case.

<a id="fictional-allocation-cancelled-and-claimed-returned-unit-case"></a>

## Fictional allocation-cancelled and claimed returned-unit case

**Separate invented case:** **FIC-PATIENT-B /FIC-CHSS-B /FIC-UNIT-B**. Suppose a claimed upper request and acceptance are dated **20 November2026**; a claimed later issue is dated **21 November2026**. These could occupy the corresponding upper request, bottom acceptance and **Bag issued on** date spaces. Their existence, actor attribution and stock links are not proven by this narrative.

A fictional treating doctor **FIC-DOCTOR-B** now states the unit is no longer allocated to that patient because **“administrative request cancelled.”** The lower reason space could carry that explanation; REQUESTED BY could carry the doctor token, with lower DATE **21 November2026** and TIME **14:00**. The section-heading DATE could also carry the request date, but the blank does not define their relationship. Signature is **unfilled and unproved**. The earlier sending date, if supported by a genuine dispatch record, belongs in the “sent … for storage” row; it is not overwritten with the cancellation date.

A separate fictional message claims **“unit returned to blood bank.”** There is no unambiguous physical-return receipt field here. The bottom sent-back date **must not be repurposed** to certify that claim: its object/direction are unspecified. No arbitrary return time, receiver, condition, reuse eligibility or disposal result is invented. A de-reserve request may arise without a physical return when a unit remains in storage; this separate case's claimed issue/return needs its own evidence.

**Unresolved work /documented actor:** treating doctor is the manual's lower requester. A genuine request/signature could seek removal of the patient allocation; blood-bank acceptance of that request, the physical unit's receipt and any disposition remain unproved. Need the authorized receiver's attributable return receipt, original issue and stock references, local decision record/authority and resulting stock allocation or final disposition. No reviewed source identifies that local decision-maker by name/grade. The printed utilization request does not establish accepted safe reuse, a new patient allocation or discard. Work remains unresolved, rather than closed by the cancelled allocation or returned-unit claim.

<a id="ordinary-controls-and-ai-assessment"></a>

## Ordinary controls and AI assessment

An ordinary template can separate the two requester blocks from blood-bank dates, retain source references, flag missing/ambiguous identifiers and compare copied unit/report/expiry dates with their originals. An authorized person still confirms association, correction and action. No printed date-format rule or clinical expiry threshold is supplied here. Templates and transcription checks cannot create a signature, prove custody or decide reuse.

No measured local transcription burden, error rate, review effort, baseline failure or model comparison is available. AI extraction might be evaluated later against manual/template checks on authorized material, including ambiguous dates and identifiers, but no evidenced advantage warrants a new hypothesis now. Fabricating missing values or treating text extraction as permission would defeat the task. All37 local hypotheses remain U; no automatic matching, eligibility, release or stock action proposed.

<a id="later-staff-evidence-and-review-stop"></a>

## Later staff evidence and review stop

| Question | Missing local evidence |
|---|---|
| Which current form/version applies, and who signs each block? | Controlled template/instructions, upper requester delegation, lower treating-doctor authority and identifiable blood-bank recorder/acceptor. |
| What does bottom “sent back” refer to, and who receives it? | Local explanation and matched form/dispatch/receipt specimen; distinguish paperwork from bag, request from decision. |
| How is a storage receipt tied to a supplier unit and patient case record? | Authorized source matching, genuine supplier/report records and attributable receipt/stock-entry references. |
| How are unused returns and cancelled allocations resolved? | Separate issue/return records, receiving acknowledgement, delegated decision and stock/disposition linkage; no eligibility criteria requested here. |
| How are date corrections, quantities and variants represented? | Accepted format/precision, correction history, stock unit/volume convention and any actual split/pool linkage specimen. |
| Who may see donor provenance? | Local access/delegation and audit evidence, distinct from a unit reference in the patient's case record. |

Reuse [patient](../../patient-access/registration/entities/patient.md), [facility/party roles](../../organisation/facilities/entities/establishment-parties.md), [case-file custody/authority](../../../platform/records/entities/release-authority-custody-and-hold.md) and [operational homes](../../catalogue.md#operational-entity-group). All blood-specific fields and cases stay in this trace. Full-page visual order, all prompts and case mappings checked; no arithmetic used. Navigation result is recorded in the [current review](../../../research/coverage-review.md#current-documentary-validation). Accepted at documentary level; missing local receipt/reuse/discard records remain open without another generic search loop. No real patient/unit/donor data, contacts, clinical/legal decisions, live systems, implementation, commits or pushes; first customer/product remains open.
