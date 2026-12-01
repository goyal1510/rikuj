# Lab report

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="lab-report"></a>

# Lab report

The laboratory's issued artifact containing result entries and their provenance. Keep the underlying test result, report/version, verification/authorisation, release, availability, delivery, recipient receipt and later clinical review distinct. An amendment may concern the same request/specimen without being the same issued version. [Entity index](../../../catalogue.md).

<a id="observed-fields-and-variations"></a>

## Observed fields and variations

[ICMR report fields in visual order](../report-release.md#icmr-reporting-form-in-visual-order) is the primary detailed home. **Lab Name/No. (if any)** is not defined as an accession/report ID. **UID/OPD No.** does not define issuer or matching; **Referred by** is not automatically a delivery recipient. Collection date, specimen-receipt date/time, report date/time and separately printed reporting date have different labels whose local meanings cannot be collapsed. Test result, method, reference interval and interpretation are separate prompts; the ICMR blank has no separately labelled unit box while Safdarjung's dated result grid has a Unit column.

The source is **ICMR GCLP 2021, Annexure-5 Reporting Format, printed p54 / PDF p69**, despite the URL's 2020 filename: [original blank](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/GCLP_Guidelines_2020_Final.pdf#page=69). **§11, printed p22 / PDF p37** supplies additional reporting expectations. It is a national guidance specimen, not the current issued report at every laboratory. [Verification/release/delivery evidence](../report-release.md#verification-release-and-delivery-evidence) retains institution/channel differences; no completed report or receipt was accessed.

<a id="related-entities-and-cross-area-handoff"></a>

## Related entities and cross-area handoff

A [patient](../../../patient-access/registration/entities/patient.md), [request](lab-request.md) and [specimen receiving record](../sample-handoff.md#identifiers-sites-and-timing) need separately supported associations. Neither a name nor a timestamp proves them. [Report roles/records](../report-release.md#new-roles-and-records) distinguish author, verifier, sender and intended recipient.

The [late-result discharge example](../../../hospital-care/discharge/summary-trace.md#late-report-after-first-version-receipt) shows why receipt of the original summary does not establish receipt or clinical review of a later lab amendment. Lab-report version and discharge-summary revision are different artifacts. This is a fictional handoff comparison based on published sources, not observed exchange or a new release policy. Financial/insurer packets may attach reports, but attachment alone proves neither bill entitlement nor report delivery to the treating team.

<a id="unresolved-questions"></a>

## Unresolved questions

Current report/version identifiers, correction authority, signatory permissions, delivery channel/recipient verification, failed-send handling, amendment acknowledgement and clinical follow-up remain local questions in the [lab report study](../report-release.md). No universal release-to-receipt rule is inferred. [Source-linked delivery reading](../../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) is an unmeasured administrative hypothesis.

Related upstream material/decision home: [specimen/sample and rejection](specimen-and-rejection.md). Related receiving context: [referral/receiving acceptance](../../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md); report availability is not packet receipt or clinician review.

[Nursing assignment/pending-work home](../../../hospital-care/nursing/entities/ward-receipt-assignment-and-pending-work.md) and [discharge-summary/version home](../../../hospital-care/discharge/entities/summary-departure-and-bed-readiness.md) link downstream report follow-up. Report release, nursing acknowledgement, clinician review and summary revision retain separate evidence.

Related diagnostic model: [imaging request/acquired study/report](../../imaging/entities/request-study-and-report.md) reuses these stage distinctions while retaining its own film/study and process evidence; laboratory fields/specimen rules are not universal imaging requirements.

<a id="turnaround-evidence-boundary"></a>

## Turnaround evidence boundary

[Original laboratory impact comparison](../measured-laboratory-evidence.md#t--report-validation-time-with-substantial-complete-record-selection) distinguishes requisition, acceptance, result entry and validation. Logged outliers, communication, actual report receipt and clinical review use different denominators/endpoints. No measured unreviewed-result rate or uniform report-delay threshold follows; current report/version and recipient linkage remain in this home.

[Independent laboratory/collection-centre candidates](../independent-collection-centre-candidates.md) keep cross-party/site/sample/report and financial responsibilities separate from this existing record definition; recognition is not actual receipt or execution.
