# Field access review

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="field-level-authority-and-gap-refinement"></a>

## Field-level authority and gap refinement

**30 November 2026 — research/proposed design only, later explicit request.** Jayant asked to work through remaining field-level access, approvers and record gaps before database setup. This supplies a concrete proposed baseline and named exceptions; it does not grant real access, select production permission strings, implement RLS/SQL/APIs, add migrations, or certify current clinical/legal/compliance rules. The existing MMC and records-release research retains its exact institutional/source/version limits. Customer target remains open; staff feedback later; all37AI U.

**Navigation:** [field profiles](field-policy-profiles.md#field-policy-profiles) → [approver resolution](approver-resolution.md#approver-resolution-and-proposed-defaults) → [record gap contracts](record-gap-contracts.md#record-gap-contracts-and-links) → [domain residuals](domain-gap-register.md#operational-domain-gap-register) → [acceptance checks](#field-and-approval-acceptance-checks) → [readiness judgement](#readiness-after-this-refinement). Exact clinical field names remain once in the [dictionary/field overlay](clinical-field-overlay.md#field-level-access-overlay-for-the-clinical-dictionary); page/action mapping remains in the [software owner](../../applications/page-action-contracts.md#page-actions-records-and-proposed-authority).

**Bounded technical evidence:** [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) supports least privilege, explicit denial and checking each request, including relationship/context concerns. [OWASP Mass Assignment](https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html) supports explicit editable-field allowlists/input objects rather than binding arbitrary domain fields. These inform proposed application boundaries, not healthcare authority, particular ORM/RLS behaviour or actual enforcement. Selected recommendations read30November2026; no repository code or test against an application was produced.

<a id="resolution-principles-for-field-access"></a>

### Resolution principles for field access

- Apply the **intersection** of enabled service/business agreement, current actor/duty/scope, record-purpose relationship, field projection, action/milestone, target revision and recipient. Defaults below are conservative C proposals for design; none is a current grant. An added/unknown field has no implied permission until classified.
- A page can return limited patient/service/amount facts without returning the full person, clinical narrative, file body, raw actor ID, all relations, source filename, private contact or payee details. Filter/sort/search/count/export/preview/cache/history need the same field and record policy; a hidden field must not become a search oracle.
- Input field eligibility is separate from command eligibility. A caller may submit a request but may not set its approval, signed state, receiving-party confirmation, source-association verification, actual approver or system metadata. Protected fields omitted from response are not merely hidden by CSS; unexpected protected input is rejected/handled explicitly, never silently mass-assigned.
- Read/write profiles below are **purpose-bound**, not global field sensitivity labels. Clinical, financial, employee and mixed-message contexts remain distinct. If classification/record scope is unresolved, route restricted intake/review rather than make the content available to all admins; there is no unclassified fallback permission.
- Recipients may see a separately authorised released projection under XR/XP/XF/XE from the page map. They do not inherit staff read/write profiles. Sharing a report does not grant every raw source field or derivative/link; sharing a finance statement does not reveal all supporting diagnoses or bank data.
- Current future access is re-evaluated after expiry/revocation; this does not delete signed/source history or retroactively make a past valid act invalid. Downloaded copies cannot be assumed recalled. Treatment, documentation intake and a disputed application permission are different contexts; no paid-before-care or general identity-proof-before-care rule is introduced.

<a id="field-and-approval-acceptance-checks"></a>

### Field and approval acceptance checks

These are **paper and structural validation cases**, not runtime policies or successful clinical/financial actions. The approved/active grants below are explicit hypothetical premises, not actual staff evidence. Future database/API implementation must turn the applicable cases into meaningful enforcement and transaction tests.

| Case | Proposed result and reason | Record/field evidence required |
| --- | --- | --- |
| REG changes patient name but submits signed diagnosis too | Permitted routine particulars action considered; unexpected diagnosis write denied, not silently mass-assigned | IDENT field allowlist; CLINICAL action denied; target/source version retained |
| User submits `created_by`, `reviewer_actor_id` or issuer scope in a routine form | Protected metadata/decision/scope fields cannot be set by caller merely because present in dictionary | Actual actor/context binding and DECISIONSTAMP/SCOPE; reject unauthorised fields/actions |
| Metadata custodian opens uploaded report | Only permitted metadata; no automatic narrative, raw storage key/source locator or download | FILEMETA versus FILECONTENT/FILEPOINTER and G17 exact selection |
| Clinical source sends only pharmacy instruction | PHARM receives permitted issued item/version, not unrelated diagnosis/plan/financial fields | INSTRUCTION purpose projection, named receiving role/source and XR selection |
| Same public reference guessed in another business | No extra disclosure or association; record scope and target type checked | G06 target/operator/site; public ID is not grant or global match |
| User sets child subject/person link to another patient | No implied relink; disputed established subject goes through source-aware correction | SUBJECTLINK, G15 original/proposed link, IDREV and affected source owner |
| Doctor can see siteA, combined record includes siteB | Unrestricted full combined record denied; separately authorised A projection only if explicitly safe/defined | G06 relevant sites, active grants, field projection and no misleading hidden clinical context |
| Doctor records actual work, cashier has linked charge | Cashier sees necessary service/charge support, not whole note or every specimen/image | FINLINK permitted minimal projection; clinical record grant not inherited |
| Collector sets laboratory report released | Denied as local release even if COL can upload/record custody; source external report may be preserved without reattribution | LAUTH decision/scope, exact evidence version and separate issuer/recipient |
| Clinical recorder preserves unknown source performer | Allowed restricted source capture with meaningful uncertainty; cannot invent actual local author/signature | ATTRIBUTION plus actual audit actor; no fake person UUID |
| Refund requestor adds own local approval fields | Denied; requester is not independent FAPP and decision command/target must match | G12/G13 conflict result, actual actor/delegation and protected stamp |
| Approved refund₹1000/payeeA changes to₹1500/payeeB | Old decision does not authorise changed payout; fresh effect applicability needed | Immutable request/effect revision, G13 limits and G14 execution recheck |
| FAPP delegation expired before payout instruction | New instruction denied/routed to current authority; earlier decision/source history retained | G10 bounds/revocation and current execution check; no inherited grace period |
| Actual outside refund occurred without recorded local approval | Preserve evidence as actual source fact and exception; do not fabricate approval or execute again | G26 movement/source, actual audit actor, unmatched/exception state and reconciliation owner |
| Same approved payout retry returns uncertain provider result | Reconcile same logical operation; no second effect just because request repeated | G21/G22 source/provider identity and approved effect; no blind retry |
| Spouse/paid-by/shared phone asks for clinical report | No automatic representation; request can be captured, scope decision required | G05 purpose, G11 applicable basis, G16/G17 exact selection; not generic care consent |
| Payer query needs a specific clinical page | Request/prepare narrow permissible selection; no auto-send of full chart | FUND source context, RAPP/source restriction, selected EVID version and recipient |
| Participant added to existing patient/finance conversation | New participant sees only separately authorised items; earlier private clinical/financial items not automatically released | G29/G30 item audience, participant grant and disclosure decision |
| Patient downloads old release, new version issued later | Old receipt/history retained; new version needs permitted selection/delivery/review process | EVID revision and G17/G18; no false recall or automatic clinical-review flag |
| Permission removed while scheduled report waits | Recheck current recipient/export scope before send; no old saved-filter authority | G08 removal, G33 actual decision/delivery and current field projection |
| One-site owner views approved group total | Aggregate only as granted; no automatic person list, sensitive filters, tiny-group inference or source mutation | G31 dimensions/privacy rule, G32 projection and separately checked drill-down |
| Metric refresh lacks capacity/source balance | Display unavailable/incomplete and quality reason, not zero/latest value silently carried as current | G25/G27/G28/G31/G32 as-of/source/quality; no altered source facts |
| New API/field/filter added later | No inherited permissive default; classify read/input/filter/export and retest affected command | Explicit field registry/version and typed command; documentation profiles are not enforcement |
| Single clinic doctor-owner also cashier | Routine own competent notes and approved-basis collection allowed under respective hypothetical grants | Separate actual duty/clinical/source facts; sensitive self-approved reversal/access/disclosure exception never inferred from owner title |

<a id="readiness-after-this-refinement"></a>

### Readiness after this refinement

**Prepared:** exact field classification for all437specific clinical dictionary fields,22inherited group-field definitions and six shared columns;39policy profiles; concrete proposed duties/defaults for20approval situations;34foundation/shared evidence record contracts;13conditional domain gap sets and24paper field/approval checks. Counts describe documentation scope, not new tables, completed features or compliance. No per-state authority, all-specialty atomic dictionary or installed permission system is claimed.

**Remaining before any physical migration design can be called ready:** map G01/G02/G06/local actor/facility/party/site contracts to concrete logical foundations; choose public-ID/UUID/generator/actor bootstrap strategy; specify exact action/field/status vocabulary and selected profile/projection policy; type and constrain the new authority/contact/decision/financial-ownership records; choose source-authoritative financial/replay/concurrency and document/history mechanisms; refine typed operational domains when that workflow is included; then review physical namespaces/FKs/indexes/API enforcement/cache/resource/recovery design. Existing unresolved applicable representative, sensitive-service, exceptional-access and retention/disclosure obligations must be carried into selected policies before the dependent sensitive actions, without pretending this research proves a current legal answer.

**What this changes:** there is no longer an unexplained “someone approves” or “the role can edit the page” assumption for the reviewed core. We now name the duty, exact effect, record scope/fields, version, basis, decision actor and separate execution evidence. A real approval is not obtained by this document. Research can move to a bounded logical-foundation/dictionary refinement from these contracts without another broad source loop; database setup, app work and migrations remain outside the current instruction. Customer/product target open, staff feedback later and all37AI hypotheses U.
