# Foundation contracts

**Current successor:** [whole-platform execution contracts](execution/README.md), [current physical v1](database/platform/README.md) and [toolchain/ports](toolchain/README.md). Earlier proposed/descriptive command and pending-choice language below is retained foundation context, not the current API definition or task queue.

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="foundation-integration-and-backend-contract-blueprint"></a>

## Foundation integration and backend contract blueprint

**30 November 2026 — continuation of the authorised research/design work.** The research is now translated into exact logical foundation definitions in three existing owners, plus integration/command/acceptance contracts here. Nothing is scaffolded, installed, migrated, deployed or inserted into an application database. Product/customer target and actual staff delegates remain open; no source current-law/clinical authority judgement is asserted. This is not another broad online research loop.

<a id="foundation-dictionary-reading-path"></a>

### Foundation dictionary reading path

| Primary owner | New proposed definitions / additional fields | What stays reused or external |
| --- | --- | --- |
| [Organisation/people/services](../domains/organisation/dictionary.md#logical-organisation-people-and-service-dictionary) | 21 /150 | Existing `person` and `service_session`; original source forms/labels and conceptual operating relationships unchanged |
| [Contacts/identifiers/patient associations](../domains/patient-access/contact-and-identifier-dictionary.md#logical-contacts-identifiers-and-patient-association-dictionary) | 7 /67 | Existing `patient_record`, person particulars, source association; no new global patient master or forced portal account |
| [Identity/access/approval/disclosure](../platform/access/dictionary.md#logical-identity-access-approval-and-disclosure-dictionary) | 26 /200 | Actual managed Auth/storage remain external; prior clinical care decision, evidence/review and financial records retain their meanings |

Combined:54new **proposed logical definitions** with417record-specific fields, each explicitly inheriting the six common columns and6Provenance fields where stated. These54definitions plus the existing68are122documented definitions, **not122selected SQL tables or a complete hospital schema**. Some associations/value types may decompose or reuse existing physical structures. Code options, constraints, namespace, history/operations and enablement gates still require explicit review; no count is a completion percentage.

Each new field has name, logical type/reference, R/C/O condition, purpose and policy class. Types such as TypedRef/EffectRef/FieldKeySet have [explicit shapes/limits](../platform/access/hybrid-access-model.md#foundation-logical-types-and-reference-contracts), not opaque JSON. The four [additional foundation classes](../platform/access/hybrid-access-model.md#additional-foundation-field-policy-classes) supplement the39earlier clinical profile labels without reinterpreting them as installed permissions. The new [local-control states](../platform/access/hybrid-access-model.md#foundation-local-control-state-proposals) are proposals for authority metadata, not a redesign of clinical/claim statuses.

<a id="concrete-ownership-and-reference-decisions"></a>

### Concrete ownership and reference decisions

| Concern | Proposed logical decision | Constraint / consequence |
| --- | --- | --- |
| Business and data responsibility | Party, operating responsibility, facility and explicit record-authority scope distinct | No SaaS account=party=facility=site=tenant assumption; no automatic global organisation/person match |
| Place, team and service | Site/location, department, service definition/offer and place associations separate | A shared building or cross-site team is not a shared business, bed occupancy or unrestricted chart |
| People | Reuse existing source-scoped `person`; explicit work, party-capacity and patient associations | Same doctor may be worker, owner, account holder and patient; link purposes do not create blanket data access |
| Patient particulars | Existing local registration holds its original names/DOB/age/reference; optional source-labelled extras/contacts separate | No silent DOB/name duplication, forced full DOB, sex/gender conversion, family auto-link or new patient per appointment |
| Contacts/addresses | Source value plus exact typed holder/use; exactly one holder in each use record | Shared value not unique person/authority; unknown components preserved; changed use does not rewrite independent source history |
| Role authority | Published role version + current scoped assignment and mandatory policy/clinical/relationship conditions | G08effective grant derived from approved bindings; no independently editable competing permissions. No capability fromB combined with scope only fromA |
| Subject references | Clinical @party/@facility/@site/@actor now map to explicit foundation definitions | Existing68dictionary field/type rules unchanged; implementation must still choose real FK/typed association representation |
| Sensitive action | Domain-owned exact proposed effect, separate local request/decision/execution | No generic JSON patch, caller-set approver, approval-as-payment, or remote send assumed atomic with SQL |
| Disclosure | Exact subject/version/recipient/item projection plus actual issue/acknowledgement evidence | Care-purpose consent or file possession not global sharing permission; selected derivative retains original version lineage |
| Scope/privacy | Explicit record scope and compatible endpoint checks, even for metadata/relations | None/missing selector is not all. Full combined record needs complete applicable paths for restricted portions; partial view must be explicit and meaningful |

<a id="proposed-bootstrap-sequence-without-inventing-users"></a>

### Proposed bootstrap sequence without inventing users

1. A separately trusted setup procedure verifies the real commissioned human/service identity and initial operating-authority basis. Do not infer that anyone who signs up is the owner or create a fake Auth UUID/clinical professional. The new `actor` may self-reference common audit columns only for that real verified initial principal under trusted capture; this is a metadata bootstrap, not self-approved application authority.
2. Bind actual trusted Auth issuer/subject to the actor. Create necessary party and provisional record-authority context, preserving unknown legal/service details rather than asserting verification. Provisional setup is not public clinical access.
3. Record a bounded `bootstrap_authority_event` naming that actor, exact scope, actual trustee basis, expiry and an explicit reviewed setup-only action subset. No clinical signing, bank/payout, unrestricted support or runtime fallback. Setup guard also constrains the *effect*: a role-publication command cannot smuggle clinical/financial permissions into a setup-only result.
4. Establish the reviewed initial policy/projection/role definitions and exact scope members. Initial publication/assignment decisions can cite this specific bootstrap event rather than manufacture a prior staff assignment. Actual decision fields remain actor/time/effect-bound; no merely textual note establishes authority.
5. Activate only the accepted bounded setup grants, record actual provisioning and close/expire the bootstrap window. Properly issued ordinary grants retain their historical basis; closing the window prevents new bootstrap acts, not deletion of prior evidence.
6. Later clinical, patient/representative, financial, disclosure and support powers require their actual ordinary applicable authority and source/competence/independence checks. Do not infer them from the setup role or legal-owner name. Which real commissioned actors/delegates fulfil these duties is deployment/onboarding configuration later, not an invented committee or a staff-interview gate for this research.

This is a design sequence, not executed onboarding. Real service facts and past outside transactions can still be preserved as source evidence when an approval is absent, without pretending the app may originate a new protected act. Bootstrap/outside-source capture cannot bypass the ordinary protected command path.

<a id="backend-query-and-command-contracts"></a>

### Backend query and command contracts

Candidate page paths remain those in the190page catalogue. The following contracts are descriptive boundary names, not implemented endpoints/functions or final method signatures. For every protected operation: verify actual actor/session → resolve current operating context/action/scope and relevant source facts → validate the exact typed input/field allowlist → evaluate compatible grants/attributes/relationships/version/approval → run bounded query or checked domain command → return minimal permitted projection → record appropriate safe action/operation evidence. Do not return raw ORM records, UUIDs, credentials, hidden fields or privileged error details by default.

| Contract / relevant pages | Input / records used | Authority and atomic condition | Output / failure contract |
| --- | --- | --- | --- |
| Find patient — `patient.list`, registration | Permitted local issuer/context, bounded search/page/filter; IDENT plus purpose contacts/references | REG/SCHED/relevant care projection; hidden clinical/contact fields cannot be used to enumerate another business; no automatic matching/merge | Only permitted public refs/particulars and scoped count/as-of. No-match vs not-disclosable policy explicit; contact equality not identity conclusion |
| Register patient — `patient.new` | Supplied local patient particulars/source uncertainty; optional person/related people/contact/address uses | Actual REG scope; no compulsory national ID/exact DOB/person link/account; each supplied reference/type/holder checked. Same source/operation retry must not create another registration without explicit new intent | Registration reference and permitted summary. Unknown remains unknown; suspicious match goes to review, not auto-merge or a false local identity |
| Correct particulars — `patient.edit` | Exact target/reference and expected version, permitted fields, source/basis | Routine authorised correction differs from disputed relink and signed clinical/financial correction; only declared fields, no scope/audit/approver inputs | Updated local view or controlled review request/conflict; no automatic change to outside records or copied historic documents. Exact domain revision/effect contract remains needed before implementation |
| Maintain contact/use — patient people/contacts | Typed single holder, source value and purpose; optional related person claim | Purpose-specific owner allowed to maintain that use; contactability check separate actual action; different patient's/helper's data not automatically editable | Safe chosen use and reported/checked state; no implicit representation or medical-message authority |
| Read patient clinical context — patient/clinical detail | Authorised record public reference, required version/source context | Relevant clinical/data relationship and combined-site/field projection; actor being creator/owner/admin not sufficient | Only required clinical/source facts and authorised linked versions; no every-field hydration or unfiltered attachment list |
| Configure site/service — directory/admin | Exact approved operator/context, site/team/service definition/version and source limits | CONFIG administrative action plus actual accepted operating/service authority where asserted. Controlled source-vocabulary/field contracts; no SQL/schema/policy script supplied by user | Governed planning/current directory projection, with unknown/registration/readiness limits; not actual service acceptance/bed readiness |
| Grant role or clinical scope — access/admin | Exact actor/role/policy/projection/scope/period and source decision; practice evidence separately | Known implemented capability set; competent independent grant authority/no self-elevation; clinical/representation/source period distinct; same-scope source path checked | Actual limited grant/decision outcome, not a global role token; eligible but not active remains pending. Expiry/removal respected on future operations |
| Decide sensitive action — refund/grant/disclosure detail | Current submitted request, immutable typed effect/source version, actual current decider | Compatible assignment/delegation or initial setup-only bootstrap path; required independence, exact effect/limits/current policy, no client decider/status/time | Attributed local decision; changed/expired/withdrawn effect fails applicability. Outside payer/source decision not reclassified as local authority |
| Execute approved effect — finance/disclosure | Exact valid decision/effect and scoped logical operation/source route | Recheck current executor/decision applicability and prior result; expected revision/concurrency safeguards. Network side-effect operation/attempt contract required; SQL transaction alone insufficient | Actual instructed/pending/confirmed/failed/uncertain result plus evidence, not automatic completed. Uncertain/replayed effect reconciled without another posting/send |
| Share/download selection — record/patient/partner views | Exact item/version/projection/recipient/purpose and delivery source | RAPP/source restrictions + permitted subject/representation/partner scope; metadata permission not file body; actual issuer only selected scope | Permitted content/derivative and issue/receipt evidence; no raw storage pointer/other versions/whole chart. Clinical review remains separate |
| Scoped report/run/export — reports | Definition version, source window/as-of/zone, allowed dimensions and filters | Approved aggregate/projection; denominator/population scopes before counts/grouping; separate detail/export/current recipient authority | Reproducible permitted result/quality counts or incomplete source, not zero/fictional KPI. No aggregate→clinical/HR export shortcut |
| End/restrict access — IAM/support | Actual affected scope/action/grant/version, removal/restriction basis and authority | Applicable competent decision, typed restriction extent, no arbitrary self-grant/restriction spoof; planned in-flight/expiry policy explicit | Future access/exports re-evaluated; signed/source history kept, old downloaded copy not assumed recalled |

**Query/command placement:** thin Next pages/route handlers/adapters in an eventual owning client; domain queries/projections, commands/invariants and policy-fact loading remain domain-owned. Shared SSR/auth transport, policy types and database transaction mechanics may be packaged when real consumers justify them. The typed field/capability/page registry can generate safe names/references after contracts settle; a field/path constant is not a permission. No package, app or registry implementation is created now.

**Concurrency/replay obligations:** role/policy/source-version change, two conflicting approvals, competing payment allocations and uncertain external sends need explicit locking/version/isolation/idempotency design and later tests. A transaction or signed cookie alone does not promise immediate revocation, no over-allocation or remote exactly-once effects. The foundation exposes actual actor/effect/decision/source relations so those guards can be implemented without inventing missing evidence.

<a id="foundation-paper-integration-checks"></a>

### Foundation paper integration checks

The labels below are fictional aliases, not chosen public-ID formats or inserted users. These12checks use explicit hypothetical authority; they are not runtime/SQL tests.

| Check | Expected record and authority interpretation |
| --- | --- |
| Small clinic owned/operated by one doctor | Party plus facility/site/service use and operating responsibility; one person may link in individual-party, work and account capacities. Separate scoped role/clinical decisions still needed; no universal HR department/committee |
| Hospital has two sites and one shared department | Same facility can have two site uses and a cross-site department assignment; physical rooms separate. Department relation does not grant staff all-site records |
| Outside lab collects in hospital but tests elsewhere | Independent fulfilling party/accepted source report preserved; location/branding does not merge operators. No fabricated hospital report author/testing event |
| A doctor is also a patient | Explicit separate local work/account/patient contexts; no employee-directory-to-clinical auto-link or permission |
| Two patients use one helper phone | Two purpose-specific contact uses, separate related-person claims; same contact value creates no merge or broad helper access |
| A newborn/unidentified patient lacks DOB/national ID | Existing provisional patient_record and source particulars permitted; no fake person, exact birth date, parent account or global ID required |
| Credential copy and current login exist | They do not manufacture individual clinical scope/assignment or accepted care responsibility; verification and grants separate |
| Role grants clinicBsigning, clinicAreception | Deny clinicAsignature; capability/scope/purpose path must independently apply to requested portion. Two complete permitted site paths may support a defined combined view, never partial grant stitching |
| Request proposes one effect but version/payee/recipient changes | Previous decision cannot silently authorise revised effect; preserve original request/decision and route new applicability |
| First setup has no prior ordinary staff grant | Real trusted actor/binding, provisional scope and bounded bootstrap evidence resolve initial dependency; no fake Auth user or universal setup bypass |
| Money paid/refunded outside without local approval | Preserve actual source/confirmation and exception in financial domain; do not fabricate authority_decision/execution or execute again |
| A report-copy recipient opens a delivered version | Exact disclosure selection/delivery receipt, not all linked patient fields/future documents or proof of clinician review |

<a id="record-purpose-coverage-and-deliberately-remaining-work"></a>

### Record-purpose coverage and deliberately remaining work

| Earlier contract purposes | Foundation treatment now | Not silently completed |
| --- | --- | --- |
| G01/G02actor/operating scope | Explicit actor/auth binding, party/facility/site/responsibility/scope and local bootstrap definitions | Actual user/project/operator authentication/verification and physical deployment |
| G03–G06contacts and protected scope | Typed address/contact/use/holder and resource-scope bindings | Exact physical typed-FK strategy and per-domain scope projections |
| G07–G14policy/grant/clinical/delegation/representation/decision/execution | Explicit versioned policy/field projection, scoped assignments, clinical/representation/delegation and request/decision/execution | G08effective grant derived; no extra mutable truth. Full effect-version/operation/provider side-effect implementation and real grants not created |
| G15correction | Read/action/impact boundary and existing source association retained; backend contract distinguishes routine correction and reviewed relink | Exact immutable correction/proposal/history record per domain, financial reversals/clinical addendum implementation still required |
| G16–G20disclosure/support/audit | Exact request/selection/delivery, limited assistance and minimal trusted audit | Applicable rights/retention schedule, object delivery/revocation and high-volume audit storage policy |
| G21–G28operations/finance/capacity/census | Their source/effect/authority/time needs remain explicit, with exact scope/party/actor references now available | Detailed logical operation/attempt, financial source/ledger/responsibility/reconciliation and capacity/census dictionaries before enabling those workflows |
| G29–G34coordination/reporting/insights | Their field/recipient/role/policy/run/as-of needs linked to foundation references | Complete conversation/audience/run/delivery/insight typed dictionaries and approved KPI definitions/refresh budgets |
| G35–G39RBAC | Exact capability, versioned role/binding/scoped assignment/restriction definitions; compatible-scope and mandatory-guard semantics | Final executable registry, physical access/query enforcement and tested evaluator choice |

**Next bounded design work:** map the logical ownership sets to a reviewed candidate PostgreSQL namespace/constraint/history plan and settle the remaining identifier/UUID/typed-reference/migration contracts; separately refine each operational domain when its workflow is included. This foundation is concrete enough for physical-design planning, not authorisation to apply it. Do not create every operational/optional app or all future specialty tables just because their purposes appear in research. Hosting remains end phase; no staff-interview prerequisite, no implementation/migrations/live commands. Existing37AI hypotheses remain untested.
