# Release authority custody and hold

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="records-release-request-authority-custody-and-hold"></a>

# Records-release request authority custody and hold

Requesting copies, verifying requester/collector authority, locating originals, approving a selection, releasing it, acknowledging collection and later recipient use are distinct evidence. Custody/retention/preservation holds remain separate from copy release. This home reuses [patient](../../../domains/patient-access/registration/entities/patient.md), [IPD admission](../../../domains/hospital-care/admission/entities/ipd-admission-and-bed-allocation.md), [hospital/clinic](../../../domains/organisation/facilities/entities/clinical-establishment.md), [summary/version](../../../domains/hospital-care/discharge/entities/summary-departure-and-bed-readiness.md) and [lab report/version](../../../domains/diagnostics/laboratory/entities/lab-report.md). [Nonfinancial entity index](../../../domains/catalogue.md#care-handoff-and-records-entity-group).

<a id="request-and-authority"></a>

## Request and authority

[Hinduja Mahim F590 labels](../release-form-trace.md#visible-labels-in-visual-order) are the primary field home: applicant, **Patient / with HH#**, **Admission#**, requested record/purpose, proposed collector, relationship/ID evidence, **Approved by Primary Consultant**, recipient signature/date and bottom application-receipt block. HH, admission and application references have different purposes. A relationship or ID copy does not itself establish authority to request, disclose or change collector; the printed applicant-issued letter condition is specifically receiver versus applicant, leaving a nonpatient applicant's authority unresolved.

[Artifact/version](../release-form-trace.md#artifact-identity-and-inspection): **RELEASE OF INFORMATION REQUEST FORM (EXTERNAL)**, **F590**, one scanned page, visually inspected **18 November 2026**; no substantive revision/effective date. PDF metadata/asset VersionId identify the source blank, not a patient's released selection. [Hospital instructions versus blank](../release-form-trace.md#current-instructions-compared-with-the-blank) place request/collection at MRD, patient-signed request/ID and fee-voucher steps; primary consultant is the printed approver. No final MRD approval box, delegate, verification result or universal authority/access matrix is supplied.

<a id="custody-selection-release-and-receipt"></a>

## Custody selection release and receipt

MRD is addressee/collection point; authorised source custodians and clinical authors would need to verify the correct IPD admission and source versions. F590 does not print a packet manifest, page count, report revision, released-selection ID or collection time. Its recipient acknowledgement is not an itemised version receipt or proof another hospital/home-care team received/reviewed the copies. Approval and fee payment are not actual issue/collection.

[Ordinary release](../release-form-trace.md#fictional-ordinary-request-and-release-evidence) and [changed-collector example](../release-form-trace.md#fictional-changed-collector) retain hypothetical packet/version/matching records in their original home. No actual local custody/movement register, released packet, signed decision or amended-collector authorisation was inspected. Evidence needed beyond the blank is identified as such, not invented fields. [External referral](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) and [home-care intake](../../../domains/clinical-care/home-care/entities/referral-acceptance-and-attendance.md) require separate permitted sharing/recipient receipt; there is no verified combined institutional route.

<a id="preservation-hold-and-release-conflict"></a>

## Preservation hold and release conflict

[ESIC Ludhiana custody-to-disposition evidence](../retention-disposal-trace.md#evidence-path-from-custody-to-disposition) concerns a **different historical hospital notice**, Z/93/2024-MRD; I/1835118/2024, printed **14 October 2024**, signature **19 October**, two-page source with operative text on p1. Named MRD cohort/selection and Medical Superintendent response route are not a file-level custody register, publication proof or destruction certificate. Its cited **9 May 2019** schedule and actual hold/execution authority remain unverified.

[Holds/privacy/release distinctions](../retention-disposal-trace.md#holds-privacy-staging-and-release-are-distinct) do not treat a pending copy request automatically as a legal hold, nor absence of an objection as hold clearance. No current file-level hold, authorised release of hold, exclusion or final disposition register was found. Class/media/date-trigger, institutional and proceeding-related conditions cannot be replaced with a generic age/deletion rule. The [accepted retention qualifier](../retention-disposal-trace.md#source-fidelity-scope-clarification) and [dated privacy/timing limits](../release-form-trace.md#timing-sources-and-interpretive-limits) stay in their primary homes; no fresh legal/applicability review or new deadline is asserted here.

Actual requester/collector authority, delegated approval, permitted selection, movement/receipt, external disclosure, holds/retention applicability and conflict resolution remain [records questions](../../../research/deferred-field-validation.md#hinduja-f590-release-trace-and-closeout) and [retention questions](../../../research/deferred-field-validation.md#esic-retention-hold-and-disposal-closeout). [Release/hold reading assessments](../../../research/ai-and-product-hypotheses.md#operations-evidence-and-governance) remain untested/unmeasured and confer no release, access or disposal authority.

<a id="disposition-selection-and-execution"></a>

## Disposition selection and execution

This section extends the existing custody/hold home; a separate disposition page is unnecessary for the bounded reviewed evidence. [Notice visual sequence](../retention-disposal-trace.md#primary-artifact-and-visual-sequence) and [custody-to-disposition evidence](../retention-disposal-trace.md#evidence-path-from-custody-to-disposition) remain the detailed findings: ESIC Ludhiana's October 2024 notice describes selected IPD case sheets and conditional future shredding. Selection/weeding, underlying approval, actual publication/objections, hold/exclusion review, final execution authority and documented physical destruction are different. Notice dates/signature are not publication proof; age/cohort does not establish an applicable retention rule or file-level inventory.

No actual hold register, approved final batch, no-objection finding, destruction certificate, executor/witness record or digital/backup disposition was inspected. Medical Superintendent response/designation does not prove every delegate or decision; a missing objection cannot be presumed clearance. Applicable record-class/media schedule and the cited 9 May 2019 authority remain unverified as recorded in the primary trace. The accepted narrower OPD-retention wording is preserved rather than replaced by a generic deletion period.

A copy request and a potential preservation conflict require independently authorised scope/decision/custodian notification; neither automatically settles the other. [Primary pending-release/batch example](../retention-disposal-trace.md#fictional-pending-release-request-in-a-proposed-batch) remains a fictional evidence problem. File/batch association, original/copy custody and actual final disposition would need their own attributable records. [Operational index](../../../domains/catalogue.md#operational-entity-group) links this scoped extension; no disposal operation, legal finding or deletion instruction is made.

Related [incident/action verification](../../../domains/support-operations/incidents/entities/incident-investigation-action-and-verification.md) and [software migration/acceptance](../../../research/software/entities/evaluation-rollout-and-adoption.md) require their own authorised access and attributable source/version evidence. Public blank forms confer none of those permissions.

<a id="staff-authorship-and-system-access-boundary"></a>

## Staff authorship and system access boundary

The [MMC/SAMT policy study](../../access/evidence/README.md#published-authority-boundaries) separately scopes clinical privileges, documentation/countersignature, electronic viewing/entry/alteration and external release. It does not replace Hinduja’s release artifact, authorize a staff member or supply the missing individual access/change/removal record. Each institution’s current decision and receipt remain to verify.

<a id="abdm-documentary-candidate-extension"></a>

## ABDM documentary candidate extension

[Source-defined ABDM consent/linking/access candidates](../abdm-identity-registry-and-sharing-candidates.md) extend this authority/custody home without replacing it. Registration identity, local record linking, request, scoped grant/withdrawal and actual authorized receipt/view/audit are separate; no current-law or implementation conclusion.

[Observed request nesting](../abdm-consent-request-trace.md#observed-nested-request-fields-and-group-membership), [status/artefact summary limits](../abdm-consent-request-trace.md#observed-consent-status-and-artefact-context) and [record mappings/evidence stages](../abdm-consent-request-trace.md#record-mappings-and-separate-evidence-stages) return for review. A grant-status assertion does not supply authentic full terms, correct report/version, actual receipt, authorized view or accepted clinical work.

[Saved-only clinical-scope/account-action routes](../../access/evidence/README.md#saved-credentials-scope-and-record-action-navigation-18-november-2026) retain separate clinical privilege, authorship/amendment, software access and release/secondary-purpose authority, with actual grants/use/change receipts unverified.

[Saved-only request/release and retention/hold navigation](../release-form-trace.md#saved-record-request-release-and-retention-hold-navigation-18-november-2026) connects exact source owners without actual packet-version receipt, competent amendment/redistribution, cleared hold/destruction proof or ABDM transmission/clinical-review evidence.

<a id="proposed-application-disclosure-contract-refinement"></a>

## Proposed application disclosure contract refinement

**30 November 2026 — design, not another source observation.** The [authority refinement](../../access/record-gap-contracts.md#record-gap-contracts-and-links) proposes G16request/G17exact selection/G18delivery evidence, reusing separate action request/decision/execution and representation/source authority contracts. Source custodian, content/signature author, disclosure decision maker, issuer and actual recipient remain distinct; document metadata/pointer/content have separate [field profiles](../../access/field-policy-profiles.md#field-policy-profiles). No generic management veto, relationship-based release right, universal legal retention/representative rule or actual grant is inferred from F590/MMC/other historical evidence. Exact permissible rights/restrictions remain to select for the applicable service/purpose before execution; missing source evidence may be recorded without fabricating authority. Detailed proposed fields/decisions stay in the single authority owner; original source findings above are unchanged.
