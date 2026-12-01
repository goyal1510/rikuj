# Evidence

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="staff-access-and-clinical-authority"></a>

# Staff access and clinical authority

[Explicit hybrid RBAC/ABAC/relationship design](../hybrid-access-model.md#explicit-rbac-abac-and-relationship-design) and [proposed field/approver/record-gap refinement](../field-access-review.md#field-level-authority-and-gap-refinement) follows the historical institution-specific source study; neither is an actual permission grant.

**18 November 2026 — backlog item 7, bounded policy-to-record study accepted at published-policy level, with versions, blanks and actual grants unresolved.** Jaipur comparison and SAC clarification accepted. One named Indian hospital setting: Malabar Medical College Hospital & Research Centre (MMC), Sree Anjaneya Medical Trust (SAMT). No actual grants, staff records, roster or system access inspected. This compact home extends existing distinctions; no new entity, product role matrix or schema proposed.

<a id="direct-sources-and-version-limits"></a>

## Direct sources and version limits

**H — [institution-hosted HR manual](https://connect.mmchospital.in/assets/scope_of_service/9._MMC-Chapter-9_HRM1.pdf#page=43)**, PDF pp43–47 credentialing/privileging and p142 forms index. Revision **1 April 2024**; cover implementation **1 April 2022**, header issue **1 April 2020**. Header and cover document identifiers differ; repeated printed pagination is unreliable: use PDF page numbers. 143 PDF pages versus 121 stated. No later applicable version established.

**I — [same hospital's information-management policy](https://connect.mmchospital.in/assets/scope_of_service/10._MMC-Chapter-10_IMS2.pdf#page=10)**, PDF pp10–14, sections 2.6, 3.6, 3.8, 4.3–4.5. Cover revision **1 May 2022**, history reviewed **1 May 2023**; these are different events. 17 PDF pages; internal header identifies AAC instead of cover IMS and carries a 63-page denominator. Do not silently reconcile these discrepancies.

Both exact files downloaded and relevant pages visually inspected on **18 November 2026**. Current public availability does not prove latest controlled policy, present delegated officials, operational compliance or lawful authority in a specific case. These are institutional statements, not a programme benchmark or general Indian rule. No separate legal review or benchmark needed for this bounded study.

<a id="published-authority-boundaries"></a>

## Published authority boundaries

The following are policy assertions, **not an inspected application or grant**. Source page links identify the location; gaps are questions, not reconstructed form fields.

| Boundary | Direct source observation | Missing record or unresolved question |
|---|---|---|
| Request and verification | [H PDF pp43–45](https://connect.mmchospital.in/assets/scope_of_service/9._MMC-Chapter-9_HRM1.pdf#page=43): applicant supplies competence/training evidence; CPC peer review is separate from recruitment. Uncertain competence calls for supervision and a written report. | Actual request, independent verification method/result, discrepancies and acceptance are absent. No checkbox or verification signature inferred. |
| Approval, scope and setting | [H PDF pp44–46](https://connect.mmchospital.in/assets/scope_of_service/9._MMC-Chapter-9_HRM1.pdf#page=44): individual privileges depend on facility resources; MMC committee includes Principal, Medical Director/Superintendent and relevant clinical members. | Exact individual approval/delegate, requested versus granted limits, service/site, supervision conditions and notification remain unverified. Policy approval by Chairman is not each staff grant. |
| Duration and review | [H PDF p46](https://connect.mmchospital.in/assets/scope_of_service/9._MMC-Chapter-9_HRM1.pdf#page=46): five years from CPC approval; additional skills need re-privileging; Dean/Principal and HR retain the privilege list for periodic work-versus-scope audit. | No person's effective/expiry/review record or evidence of renewal. Nursing-policy timing also referenced earlier; resolve applicability locally. Audit occurrence/outcome unknown. |
| Named record, not blank | [H PDF p47](https://connect.mmchospital.in/assets/scope_of_service/9._MMC-Chapter-9_HRM1.pdf#page=47): C&P forms for doctors, nurses and physiotherapists; CPC custody and seven-year retention. | List/retention row is not a form. Actual privilege/delegation blank unavailable; do not invent its identity, date, scope, signature or acknowledgement boxes. |
| Record entry and signature | [I PDF pp10–12](https://connect.mmchospital.in/assets/scope_of_service/10._MMC-Chapter-10_IMS2.pdf#page=10): authorized entries carry signature/name/date/time; duty-doctor notes require consultant countersignature within 24 hours; section 3.8 assigns entry responsibilities by record. | Attribution/countersignature is distinct from clinical permission. No individual's author status, current signatory list, electronic authentication or completion verified. |
| View, enter, alter | [I PDF p13 §4.3](https://connect.mmchospital.in/assets/scope_of_service/10._MMC-Chapter-10_IMS2.pdf#page=13): management-authorized individual EMR levels distinguish viewing, entry and alteration with password control. | No staff access request, named approver/delegate, provisioning receipt, access review or tested restriction. Broad care-provider access language on this page does not establish unrestricted access. |
| Visiting access and external release | [I PDF p14 §§4.4–4.5](https://connect.mmchospital.in/assets/scope_of_service/10._MMC-Chapter-10_IMS2.pdf#page=14): visiting-doctor record access follows treating-doctor referral; external disclosure needs patient/legal-heir and management authorization. Post-discharge requisition/ID and MS/DMS approval described. | Visiting record access does not confer treatment privileges or editing/release rights. Awkward post-discharge wording needs local clarification; no actual consent/requisition/release specimen or acknowledgement obtained here. |
| Cover, suspension and exit | Neither selected passage establishes a matched cover/delegation → amended grant → changed system access → acknowledged removal chain. | Who can approve temporary cover, restrict scope, suspend or remove access, on which effective date, and who receives/implements the change? No automatic extension, grace period or successful deactivation assumed. |

<a id="saved-authority-learning-inventory-18-november-2026"></a>

## Saved authority learning inventory 18 November 2026

**Saved-only checkpoint — accepted at source-purpose/professional-scope/version learning-navigation limits.** Plain concepts connect to existing exact observations/mappings/source-version owners. The [published-policy table](#published-authority-boundaries) retains exact MMC page/section observations; full credential/form tables stay in their owners. No originals reopened/search/download/new family, individual vetting/registry-account lookup, current credential/clinical/privacy/legal judgement or new staff/patient/correction story. Existing fictional cases remain unextended. This is no all-HR hierarchy, universal committee/clinical-scope/permission matrix, dot-role design or formal fields/types/keys/requiredness/cardinality/status/schema specification.

| Concept and distinction | Existing exact owner and material missing relationship |
|---|---|
| Professional person, qualification and council record | [Doctor credential labels](../../../domains/organisation/facilities/entities/doctor-credentials.md#observed-fields), [qualification/register/verification mapping](../../../domains/organisation/facilities/field-mappings.md#qualification-to-professional-registration-and-verification). Qualification/awarding institution/year, Registration No/Name/Date of Registration and additional-entry date have different purposes. Degree/copy/register entry, recorded verification and current status are not identical. NMC2023/Rajasthan evidence concerns modern medicine; no nursing/other-medicine/nonclinical registration rule or real person status inferred. |
| Engagement/site/posting and assignment | [Engagement/site mapping](../../../domains/organisation/facilities/field-mappings.md#engagement-to-site-assignment), [workforce lifecycle source scopes](../../../domains/support-operations/workforce/workforce-entry-to-exit-inventory.md#original-sources-editions-and-locators) and [recruitment boundary](../../../domains/support-operations/recruitment/README.md#candidate-records-roles-and-handoffs). Government public posting differs from private employment contract; application/selection/offer/joining/site/duty assignment differ. Advertised profile, staff card, posting, salary or attendance grants no universal clinical scope or record access. Current parties/site/period/actual accepted assignment remain unverified. |
| Verification evidence versus privilege request/decision/grant | [MMC request/verification/approval observations](#published-authority-boundaries), [credential-to-privilege mapping](../../../domains/organisation/facilities/field-mappings.md#verified-credentials-to-clinical-privilege). Applicant competence/training evidence and CPC peer review are institutional assertions, no actual request/verification result/grant blank. NABH hospital benchmark is separate from regulation or MMC adoption. Recorded copy/verification/current registration is no local requested/approved/restricted clinical scope. No MMC committee imposed on a solo clinic or every staff category. |
| Clinical scope, setting, period and restrictions | [MMC scope/duration/review policy rows](#published-authority-boundaries), [approved scope/roster mapping](../../../domains/organisation/facilities/field-mappings.md#approved-scope-to-roster). Site/service/supervision/resource conditions, individual approval, notification and period need explicit evidence. Source-specific review/retention wording is not a current mandate or actual renewal/expiry finding. Management/Chairman policy approval and committee titles are no individual grant or current delegated decision. |
| Qualification/clinical privilege, training and competence | [MMC onboarding/training companion](#ordinary-employee-onboarding-and-training-comparator), [credential home](../../../domains/organisation/facilities/entities/doctor-credentials.md#local-clinical-authority-versus-credentials). Training/verified documents/induction statements are not individual completion, competence or privilege. Doctor/nursing/physiotherapy policy mentions keep their scope; other medicine systems/nonclinical work and agency/project employment are not merged into one authority model. |
| Software account, access purpose and actual permitted action | [MMC I view/enter/alter observations](#published-authority-boundaries), [authorship/access home](../../records/entities/release-authority-custody-and-hold.md#staff-authorship-and-system-access-boundary). Management-authorised EMR levels and password control are policy statements; no inspected request/change grant, named delegate, provisioned restriction or tested action/use-log. Account/login/role title differs from actual purpose-bound permitted action. Employment/privilege/software access/source-amendment power/financial signature differ; no current role matrix inferred. |
| Clinical source author, countersigner and correction | [I record-entry/signature responsibilities](#published-authority-boundaries) and [records custody](../../records/entities/release-authority-custody-and-hold.md#custody-selection-release-and-receipt). Source-required signature/name/date/time and countersignature timing remain institutional assertions, not completed authorship or blanket editing/release permission. Actual source/version, author/delegate, amendment history and recipient review remain absent; no current universal timing rule or correction case. |
| Visiting access, external release and secondary purpose | [I visiting/release observations](#published-authority-boundaries), [request/release authority](../../records/entities/release-authority-custody-and-hold.md#request-and-authority). Treating-doctor referral, record request, patient/legal-heir/management wording and actual authorised release establish different things. Awkward wording remains unresolved; patient/relative/employer/HR/account-holder/general consent gives no assumed blanket clinical, records or secondary-use authority. No consent/access entitlement or privacy compliance determination. |
| Actual cover/received work and authority change | [Workforce saved routes](../../../domains/support-operations/workforce/return-duty-trace.md#saved-workforce-engagement-cover-and-pay-credit-navigation-18-november-2026), [MMC cover/change gap](#published-authority-boundaries). Proposed/approved roster, clinical scope, actual availability and received responsibility differ. Leave/transfer/exit does not automatically revoke all access/benefits/privileges or extend an expired scope. Request/approval/implemented restriction/review/change receipt/exit handover remain unjoined, no actual use event or successful revocation inferred. |
| Version/class of evidence | [Exact MMC H/I inconsistencies](#direct-sources-and-version-limits), [bounded missing-form stop](#missing-artifact-and-bounded-search-stop). Institutional published policy, national regulation, hospital benchmark, draft software and actual blank/record mention retain issuer/site/category/date/edition/purpose. H issue/revision/implementation/identifier/page inconsistencies and I review/revision/header/denominator differences are not silently reconciled. No current accepted clinical-grant/access specimen or management-level label closes those gaps. |

<a id="what-this-checkpoint-adds-and-material-gaps"></a>

### What this checkpoint adds and material gaps

[Two saved routes](#saved-credentials-scope-and-record-action-navigation-18-november-2026) connect credentials/engagement/site to the clinical-scope request/grant boundary, and account/record-access statements to actual action-specific authority/review/change/exit. Source facts stay in their exact owners; no source family, formal entity or combined staff model added.

Three material joins remain: **attributed professional/source/site/period verification plus engagement → explicit individual scope request/competent decision/grant/restrictions; named person/account/source-record/purpose → actual delegated action and attributable author/change/release evidence; and grant/access change → communicated limits, accepted assignment/responsibility and implemented review/change/exit receipt.** Current controlled versions, approved forms/delegates and actual received information remain absent. Ordinary attribution, explicit scope decisions and accountable purpose/received work precede AI; all37 hypotheses remain U, no forced idea or validated value.

**Earlier question — parked for later specifically authorised local attributable evidence:** what attributable local evidence links an individual's site/service/scope decision or change to the clinical lead's received responsibility and the record/system custodian's implemented, action-specific authority? Later specifically authorised local evidence only; no access/contact/source hunt/deeper trace/scenario begun. No online artifact/query payload proposed; no hunt/deeper trace/scenario. Acceptance does not establish verified current registration, engagement, individual privilege, provisioned access, performed/logged action, amended source or accepted change/exit.

<a id="missing-artifact-and-bounded-search-stop"></a>

## Missing artifact and bounded search stop

Sought a real blank first through direct-source searches for privilege/C&P forms and access requests. The HR manual's record table and forms index name forms; targeted hospital-domain queries returned the manual rather than a separate blank. A later-version query did not establish a replacement. A Starcare direct-manual lead returned 404 and was not used. No staff directory or individual registration/profile was studied. No intranet, login, request submission or contact attempted.

**Stop at the published policy.** Missing: current accepted C&P application/grant or delegation specimen; software-access request/change/removal blank and attributable approval/provisioning/receipt evidence. Public-search absence is not proof these do not exist. The companion I policy distinguishes documentation/access/release; it does not fill H's missing grant form. No field-level grant trace or complete authority lifecycle claimed.

<a id="fictional-cases-with-unresolved-outcomes"></a>

## Fictional cases, with unresolved outcomes

**FIC-AUTH-01 — new consultant.** Invented D has an offer, claimed council registration, joining paperwork and a proposed roster at invented hospital H1. Each concerns a different relationship. H1 would need its own accepted verification, individual scope decision and current assignment evidence; MMC's policy cannot authorize D there. If D receives a login, that proves neither granted clinical scope nor permission to sign every record or release a packet. An authored note, required countersignature, system-access decision and external-release authority need separate attributable evidence. No actual person, grant or clinical action is represented; outcome stays unverified.

**FIC-AUTH-02 — changed or expired cover.** Invented C's older scope evidence names service S at site A. A rota now proposes covering site B after that evidence's stated expiry, while an old account appears available. These are fictional conflicts, not observed MMC practice. No current re-privileging/temporary delegation, site applicability, supervising/signing arrangement or access-change receipt is supplied. Do not infer renewal from the rota or permission from an account. Who may resolve the scope, notify the receiving lead and change/remove access is unresolved. No care, employment, suspension or access-removal decision made; stop pending local authority evidence.

<a id="existing-homes-and-decisive-record-questions"></a>

## Existing homes and decisive record questions

Reuse [doctor qualification/registration](../../../domains/organisation/facilities/entities/doctor-credentials.md), [engagement and assignment](../../../domains/organisation/facilities/workflows.md#engaging-a-doctor-and-assigning-clinical-responsibility), [recruitment conditions](../../../domains/support-operations/recruitment/README.md), [workforce cover/attendance](../../../domains/support-operations/workforce/README.md) and [record release/custody](../../records/entities/release-authority-custody-and-hold.md). Offer, council registration, verification, local privileges, roster, author/countersigner, EMR level and external-release decision stay distinct. No previously reviewed source is corrected or made universally applicable by MMC policy.

Historical policy-study question: **what current authorized decision connects the verified practitioner to site/service/scope and dates, and how do clinical leads, record custodians and system administrators acknowledge initial grants and later restrictions/removal?** The historical recommendation was to identify an accepted blank first, then separately authorised evidence of actual linkage; no source hunt is started here. Who resolves conflicting policy versions or nursing renewal timing? Which current delegate handles cover and suspended/expired scope? Can later countersignature/correction remain attributable without silently continuing clinical or record access? These remain research questions, not a proposed product matrix.

No new AI hypothesis. All 37 existing hypotheses remain untested. Historically, the later [item 8 buyer-evidence check](../../../research/software/evidence-comparison.md#bounded-buyer-record-check-and-cycle-item-8) returned for review; it does not resolve actual staff authority here.

<a id="documentary-validation"></a>

## Documentary validation

**Historical policy-study validation:** validated **143 Markdown files and 2,603 local links**, with zero missing files or heading anchors. Existing entity homes, shared source/questions, plan, map, tracker and the single research-wide review linked. The 37 untested hypotheses are unchanged. This verifies documentary navigation, not credentials, individual authority, access controls or actual policy compliance. No staff data, contact, application code, schema, commit or push.

<a id="ordinary-employee-onboarding-and-training-comparator"></a>

## Ordinary employee onboarding and training comparator

The [workforce lifecycle candidate extension](../../../domains/support-operations/workforce/workforce-entry-to-exit-inventory.md) adds H PDF pp40–42 onboarding/file/verification and p50 function-specific training responsibilities; relevant pages visually checked. Same version/pagination limits above apply. Detailed new findings stay in that inventory. A named Joining Report Form is not an obtained blank, and joining/training still do not establish privileges or system access.

<a id="saved-credentials-scope-and-record-action-navigation-18-november-2026"></a>

## Saved credentials scope and record action navigation 18 November 2026

Saved owners only; no fresh source/registration/account verification, actual grant/use-event, private data, new case or current legal/clinical judgement. Exact MMC table/versions and existing fictional cases remain in place. Missing approvals/records/accepted assignments explicitly stop both routes.

**Credentials/engagement/site → clinical-scope request/grant boundary.** [Qualification/register labels](../../../domains/organisation/facilities/entities/doctor-credentials.md#observed-fields) → [verification/source-date mapping](../../../domains/organisation/facilities/field-mappings.md#qualification-to-professional-registration-and-verification) → [engagement/site](../../../domains/organisation/facilities/field-mappings.md#engagement-to-site-assignment) → [benchmark-to-privilege distinction](../../../domains/organisation/facilities/field-mappings.md#verified-credentials-to-clinical-privilege) → [MMC H source/version](#direct-sources-and-version-limits) → [published request/peer-review/scope/duration rows](#published-authority-boundaries). NMC modern-medicine/Rajasthan credential evidence is not all-profession scope, government posting no private contract, benchmark no regulation or individual grant, MMC H institutional statement no current committee/delegate/controlled form. Requested/granted/restricted site/service/period, source verification, actual grant/notification and received assignment remain missing. No degree/profile/card/registration/role/posting/pay/account alone fills the chain. [Recruitment](../../../domains/support-operations/recruitment/README.md#candidate-records-roles-and-handoffs) and [workforce cover](../../../domains/support-operations/workforce/return-duty-trace.md#saved-workforce-engagement-cover-and-pay-credit-navigation-18-november-2026) retain separate scope; no solo-clinic committee or universal HR structure.

**Account/record-access statement → actual action-specific authority/review/change/exit boundary.** [MMC I source/version](#direct-sources-and-version-limits) → [view/enter/alter, authorship/countersignature, visiting/release and cover/change policy rows](#published-authority-boundaries) → [authorship/system-access boundary](../../records/entities/release-authority-custody-and-hold.md#staff-authorship-and-system-access-boundary) → [request/authority](../../records/entities/release-authority-custody-and-hold.md#request-and-authority) → [source custody/release/receipt](../../records/entities/release-authority-custody-and-hold.md#custody-selection-release-and-receipt) → [bounded grant/access-artifact gap](#missing-artifact-and-bounded-search-stop). H/I inconsistent identifiers/dates/pagination remain; neither supplies actual action-specific grant, accepted delegation, provisioned restrictions, use-log, change-review/exit receipt or completed release. Source-amendment authority, clinical scope, financial signing, account availability and accountable purpose differ. General consent or patient/relative/employer/HR/account-holder role gives no blanket record/secondary-use authority. Leave/transfer/exit/change request implies no automatic revocation or accepted responsibility. Stop at unproved approval, access and received assignment; no invented permission matrix/status/required field or current clinical/privacy compliance conclusion. [Open questions](../../../research/deferred-field-validation.md#staff-authority-decision-and-change-evidence).

Saved-only authority synthesis accepted18November2026 within source-purpose/professional-scope/version limits; actual scope-decision/change→clinical-lead receipt/custodian-implemented authority question parked for later specifically authorised local attributable evidence. Source-specific MMC/regulation/draft/benchmark/posting boundaries and missing grants/access/received-change evidence remain; all37 hypotheses untested, no hunt/deeper trace/scenario.

<a id="subsequent-proposed-page-and-action-authority-mapping"></a>

## Subsequent proposed page and action authority mapping

**30 November 2026 — later explicit design authorisation.** The [single application mapping owner](../../../applications/page-action-contracts.md#page-actions-records-and-proposed-authority) now proposes page-to-record view/change/decision/disclosure responsibilities across the190candidate destinations. This is new C design work, separate from the historical published-policy study above; it does not claim that MMC or another institution grants those duties or that missing actual grants have been obtained. Functional capacities, scope/field projections, source authorship, source sign-off, disclosure, finance, representative/partner/support access and aggregate versus detail authority stay distinct. No universal committee, current legal conclusion, role installation, permission code, schema or enforcement has been adopted. Detailed policy gaps and paper allow/deny checks stay in that single owner; no duplicated matrix here.

## Extracted design reading path

These sections now have one canonical owner:

- [Field access review](../field-access-review.md)
- [Field policy profiles](../field-policy-profiles.md)
- [Approver resolution](../approver-resolution.md)
- [Record gap contracts](../record-gap-contracts.md)
- [Domain gap register](../domain-gap-register.md)
- [Hybrid access model](../hybrid-access-model.md)
- [Dictionary](../dictionary.md)
