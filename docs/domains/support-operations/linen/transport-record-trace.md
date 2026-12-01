# Transport record trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="aiims-linen-transportation-record-fields-and-partial-return"></a>

# AIIMS linen transportation record fields and partial return

**18 November 2026 — first documentary tranche accepted with source limits.** The [candidate inventory](README.md) is accepted with its source limits. This owns the exact A transportation blank and one fictional outbound/return reconciliation. It remains a **revised-tender sample**, not actual AIIMS movement, accepted stock, current contractor performance or a paid service. No actual patient/staff/contractor data, contacts, submissions, washing/clinical/technical decisions, implementation, commits or pushes. Product/customer remains open; no new AI hypothesis.

<a id="exact-original-and-documentary-context"></a>

## Exact original and documentary context

**A:** AIIMS New Delhi, [Corrigendum-III and revised tender document, original 123-page PDF](https://www.aiims.edu/images/pdf/tender/Corrigendum12.pdf#page=79). Cover **F.No.02/H/Laundry Services/25-26**, 11 June 2025, CPPP **2025_AIMSD_858227_1**. Re-retrieved 18 November 2026: 2,285,627 bytes; SHA-256 `ac84d213174ee2d442f7be973a70b3131942afa2fb68e0b7f344a99c0bf8e3f1`, matching the inventory. Whole PDF p79 /printed78 rendered at 1800-pixel longest side and visually checked. The chosen record is the **last table on that page**, within Annexure III. Original unchanged; temporary source/render copies removed after checks.

Use PDF pp65/printed64,72/71,73/72 for administrative context; pp79–80/78–79 for transport versus rewash/quality records. This revised procurement concerns equipment and proposed laundry operations, not a verified award/operating arrangement. Corrigendum12 is the URL filename, while cover says Corrigendum-III. No independent transport-form code/revision/effective date or later accepted local form verified. [H Saideep policy and P Patna price schedule](README.md#original-sources-and-precise-scope) stay separate comparators; no further generic search.

<a id="heading-grouping-and-row-structure"></a>

## Heading grouping and row structure

Page heading is **Annexure III – Checklist for Laundry Records Management**. The selected bullet/underlined heading reads **Record of Transportation of Linen from Laundry to wards and vice versa**. This covers movement in both directions as a topic, without selecting a direction for any entry.

The table has **six header columns and one blank body row**, not a displayed multi-entry register or numbered movement sequence. A single sample row does not establish one-form-per-trip, one-item-per-trip, allowed continuation pages or how repeated transactions are recorded. The last two columns each combine name and signature within one cell; they are not parent/child groups or separate acknowledgement/date blocks.

Other checklists above this table are distinct records. For example, a manufacturing lot/batch label elsewhere on the page belongs to the chemical-label template, **not a linen batch-ID field**. Adjacent templates must not be imported to fill missing transport fields.

<a id="date-time-item-and-quantity-fields-in-visual-order"></a>

## Date time item and quantity fields in visual order

| Order /exact header | Observed blank /referent | Supported limit |
|---|---|---|
| 1 **Date** | First narrow column; one empty cell. | No format or event qualifier. Does not specify departure, arrival, entry, delivery or signature date. |
| 2 **Time** | Next narrow column; one empty cell. | No format, zone, precision or clock/event rule. One time space cannot by itself establish both dispatch and receipt times. No elapsed-time calculation. |
| 3 **Name of Item** | Wider next column; one empty cell. | Item-description prompt, not individual tagged piece, stock code, size, patient, batch or load ID. No preprinted item list or identifier validation. |
| 4 **Quantity** | Next narrow column; one empty cell. | **No printed unit**, pack/set conversion, clean/soiled split, sent/received pair, discrepancy or accepted-quantity field. Do not assume pieces, kilograms, sets, trips or billable units. |

There are no printed required-field symbols, quantity limits, date masks or field-level completion instructions. The tender's record/signature requirements below supply process context, not electronic validation or a rule that an incomplete row was accepted.

<a id="received-and-delivered-attribution-fields"></a>

## Received and delivered attribution fields

| Order /exact header | Observed grouping | What it can and cannot establish |
|---|---|---|
| 5 **Received by (Name & Signature)** | Fifth column, header wraps; a combined empty cell. | Prompt describes a receiver. A genuine attributable entry might support that person's receipt assertion for the specified event/quantity, subject to authority/scope verification. Empty cell is no receipt; name alone is no signature. No separate unit/department/role/condition/approval/time space. |
| 6 **Delivered by (Name & Signature)** | Sixth/final column; combined empty cell. | Prompt describes a deliverer. Not an automatic vendor, laundry manager or ward nurse; local role/authorization and event context are needed. A delivery assertion alone does not establish acceptance at the destination. |

**Visual order is Received by before Delivered by**, regardless of physical transport chronology. No separate preparer, counter-signatory, verifier or “satisfactory” checkbox appears in this row. A receiver signature does not automatically certify quality, complete return of an earlier lot, laundering success, legal liability, ownership transfer or payable service. If sender and receiver assert different counts, the one Quantity cell does not resolve the difference or authorize replacing either assertion.

<a id="missing-movement-context-and-source-specific-parties"></a>

## Missing movement context and source-specific parties

The heading contains “Laundry,” “wards” and “vice versa,” but the row has **no explicit From/To facility or ward, direction selector, clean/soiled/rewash/condemned state, movement/receipt number, original-return reference, physical-piece/batch tag, remarks/discrepancy or attachment field**. The original and supporting context must remain distinguishable; adding a research reference does not make it a mandatory original field.

A p65 clause 18 calls for department-wise collection/distribution/condemned-item records signed by vendor representative and department official handling transactions. Clause 16 separately calls for concerned-area Sister-in-charge logbook certification after collection/distribution. That certification is not printed into the transport signature cells. Clause 17 directs irreparable-damage reporting to Laundry in-charge (AIIMS). A p72 assigns condemnation/replacement to the institute; p73 distinguishes bidder inventory/defect records and authorized AIIMS indenting. These are **proposed tender responsibilities**, not current names/delegations, completed signatures or a decision on a particular discrepancy.

A p80 has a separate rewash quantity/attribution record and user-department condition/comments record. Their headings do not establish how this row links to them. H's count/tally, supervisor replacement and committee-disposal roles remain [its own policy](README.md#positive-documentary-paths), not an AIIMS delegation. P's per-piece quotation remains its own commercial comparator.

<a id="field-to-record-relationships"></a>

## Field-to-record relationships

| Meaning needed | Transport row can hold | Separate supporting evidence /gap |
|---|---|---|
| When/what/how much was asserted | Date, Time, Name of Item, Quantity. | Event semantics, unit/item dictionary, count method and who recorded it. |
| Who delivered and who received | Two name/signature cells. | Authority, affiliation, actual execution and accepted scope; no automatic joint agreement if quantities differ. |
| Outbound versus clean return | Heading is bidirectional only. | Origin/destination, direction/state and link to original collection. Clean is a reported condition, not safe reuse/sterile release proof. |
| Same pieces versus repeated service | Item/quantity only. | Physical-cohort identity, partial returns, rewash subsets and unresolved whereabouts; no tag or batch map provided. |
| Ward stock versus transactions | No balance/par field. | [Stock/issue ledger](../procurement/entities/request-stock-issue-and-supplier-invoice.md), [ward custody](../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md) and accepted postings. Dispatch/return is not patient use. |
| Exception, disposal or supplier payment | No decision/invoice/settlement block. | [Exception/condemnation scope](README.md#candidate-records-meanings-labels-and-links), [agency service/payment](../workforce/entities/engagement-assignment-return-and-attendance.md#service-acceptance-and-payment-links) and authorized actual decisions. No automatic loss, liability, write-off or deduction. |

<a id="one-fictional-outbound-and-partial-return-custody-example"></a>

## One fictional outbound and partial-return custody example

**All FIC identifiers, actors, dates, times, pieces and records are invented.** No original form is filled or signature drawn. Supporting research context defines **FIC-WARD-A** and **FIC-LAUNDRY-A**, item **FIC-ITEM-A (bed-sheet type)** and one cohort of **ten distinct reusable articles**, counted in **pieces solely for this example**. This is not a claim that A specifies pieces, tags each sheet or maps all sheets to patients. The supporting account assumes the subgroups below are disjoint and traceable within that cohort; real evidence would need to establish that association.

Date/time below are action times asserted by the respective fictional notes, not an interpretation mandated by the blank. FIC references, endpoints, direction, unit and condition live in this **supporting account**, not invented columns on the source. Fictional signed/attributed notes are narrative assumptions only; there are no actual staff signatures or records.

| Supporting assertion /fictional attribution | Date /time | Count and meaning | Relationship to source row |
|---|---|---|---|
| **FIC-D0**, dispatch assertion by **FIC-WARD-DELIVERER** | 20 November 2026, 09:00 | **10 pieces** sent A→laundry, described as used linen. | Date/Time/item/Quantity and deliverer cell could carry that assertion; receiver cell remains unproved. Endpoint/state/unit are separate context. |
| **FIC-A0**, receipt assertion by **FIC-LAUNDRY-RECEIVER** | 20 November 2026, 09:30 | **9 pieces** acknowledged received from D0 cohort. | A separate receipt assertion, not a rewrite of D0's 10. No jointly agreed Quantity invented. **1-piece difference remains unresolved.** |
| **FIC-H0**, holding/count note by **FIC-LAUNDRY-HOLDER** | 21 November 2026, 10:00 | **2 of those 9 received pieces** reported held for rewash; remaining 7 form the first return group. | Separate status/count evidence, not an extra transport receipt or new stock. Transport row lacks hold/rewash/link fields. No washing method or release decision assumed. |
| **FIC-D1**, first return delivery assertion by **FIC-LAUNDRY-DELIVERER** | 21 November 2026, 11:00 | **7 pieces** sent back to ward, reported clean. | Separate return assertion; not proof ward accepted them. |
| **FIC-A1**, first return receipt by **FIC-WARD-RECEIVER** | 21 November 2026, 11:15 | **7 pieces** acknowledged back at ward, associated with D1. | Separate attributable fictional receipt. Reported clean/custody is not clinical/technical suitability, reissue or patient use. |

**First reconciliation, for these ten original pieces only:** laundry acknowledged 9 = first ward return 7 + held 2. Original dispatch 10 = returned 7 + located-held 2 + unmatched 1. The 9 receipt, 7 return and 2 hold must **not be added as new pieces or three independent cohorts**. Three original pieces are not yet acknowledged back at the ward, but two have a reported location/status; only one is an unresolved dispatch–receipt difference. Neither that difference nor “not yet back” proves loss, damage, theft, condemnation or responsibility.

The example then assumes two new, separately attributed notes, preserving all earlier assertions:

| Later supporting assertion | Date /time | Effect within same original cohort |
|---|---|---|
| **FIC-D2**, FIC-LAUNDRY-DELIVERER reports later delivery of the **same 2 held pieces**, now described as clean. | 22 November 2026, 10:00 | Delivery claim only until separately received; no stock addition or extra original pieces. |
| **FIC-A2**, FIC-WARD-RECEIVER acknowledges those **2 pieces**, linked to D2/H0. | 22 November 2026, 10:15 | In the fiction, ward-return total becomes **9 = 7+2**, held becomes 0. Original 10 = ward-return 9 + unresolved 1. |

This later receipt reduces the **not-yet-returned count from 3 to 1**; it does **not** resolve or erase the original D0/A0 difference. Earlier 7-piece return stays 7, original dispatch stays 10 and original laundry receipt stays 9. No historic handoff is overwritten to “balance” the account. No kilogram, bed, patient episode, processing-cycle count, billable unit, elapsed duration or monetary adjustment is derived.

**Stopping state and next actor:** the fiction accounts for 9 returned pieces and 1 unmatched difference, with no actual facility record or attribution. The source row cannot establish who resolves that difference. A's intended path points to vendor representative/department transaction official and separate Sister-in-charge logbook certification; local authorized count/exception review and acknowledged evidence would be needed to determine actual location/disposition. Irreparable damage would have a separate reporting route; no damage is assumed here. Institute condemnation or commercial recovery requires separate attributable decisions and applicable contract evidence, not this arithmetic. H's committee and P's price schedule do not close the case.

<a id="stock-service-and-condemnation-boundaries"></a>

## Stock service and condemnation boundaries

The record concerns custody assertions, not complete ward on-hand balance or replenishment. [Asset/service/readiness](../equipment/entities/asset-service-and-readiness.md), [party roles](../../organisation/facilities/entities/establishment-parties.md) and [record authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) remain reused homes. The returned cohort has not been reissued or linked to a patient. Rewash is repeated handling of existing articles, with no billing consequence assumed. Condemnation, replacement receipt, stock adjustment, accepted service invoice and actual payment need their own source records. Ordinary clean return is not CSSD sterile release; [OT/CSSD custody](../../hospital-care/surgery-and-cssd/entities/slot-set-and-return.md) applies only where meanings fit.

<a id="ordinary-controls-ai-assessment-and-later-questions"></a>

## Ordinary controls AI assessment and later questions

Ordinary transaction references, explicit unit/direction context, paired attribution, preserved originals and subset counts are the baseline. Authorized review establishes whether two assertions concern the same movement and articles; a discrepancy remains open until evidence explains it. A template cannot turn an empty signature, matching total or reported condition into accepted service, safe reuse or liability.

No measured task burden, matching-error rate or advantage over these controls is available. All 37 local hypotheses remain U; no new AI task is warranted. No automatic count-to-payment, loss classification or write-off proposed.

Later questions: current accepted transport/return form and unit dictionary; Date/Time event/clock meaning; how item, endpoints, direction and condition are recorded; how original collection, partial receipts, holds and later returns link without duplication; whose signature acknowledges what quantity/quality; who owns an unmatched count and records accepted resolution; and which separate authorizations govern condemnation, stock change and invoice/payment? No contact initiated. Seek a concrete local artifact, not another broad search.

<a id="review-stop-and-validation"></a>

## Review stop and validation

Whole source page visually checked; selected heading, six-column order and single blank row confirmed, with unrelated adjacent fields excluded. Fictional disjoint-cohort arithmetic and later-receipt history checked: 10=7+2+1 and10=9+1, no duplicated physical pieces or invented transaction outcome. Local navigation result lives in the [current review](../../../research/coverage-review.md#current-documentary-validation). Fields/mappings stay here; no later artifact trace or operational step started. Accepted with source limits; further linen research waits for a concrete local lead.

<a id="common-support-operations-working-field-concepts"></a>

## Common support operations working field concepts

**23 November 2026 — Linen and laundry custody; research only.** These **6 grouped concepts are C: common working candidates**, not observed form columns, required inputs or database fields. The source-specific observations elsewhere in this owner retain their own scope and labels; broad source headings do not prove these detailed concepts. [Shared support flow and logical mappings](../working-inventory.md#support-operations-working-inventory) explain how this group connects to care and finance. One person may perform several functions; applicability depends on the services offered.

| Candidate field concept | Meaning and purpose | Maintaining or supplying function |
| --- | --- | --- |
| Sending and receiving parties and locations | Identify independent custodians and the relevant sites. | Sending area, transport and laundry or contractor |
| Linen category, quantity and unit | Make counted items or packages distinguishable without assuming their contents. | Sending area, transport and laundry or contractor |
| Dispatch and custody handover | Attribute the movement and sender evidence. | Sending area, transport and laundry or contractor |
| Receipt, count and discrepancy | Separate arrival, accepted count and a disputed shortage. | Sending area, transport and laundry or contractor |
| Return and clean-use readiness context | Distinguish returned items and a local readiness check; no sterilisation protocol is supplied. | Sending area, transport and laundry or contractor |
| Loss, damage and unresolved action | Keep the discrepancy, response and responsible function visible. | Sending area, transport and laundry or contractor |
