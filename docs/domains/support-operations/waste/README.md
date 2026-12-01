# Waste

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="biomedical-waste-and-outsourced-support-handoffs"></a>

# Biomedical waste and outsourced support handoffs

Candidate inventory accepted with its limits, **18 November 2026**. The [Annexure II visual trace and first outsourced-waste tranche closeout](annexure-ii-trace.md) is now ready for review at public-document/blank/specimen evidence level. No actual waste activity or local procedure adoption is established. [Sources and amendment checks](source-notes.md) distinguish law, guidance and a named hospital reporting specimen; [questions](staff-questions.md) retain missing local evidence.

<a id="existing-homes-and-bounded-scope"></a>

## Existing homes and bounded scope

Reuse the [facility setup inventory](../../organisation/facilities/README.md): biomedical-waste occupier is an existing regulatory role and authorisation an existing permission. [Clinical establishment](../../organisation/facilities/entities/clinical-establishment.md), [establishment parties](../../organisation/facilities/entities/establishment-parties.md) and [premises](../../organisation/facilities/entities/premises.md) retain facility/operator/address distinctions. A shared address does not establish one occupier or permission for every service.

Outsourced housekeeping staff, their employer, the hospital's designated supervisor and the common biomedical-waste treatment facility (CBWTF) operator can be different parties. Reuse [workforce engagement/assignment/attendance](../workforce/entities/engagement-assignment-return-and-attendance.md) and [procurement/invoice](../procurement/entities/request-stock-issue-and-supplier-invoice.md) homes; neither attendance nor an invoice proves waste receipt or treatment. No new entity home is proposed before inventory review. Laundry, food, general solid waste, effluent, electronic waste and broader contractor management remain outside this first chain.

<a id="candidate-inventory"></a>

## Candidate inventory

