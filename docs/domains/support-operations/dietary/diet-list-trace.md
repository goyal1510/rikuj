# Diet list trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="deoghar-diet-list-visual-fields-and-changed-ward-allocation"></a>

# Deoghar DIET LIST visual fields and changed ward allocation

**18 November 2026 — first dietary documentary tranche accepted with source limits.** The [candidate inventory](README.md) is accepted with source limits. This owns D p43 fields and one fictional preparation/change case. It is an actual blank attached to a **printing quotation**, not verified current ward use, an issued indent or completed service. No clinical nutrition interpretation, real records, contact, submission, implementation, commits or pushes. Customer/product remains open; no new AI hypothesis.

<a id="exact-original-and-separate-comparison-sources"></a>

## Exact original and separate comparison sources

**D:** AIIMS Deoghar, [Invitation of quotation for Printing of IPD Documents, original54-page PDF](https://www.aiimsdeoghar.edu.in/Content/resources/document/quotation/LPC__Printing_of_IPD_form_at_AIIMS_Deoghar_20230313174634.pdf#page=43). Re-retrieved18 November2026:17,673,248 bytes; SHA-256 `ecad6f359563a143c743de73f7a33dd1aa2d4cdb2c82ba520e90b28a7a195136`, matching inventory. Whole p43 rendered at2400-pixel longest side and visually checked, including grid spans and bottom area. Text extraction is unreliable for labels/spans. P1 dates the quotation13March2023, reference **AIIMS/Deoghar/IPD form/2023-24/01**; Annexure1 p4 item19 says **Diet List (single side)**. These identify procurement, not a printed form's effective date or meal count.

P43 has no independent printed page, form code, revision/effective date or controlled-copy instruction. Current local acceptance, preparation/forwarding SOP and kitchen arrangement remain unverified. Handwritten marks below the patient grid are outside its fields: no identifiers/signatures transcribed, no author/role assigned, and no patient entry, Dietician completion or meal receipt inferred. The specimen remains otherwise unfilled.

**N and T are comparisons only:** retain the [inventory's originals/editions/hashes](README.md#original-sources-editions-and-locators). N2022 public district-hospital guidance p21 /printed7 describes order/slip/aggregation and admission/discharge changes; p26 /12 describes nursing acknowledgement of ward diet supplied. T is Purulia DMGMCH's29December2022 tender, p10 register and p57 monthly claim verification. Neither is a Deoghar enclosure/SOP or evidence of adopted practice. JIPMER's service narrative stays in the inventory; no new sources or broad searching in this trace.

<a id="ward-and-date-fields-in-visual-order"></a>

## Ward and date fields in visual order

Institutional bilingual heading/logo precede the centred underlined **DIET LIST**. They identify the publisher, not an operating-unit assignment or grant.

| Order /exact label | Shape and referent | Requiredness /actor /limit |
|---|---|---|
| 1 **Ward Name** | Left label followed by long dotted line, above grid. | Ward context; no separate establishment/unit code or ward ID. Recorder not named. Not a sending/receiving ward pair. |
| 2 **Date** | Right label/dotted line on same line as Ward Name. | No format, time, meal or “prepared/required/served” qualifier. Do not declare it order, preparation, effective or service date. |

There are no printed mandatory-field symbols or field-specific completion instructions. Blank spaces alone do not establish individual requiredness or accepted format. A heading does not prove the document was prepared/sent or accepted.

<a id="patient-and-bed-columns"></a>

## Patient and bed columns

Reading the grid left to right, these precede diet groups. Repeating unnumbered horizontal spaces are faint; no fixed patient capacity, row-ID convention or completed entries asserted.

| Order /exact header | Shape /subject | Link and limit |
|---|---|---|
| 3 **Bed No.** | Narrow leftmost column; header wraps Bed /No. | Location/allocation reference, not patient or admission identity. No ward-qualified bed-ID format or transfer history. |
| 4 **Patient Name** | Wider next column; patient entry space. | Patient reference, without printed UHID, hospital/IPD/admission number or identity verifier. Namesake/renaming and admission association need separate source evidence. |

Reuse [patient](../../patient-access/registration/entities/patient.md), [admission/bed allocation](../../hospital-care/admission/entities/ipd-admission-and-bed-allocation.md) and [ward assignment/receipt](../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md). A bed can change while the same person/admission continues; a later occupant is not the original person merely because the bed label repeats. These relationships are not completed by this blank.

<a id="diet-grouped-headers-and-blank-shapes"></a>

## Diet grouped headers and blank shapes

Visual vertical boundaries establish **three parent groups, each spanning two child columns**. Optional and signature are outside them. Below, ↵ denotes a visible line break in transcription, not a printed arrow.

| Order /parent text | Child headings left→right | Observed shape /limit |
|---|---|---|
| 5 **Normal↵Diet** | **Veg**; **Non-↵Veg** | Parent spans its pair only. Two narrow entry columns, no preprinted checkbox/circle or quantity/unit label. |
| 6 **Soft Diet** | **Veg**; **Non-↵Veg** | Separate parent spanning next pair. Not a subcategory of Normal Diet. |
| 7 **Liquid↵Diet** | **Veg**; **Non↵Veg** | Third pair; the visible Non /Veg heading lacks the hyphen shown in the earlier pairs. Do not derive spans from extracted word order. |
| 8 **Optional** | No child headings. | One broad blank column after Liquid Diet. No printed “allergy,” “extras,” quantity, instruction unit or free-text validation rule. Its accepted use remains unknown. |

The grid has **10 leaf columns**: bed and patient(2), three diet pairs(6), Optional(1), signature(1). This is a layout count, not capacity, patient count or meal count. No legend explains whether cells take ticks, numbers, words or another notation, whether choices are exclusive, or whether multiple entries can be valid. No diet selected or interpreted here. Patient-specific diet/allergy instructions would need their authorized clinical source; Optional cannot be assumed to replace it.

<a id="printed-signatory-and-absent-receiving-evidence"></a>

## Printed signatory and absent receiving evidence

Order9, far-right **Sign. of↵Dietician**, occupies its own column with no child headings. It is a **Dietician signing prompt** aligned with the patient grid. It does not name a particular person or establish the required signing frequency, whose instruction is being certified, preparation/checking authority or completed signature. No separate printed name/designation/date/time or attestation text accompanies it.

D names no ward-list preparer, doctor-order author, nurse sender, kitchen receiver, dispatching person or patient server. Do not fill these roles from N. Dietician signature is not the nursing ward-supply acknowledgement described in N, and neither by itself is a patient-level serving/consumption record. [Party roles](../../organisation/facilities/entities/establishment-parties.md) and [authorship/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) remain separate definitions.

<a id="mapping-and-evidence-gaps"></a>

## Mapping and evidence gaps

| Fact to preserve | D can hold | Separate source/record needed |
|---|---|---|
| Ward/location and named patient | Ward Name; Bed No.; Patient Name. | Person/admission association and dated allocation source; not name/bed matching alone. |
| Date and intended diet information | Date, grouped cells, Optional only with accepted local meaning. | Date purpose, meal occasion, authorized current instruction/order, effective date/time, allergy provenance and notation rule. |
| Original versus later instruction/list | No dedicated version/change fields. | Distinct originals, revision relationship, issuer/custodian and attribution; no silent overwrite. |
| Transfer or discharge after list preparation | A fresh draft can describe a later ward/location/name set, but no change reason/effective event field. | Original transfer/discharge source and separate change notice, old/new ward/bed, authorized sender and receiving acknowledgement. |
| Requested, produced, dispatched, supplied, served, returned or billed quantities | No totals, meal-count, dispatch/receipt/served/return or invoice fields. | Meal-specific source, counts/units and independent attributable events; ingredient issue and printing-copy counts are different quantities. |

No request/list ID, order reference, receipt stamp or amended-version acceptance is printed. An added research tracking label must not be represented as an original field. Ward-level supply, actual patient served, consumption, waste and payable contractor entitlement remain distinct. Contractor invoice is not a patient charge; [stock/supplier invoice](../procurement/entities/request-stock-issue-and-supplier-invoice.md) and [patient bill](../../finance/self-pay/entities/bill.md) stay separate.

<a id="one-fictional-ward-list-preparation-with-transfer-and-discharge"></a>

## One fictional ward-list preparation with transfer and discharge

**Every FIC token, event, draft and count below is invented.** They illustrate missing associations, not actual Deoghar workflow, issued forms or served meals. No diet categories are selected and no signatures made.

A fictional preparation account holds three distinct people/admissions associated with **FIC-WARD-A** before either later event. Their identifiers below belong to a **separate mock admission/allocation ledger**, not fields added to D. Research draft label **FIC-LIST-A0** is also external to D; preserve that original instead of overwriting it.

| Fictional person /admission | Initial allocation source | Facts that an initial D-like draft could carry |
|---|---|---|
| **FIC-PERSON-1 /FIC-ADM-1** | Mock allocation assigns **FIC-BED-A1** in FIC-WARD-A. | Patient Name /Bed No.; shared Ward Name. |
| **FIC-PERSON-2 /FIC-ADM-2** | Mock allocation assigns **FIC-BED-A2** in FIC-WARD-A. | Same corresponding prompts, separate row. |
| **FIC-PERSON-3 /FIC-ADM-3** | Mock allocation assigns **FIC-BED-A3** in FIC-WARD-A. | Same corresponding prompts, separate row. |

The common fictional list Date is **21November2026**, retained only as a date written on this draft. Its preparation/required/service meaning is unresolved; no meal or time is inferred. Authorized diet-order sources and a notation convention would be needed to complete the diet cells; they stay unfilled here. The imagined compiler is not assigned a Deoghar staff role because D does not document one. FIC-LIST-A0 is unsigned preparation evidence, not a complete accepted list/indent.

After this preparation, a **mock transfer source FIC-TRANSFER-1** states that FIC-PERSON-1/FIC-ADM-1 moves to **FIC-WARD-B /FIC-BED-B7**. A separate **mock discharge source FIC-DISCHARGE-2** states FIC-PERSON-2/FIC-ADM-2 leaves inpatient care. Both are narrative assumptions in the fiction, not records received or verified by us. Neither changes the identity of FIC-PERSON-3, who remains allocated to A3 in the fictional cohort. No old bed is reused to identify anyone else.

The preparation account preserves A0 and the two event references, and proposes a later external draft label **FIC-LIST-A1** with only the remaining cohort person's A-ward row, not a claim about the full ward census. A separate B-ward draft contribution could carry PERSON-1/B7, but **Ward B's complete list/census is unknown**. D can describe that proposed location/name state; it cannot document why/when an earlier meal instruction ceased, the event's sender, an accepted amendment or a receiving kitchen's update. Admission IDs and event references remain in the separate ledger/change account. No modification is treated as accepted, and no Deoghar cancellation or new indent is fabricated.

**Fictional count check:** denominator is exactly the three people in this illustrative A0 cohort, not all patients/rows/beds in either ward or hospital. Initial A cohort3; later allocations A1 plus B1 plus discharged1 =3. Fictional continuing inpatient cohort is2; that is **not** two meals, trays or diets supplied. The transfer changes ward allocation without creating a new person; discharge changes this cohort's inpatient status. No category totals, meal counts, production reductions, food returns, waste or billed units follow from that arithmetic. No unobserved kitchen transaction is recorded by subtracting a person.

**Last supported preparation state:** original draft, mock identity/allocation/event references and proposed later drafts remain distinguishable; diet details, signatory, effective meal, change route and receipt are unresolved. D identifies only the Dietician signing column, not who accepts a transfer/discharge amendment. An authorized local preparation/change SOP and attributable sender/receiver records are needed to identify the next Deoghar actor and establish progress. No kitchen acceptance, patient service, signed ward receipt, food waste or paid bill invented.

<a id="separate-national-and-contractor-comparison-paths"></a>

## Separate national and contractor comparison paths

| Comparator path | What it adds | What it does not establish for the fiction or Deoghar |
|---|---|---|
| **N p21 /printed7** | Nursing slip derived from order, dietician aggregate, and on-duty nursing verbal/written admission/discharge addition/omission to kitchen. | Not an obtained Deoghar change blank or local actor assignment. Transfer handling and acknowledgement of a specific amended slip are not established by this passage. |
| **N p26 /printed12** | Nursing acknowledgement on diet slip/register for diet supplied to ward after distribution/tray collection. | **Ward-supply acknowledgement is not acknowledgement of the earlier change notice.** It is not D's Dietician field or proof that a specific person was served. |
| **T p10 /p57** | Patient/registration/category/date and meal occasions, indent placed/received/countersigned prompts; contractor register/requisition/claim comparison and service certification. | Tender intent at Purulia, not Deoghar adoption or actual contract. Meal-specific reconciliation would need defined meal/quantity evidence; the fiction supplies none. Certification, contractor claim, accepted invoice, patient charge and payment remain different. |

A real later evidence chain would need the correct source instruction and allocation, a versioned change notice tied to original list/person/meal context, acknowledged receipt/accepted update by the responsible local actor and separate actual supply/service evidence. These are **evidence questions**, not mandatory fields or a universal process added to D. N and T do not complete the fictional chain. JIPMER's narrative likewise remains separate.

<a id="ordinary-controls-ai-assessment-and-later-questions"></a>

## Ordinary controls AI assessment and later questions

Ordinary templates can preserve parent/child column spans, keep patient/admission references beside bed allocation in supporting records, distinguish versions and check cohort counts. Source comparison and authorized review establish current diet facts and accepted changes; attributable receipts establish handoffs. Counting rows cannot determine meals, entitlement, safe food reuse or payable units.

No measured local error/burden or advantage over these controls is available. No AI hypothesis is warranted; all37 remain U. Do not infer clinical diet categories, resolve identities by bed/name alone or treat extraction/counting as completed receipt/service.

Later questions: current approved Diet List and cell/Optional notation; who prepares/checks/signs and when; how date maps to meal/effective time; where patient/admission/order references live; how transferred/discharged patients and revised instructions are communicated and acknowledged; who accepts unresolved changes; and what distinct records show supplied/served/returned meals and certified versus paid quantities? No staff contact initiated.

<a id="review-stop-and-validation"></a>

## Review stop and validation

Whole p43 visually checked: three two-child groups, ten leaf columns, dotted ward/date lines, blank grid and separate signature prompt. Fictional3→1+1+1 cohort accounting checked without deriving meals or transactions. Source versions and field/relationship definitions remain here and in reused homes; no further field trace started. Navigation result lives in the [current review](../../../research/coverage-review.md#current-documentary-validation). Accepted at documentary scope; no further generic dietary search before a concrete current local lead.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Dietary requests and supply; research only.** These **5 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Patient, stay and ward association | Associate the intended recipient without using a bed as patient identity. | Care team, ward and dietary service |
| Diet instruction and relevant version | Link the responsible clinical instruction; no diet or nutritional recommendation is made. | Care team, ward and dietary service |
| Meal or service period and quantity | Keep requested coverage and supply quantities interpretable. | Care team, ward and dietary service |
| Request, change and communicated cancellation | Preserve change timing and who was informed. | Care team, ward and dietary service |
| Supply, ward receipt and exception | Distinguish preparation, delivery, accepted receipt and reported patient consumption. | Care team, ward and dietary service |