Source keys below resolve in [source notes](source-notes.md#source-register). Candidates are research concepts, not an accepted data model.

| Candidate | Record or role to look for | Evidence and unresolved boundary |
|---|---|---|
| Generating department and location | Ward/department's dated source record; establishment/site association | DPCC guide chapter 9 calls for department/ward and cumulative endpoint records. AIIMS's actual monthly specimen groups collection points, not every originating department. Local room-to-department-to-site attribution remains open. |
| Occupier and accountable facility role | Existing occupier, authorisation holder, named designated staff and delegation | Rules 3(m), 4 and 10; reuse setup homes. A nodal officer/signatory or housekeeping supervisor is not automatically the legally identified occupier. |
| Recorded waste category and quantity | Classification recorded by the source, number of bags/containers and mass with unit and period | DPCC guide and AIIMS specimen support counts and weights. Preserve count versus mass, generating period versus collection date, and category totals versus grand total. Classification and measurement methods are not taught here. |
| Identifier or barcode | HCF identifier versus individual bag/container identifier and links to the source record | Amended Rules 4(i), 5(c); CPCB 2025 Annexure II identifies the HCF with barcode. Do not equate that with a unique bag ID or infer patient linkage. Actual local labels/scans and aggregation granularity remain unseen. |
| Designated in-house staff | Department recorder, internal recipient, endpoint custodian, supervisor and authorised representative | DPCC guide supports two recording levels and operator sign-off. Local titles, who acknowledges internal receipt, authority to correct and actual signatures remain open. |
| Collection arrangement and schedule | Agreement, covered sites/categories, agreed collection time, missed-collection record | Rules 4(q), 5(b). Facility's escalation duty and operator's collection duty remain distinct; a scheduled collection is not evidence it occurred. No universal local timetable is inferred. |
| Authorised outside organisation | CBWTF legal party, facility, valid authorisation/consents and scope, agreement linkage | Rules 5, 9–10. Contractor appointment, membership and regulator permission are separate evidence. AIIMS names an operator for June 2026; this does not prove today's permission, contract term or coverage of another site. |
| Collection handover | Dated quantities, attributable hospital/operator acknowledgement, copy retained by each party | DPCC guide chapter 9; CPCB 2025 section 11(a)/Annexure II. Blank signatures or month-end totals do not establish a particular collection. Receipt at the hospital and receipt at the treatment site are separate events. |
| Receipt or discrepancy | Outside acknowledgement associated with the collection; difference/missing-record follow-up and decision owner | CPCB 2025 section 11(a) distinguishes collection and treatment-site receipt. Local dispute/correction/duplicate-copy procedure and closure evidence remain open. A quantity mismatch is not automatically a major accident. |
| Treatment and onward disposal evidence | Operator-held activity/batch and onward movement records, with demonstrable association to accepted quantities | Rule 14; CPCB 2025 section 11. A collection receipt, payment or report saying the operator handles disposal does not prove a particular consignment was treated. Do not assume every bag retains an individual identity through treatment. |
| Regulatory reporting and retention | Form I accident reporting; Form IV annual report; daily/monthly register/publication where applicable; retained records | Rules 4, 13–15 and 2018/2019 amendments. Form IVA is the authority's consolidated return, not the hospital's collection receipt or annual Form IV. These are separate from the [general incident/action home](../incidents/entities/incident-investigation-action-and-verification.md). |

<a id="bounded-records-chain"></a>

## Bounded records chain

1. **Generating department → designated facility staff:** a dated department record associates source location, recorded category, count/mass and record reference. The DPCC guide supports department and endpoint levels; actual internal acceptance, staff delegation and correction authority need local evidence.
2. **Designated staff → cumulative endpoint record:** the proposed comparison checks source totals against what the endpoint recorded, retaining unexplained differences. This is an analytical reconciliation, not an evidenced AIIMS internal workflow.
3. **Facility representative → outside collection representative:** associate the endpoint entry with the collection record and attributable acknowledgements. Check the agreed collection occurrence separately from its schedule and contractor invoice.
4. **Collection → operator receipt or discrepancy:** seek treatment-site receipt and the daily acknowledgement returned to the HCF under CPCB guidance. An unreturned copy, differing quantity or missed collection stays pending with an identified owner; no silence-as-acceptance assumption.
5. **Accepted quantity → operator treatment/disposal evidence and reporting:** ask how the operator's records can substantiate downstream activity at the granularity actually retained. Facility and operator reporting responsibilities continue separately. No automatic hospital certification of an operator's entire process follows from handover.

This is a candidate comparison across sources, not one hospital's witnessed end-to-end procedure. No occupational-safety, segregation, packaging, storage, transport or treatment method is supplied.

<a id="named-hospital-evidence-and-its-limits"></a>

## Named hospital evidence and its limits

[AIIMS New Delhi's June 2026 BMW report](https://www.aiims.edu/images/pdf/Departments_Centers/BiomedicalWaste/21-7-26.pdf), dated 8 July 2026, is an actual institution-issued specimen. PDF p1 shows the nodal-officer/Medical Superintendent submission route; p3 has collection-point/category totals, count and kg columns, and Sanitation Officer sign-off; p6 identifies Biotic Waste Solutions Private Limited and assigns disposal entries to the CBWTF operator; p7 has institutional certification. This supports the existence of hospital reporting and an outside-operator relationship for that reporting period. It is not the underlying department register, signed collection receipt, current contractor authorisation or treatment certificate. No claim of full compliance or actual receipt of every reported quantity is made.

The **DPCC 2016 guide hosted by AIIMS is regulator guidance**, not established as an adopted AIIMS SOP. Its publication page identifies DPCC. Its department/endpoint examples inform candidates without filling the hospital's missing evidence by inference.

<a id="fictional-ordinary-case"></a>

## Fictional ordinary case

Fictional Hospital H has two departments recording the same recorded category C for the same date: department A records 2 bags/6 kg and B records 1 bag/4 kg. “C” is a synthetic label, not a legal classification instruction. A designated hospital representative reconciles an endpoint total of **3 bags/10 kg** with the attributable source entries. Fictional Operator O's collection record and returned receipt agree with that total and identify the relevant collection. These are invented records, not AIIMS figures.

The administrative handover can be described as acknowledged at that evidenced stage. Treatment remains a separate question until operator records support it; neither a paid invoice nor a later aggregate report supplies missing consignment association. Contract validity and staff authority would also need their own evidence.

<a id="fictional-missing-receipt-and-quantity-discrepancy"></a>

## Fictional missing receipt and quantity discrepancy

The same fictional endpoint says **3 bags/10 kg**, but the collector copy is missing and O's later record says **3 bags/8 kg**. The unresolved mass difference is **2 kg**; agreement on bag count does not resolve it. The hospital's designated owner retains both versions and associates the discrepancy with the source/collection references, requesting the attributable receipt and explanation through the agreed administrative route. This describes a proposed records follow-up only, not waste handling.

Do not overwrite 10 kg with 8 kg, invent the collector's signature, infer loss/misclassification, or mark treatment complete. Ask who can authorise a correction, how each party retains the amendment and which evidence closes the difference. If collection itself missed the agreed time, Rule 4(q) is a distinct prescribed-authority notification requirement. Whether a separate event meets major-accident criteria must be assessed by the accountable facility under the applicable rule; a missing receipt alone does not establish it.

<a id="recommended-first-artifact-and-review-checkpoint"></a>

## Recommended first artifact and review checkpoint

Inventory-stage recommendation, now completed in the [visual trace](annexure-ii-trace.md): **actual blank CPCB 2025 Annexure II, printed p36**, the operator/member-HCF collection record, was selected for a bounded visual field trace. Section 11(a) provides the acknowledgement context. This is current official guidance and sits directly at the outside-party boundary. The completed trace distinguishes the HCF barcode from bag identifiers and collection acknowledgement from treatment-site receipt; obtain the named facility's accepted current counterpart before asserting local adoption. The DPCC guide's Annexures 12/13 are secondary historical department/endpoint comparisons, not a substitute for that current acceptance question.

This inventory was accepted before detailed mapping. The [completed trace](annexure-ii-trace.md) now supplies field observations, two fictional record cases, one untested AI hypothesis and first-tranche closeout for review. No outreach, private-record access, operational trial or measured savings claim. JSS's [one targeted template search](../../../research/comparisons/jss-rural-distributed-care.md#targeted-referral-template-search-follow-up) is closed with its exact missing-specimen question; it is not a parallel continuing referral study.

<a id="inventory-stage-documentation-validation"></a>

## Inventory-stage documentation validation

All 107 Markdown files and 2,061 local links were checked after this tranche; no missing local paths or heading anchors. Source/role boundaries and fictional arithmetic (6 + 4 = 10 kg; 10 − 8 = 2 kg) checked. This validates navigation and stated examples, not current hospital execution.
