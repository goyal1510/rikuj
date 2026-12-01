# Hybrid access model

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="explicit-rbac-abac-and-relationship-design"></a>

## Explicit RBAC ABAC and relationship design

**30 November 2026 — explicit architectural naming and proposed design.** Earlier page/field/approval work already specified duties, scope, time, record state and relationships, but had not fully named their RBAC/ABAC composition or selected an evaluation library. This section makes that composition explicit after the read-only `jayantgoyal` reference study. It is not a claim that role/attribute policies are installed. Existing39field-policy profiles remain documentary classifications; the190page keys and68clinical definitions are unchanged.

<a id="how-the-three-models-fit-together"></a>

### How the three models fit together

| Layer | Plain meaning | Proposed Rikuj example | Facts are authoritative from |
| --- | --- | --- | --- |
| RBAC: role-based access | A role template groups actions a person may be eligible to perform | Reception may search/register; an appropriate clinical signer may sign; refund approver may decide a financial request | Current approved role/capability bindings and scoped assignments; not user-entered role/profile text |
| ABAC: attribute-based access | The action is allowed only when relevant actor, record and context conditions hold | Right business/site/service, active dates/delegation, editable version, allowed fields and independent approver | Verified actor plus server-loaded scope/source/version/state and policy facts; not client claims |
| Relationship-aware access (ReBAC concerns) | A particular relationship connects the actor to this subject/work/record | Accepted clinical responsibility, assigned specimen work, patient self/representation, approved recipient or bilateral partner work | Accepted scoped relationship/evidence, not shared phone, directory listing, name, link possession or `created_by` |
| Database and application enforcement | Apply the decision where records and side effects are accessed | Authorised list predicates, field-aware DTO/input, checked command/transaction, protected file/report/worker operation | Deliberate server and appropriate database constraints/grants/RLS; no assumption a UI engine automatically enforces SQL |

**Proposed rule:** there must be at least one valid capability-grant path **for the exact requested scope and purpose**, plus every applicable attribute, relationship, field, version and approval condition; an applicable explicit restriction wins. Expired/inapplicable assignments are simply not valid grant paths—one expired assignment does not itself revoke a different valid grant. A suspension/restriction must be explicitly represented and applied at its actual scope. Unknown authority does not turn into a positive grant, though actual supplied source evidence may still be preserved through restricted intake.

**Avoid scope stitching:** a person's clinicA reception role plus clinicB clinical-signing role must not produce permission to sign clinicA notes. Evaluate capability and scope together on the same applicable assignment/delegation path, not “union all capabilities” AND “union all clinics”. Multiple valid duties can still combine legitimately within the same applicable context, with explicit approval-conflict checks. This is a material extension beyond copying a product-wide capability set from a personal app.

<a id="trusted-attribute-and-relationship-catalogue"></a>

### Trusted attribute and relationship catalogue

| Category | Attributes/relations to resolve | Boundary |
| --- | --- | --- |
| Actor | Actual authenticated human/service, active account, scoped duties/assignments, current delegation and any required assurance | Auth proves identity; a username/avatar/job title/`user_metadata` role is not authority. Required MFA/recent assurance is an action policy choice, not universal clinical law |
| Operating context | Operating business/facility/site, offered/contracted service, local versus outside source ownership and effective dates | Sidebar selection and request path cannot add scope; same building or group brand not one operator |
| Resource | Typed record identity, owning scope, relevant sites/subjects, version, sensitivity/purpose, actual source and current assertion state | Public reference guessing, linked-record ownership or writer identity does not grant whole-resource access |
| Action and fields | Canonical action key, read versus create/correct/sign/approve/release/execute/export, requested input and output projection | No generic update covering approval/actor/scope/posted facts; hidden fields cannot be filters/search/export side channels |
| Relationship | Accepted care/work responsibility, source recipient, subject representation, party/payment responsibility and partner relationship | Role grants do not prove these relationships; not every appointment/roster/link implies accepted care |
| Time and source | Current effective grant/delegation, service period, actual event/source precision, target revision and applicable policy version | Source history may be recorded without current source actor identity; it cannot manufacture current local approval |
| Sensitive effect | Approved request/effect/version, allowed amount/payee/recipient/source portions, independent decision and prior operation outcome | Recheck at execution; no old decision reused after material change or uncertain external side effect retried blindly |
| Restrictions | Explicit actor/record/action/field restriction with scope/basis/effective period | Not an arbitrary user checkbox or forever-global denial; applicable rights/special-service rules must actually be selected |

The existing G01–G34contracts and field overlay supply most of this vocabulary; a scope/field/decision condition is not automatically a new database column on every clinical table. Reuse explicit typed links and purpose-scoped projections. A database-backed policy model should not become an arbitrary scripting language or generic JSON source of clinical/financial truth.

<a id="rbac-configuration-contracts-completing-the-earlier-gap-set"></a>

### RBAC configuration contracts completing the earlier gap set

These five additional **C conceptual purposes** supplement G01–G34; combined there are39reviewed contract purposes, **not39approved SQL tables**. They are separate from the39field-profile labels. G08may become a derived effective grant/projection of G35–G38 plus approved direct exceptions; do not keep two independently editable sources of the same permission. Existing schema/table count stays unselected, and each new persisted entity/link follows the six common-column decision.

| Key / purpose | Candidate information and links | Who may maintain/decide; limiting rule |
| --- | --- | --- |
| G35 `capability_definition` | Stable action key; domain/resource/action; description; sensitive-effect marker; required policy/field/context contracts; allowed service applicability; definition version/source | Reviewed domain/GOV owner; application commands reference only known definitions. Adding a DB string does not create a new executable capability |
| G36 `role_template` | Role key/name; applicable function/audience/operator context; version/effective period; maintenance authority; approval basis; permitted scope kinds | Approved operating/domain authority; no automatic `admin`/`owner` super-role. Role template is not employment, clinical scope or an individual's grant |
| G37 `role_capability_binding` | Role version; capability definition; applicable condition/profile reference; scoped limits; effective policy/approval basis | Role/policy maintainer within delegated range; current authority approves. Binding cannot remove mandatory field/clinical/relationship/independence constraints |
| G38 `scoped_role_assignment` | Actor; role version; business/facility/site/service/purpose/resource scope; effective bounds; decision/delegation/source reference; assignment state/removal evidence | Separate eligible grant approver and provisioner as selected. Never merge role permissions across unrelated scopes; self-assignment not self-elevation |
| G39 `access_restriction` | Affected actor/resource/action/field scope; explicit restriction kind/basis; source authority/decision; effective bounds; review/removal evidence | Appropriate competent restriction authority; known scope/period and review. Expired role is not automatically an explicit all-role ban; restrictions cannot be client-created spoofed authority |

**Capability naming proposal:** retain dot-based stable keys, referenced from one typed registry. Examples only: `patient.registration.read`, `patient.demographics.update`, `clinical.note.sign`, `finance.refund.approve`, `records.disclosure.release`. These illustrate domain/resource/action—not a final namespace or imported literal role list. The reference enforces product/resource/action; our product entry/contract scope and domain action namespace must be resolved deliberately rather than overloading “patient” as a deployed product. Role assignments, bindings, policy versions, field projections and service entitlement are governed data; handler action identity and implemented commands remain reviewed code contracts. No runtime user can invent a permission string to obtain a backend operation.

<a id="policy-engine-and-enforcement-options"></a>

### Policy engine and enforcement options

| Option | Primary evidence / fit | Proposed decision and proof still required |
| --- | --- | --- |
| Typed in-process policy boundary with database-backed role/scope/relationship facts | Closest to the reference's explicit capability/owner/domain checks, while formalising our field/approval contracts | **Baseline architecture proposal.** Keep one named decision contract and owning source facts; no scattered role-name checks or hand-coded every-user exceptions. Query/command/database projection parity and maintenance need explicit tests |
| CASL as in-process evaluator | [CASL's maintainer README](https://github.com/stalniy/casl) describes action/subject/condition/field restrictions | **Leading library candidate, not installed/selected by fiat.** Evaluate our fixed cases and field projection; library does not fetch trusted grants, decide clinical rights, create approvals or automatically generate safe Drizzle/RLS predicates. This review did not verify a compatible SQL translation boundary |
| OpenFGA for a relationship service | [Official roles/permissions modelling](https://openfga.dev/docs/modeling/roles-and-permissions) uses models and relationship tuples | **Conditional later option.** Useful to evaluate if independently deployed services need shared complex relationships; introduces a separate model/data/service consistency boundary. Do not duplicate authoritative clinical assignments/approvals into a graph without update/revocation/source contracts |
| Supabase custom-claim RBAC example | [Official RBAC guide](https://supabase.com/docs/guides/api/custom-claims-and-role-based-access-control-rbac) demonstrates role/claim/policy mechanics | **Reference, not copied healthcare policy.** JWT metadata alone is not our full live role/relationship/field/approval model; authentication claims, current server facts, API exposure, object grants and row/field protection remain distinct. No hook/function/example migration is created |

A React `Can`-style helper or menu filter is useful presentation only. Server loaders/route handlers/actions, record search/counts, file access, scheduled exports, background jobs and actual side-effect commands must independently enforce the applicable decision. Prefer a server data-access boundary and minimal DTO, consistent with [Next.js authentication guidance](https://nextjs.org/docs/app/guides/authentication); request proxy and page layout are not the sole security boundary.

**Decision result contract proposal:** allowed/denied; permitted projection/input command scope; applicable policy/grant/relationship/decision references; required next checks/obligations; safe denial reason. Full sensitive policy facts stay server-side. List filtering and aggregate population must agree with detail/command access before pagination/count; field display masking alone cannot fix a broad query. Mutations need current applicability and source-version/concurrency checks; network side effects require the G21/G22operation/confirmation boundary rather than pretending SQL makes a remote send atomic. Source of truth, row policy and application enforcement must not diverge just because the same library name appears on both sides.

<a id="hybrid-policy-paper-checks"></a>

### Hybrid policy paper checks

| Case | Expected proposed decision | What it demonstrates |
| --- | --- | --- |
| Reception role for clinicA opens Asha's permitted registration atA | Allow necessary registration fields under active scope/purpose | RBAC plus record scope and field projection, not full clinical chart |
| Same person has signer role only at clinicB and reception atA | Deny signing clinicA note | No cross-assignment capability/scope stitching |
| Current siteA and siteB grants, combined record requires both | Full view only if both applicable projections/record conditions permit; separate limited view requires explicit definition | Multi-site policy is resource-sensitive, not a global role name |
| A doctor created a record but care/grant now ended | No future access solely from `created_by`; historical authorship retained | Writer identity is not lasting ownership grant |
| Nurse can record own competent administration but cannot approve refund | Allow actual nursing command; deny financial decision | Duties and scope of practice differ from universal staff role |
| Patient/helper may book but has no clinical-copy authority | Permit own allowed booking request; deny ungranted report disclosure | Representation/action/recipient relationship not implied by account/family label |
| FAPP capability exists, but approver is requestor or decision targets old payee | Deny protected approval/execution under selected independent-effect policy | Role capability alone insufficient; conflict/version attributes matter |
| Active valid grant exists alongside unrelated expired assignment | Evaluate valid path; do not turn expired assignment into universal ban | Invalid grant path versus explicit restriction distinction |
| Applicable explicit suspension covers the requested signing action | Deny even if role template otherwise includes signing | Applicable restriction precedence, preserving unrelated permitted duties |
| Partner receives one report/version or support receives one access window | Allow only selected relationship/projection/time; deny unrelated chart/expired next access | Scoped relationship and current context, not directory/ticket membership |
| Manager can see approved group aggregate | No automatic identifiable drill-down/export or arbitrary hidden-field filtering | Aggregate/action/field permissions independent |
| Same event replayed by service actor in another business | Do not accept actor's claimed role/site or create another effect | Trusted service scope, operation identity and source authority |

These12cases supplement the earlier24field/approval and14page examples; none was run against an application/database or a third-party policy engine. The next design comparison must preserve these outcomes under any selected evaluator, schema and query plan. Source inspections and current library docs establish architectural options, not demonstrated deployment/security, licensed healthcare completeness or adoption. Research only, no code/migrations; staff feedback later;37AI U.


<a id="foundation-logical-types-and-reference-contracts"></a>

### Foundation logical types and reference contracts

The new dictionary uses the existing clinical Text/Code/UUID/Integer/Boolean/Date/Instant meanings and Common/Provenance inheritance. No SQL types, selected ORM declarations, status enums or migrations are introduced. Local version numbers are positive local metadata, not fabricated original document versions. Date ranges require ordered known bounds; absent/uncertain historical dates are not silently active grants. Known local decisions/grants require actual trusted instants; source-only partial history is preserved as evidence without manufacturing local authority.

| Logical type / boundary | Exact shape and validation meaning | Physical/storage decision still separate |
| --- | --- | --- |
| `TypedRef` | `record_kind_key` from a reviewed finite contract registry plus `record_id` UUID; exact version identity where the registered kind uses a separate version record. Resolve only registered type/record/authority scope. A raw URL/table string or untyped arbitrary UUID is not this type | Must materialise enforceable per-domain FKs/typed associations or another reviewed constrained representation; not a generic unchecked `entity_type/entity_id` or JSON lookup |
| `EffectRef` | `effect_contract_key`, exact domain-owned `source_record_ref` (TypedRef) and `effect_revision_key`. Material proposed fields and source version are frozen/reconstructible once submitted; display summary/hash alone is not the effect. Non-material command state may transition separately | Domain proposal/version/history implementation and atomic expected-version checks must be selected; no arbitrary executable payload or generic clinical JSON source of truth |
| `FieldKeySet` | Explicit finite set of pairs `record_kind_key`/`field_key`, checked against declared field/input/output contract. Each field remains separately typed; empty set means no fields, never wildcard | Array/normalised association representation and constraints remain physical design; no dynamic SQL identifier from caller; read/input/filter/export sets separate |
| `CapabilityKeySet` | Explicit finite set of known implemented action keys; bootstrap accepts only a reviewed setup-only subset under its actual scoped authority | Not free-form script, SQL, regex permissions or a DB-created action handler; final registry version/representation before migrations |
| Clinical `@actor` | New `actor` identity, with actual local human/service writer and checked auth binding where applicable | Not a source clinician/person, auth email, role name, claimed `user_metadata` or caller-supplied UUID |
| Clinical `@facility`, `@site`, `@party` | New `facility`, `site`, `party` logical definitions in the setup owner | Their UUIDs identify local source-scoped records; same name/site does not prove another operator's identity or access |
| Clinical `@storage_object` / Auth subject | Remain managed external platform contracts. Auth issuer/subject binding verifies actual authentication; storage access resolves exact permitted object/version | No replica Auth user/password/session or storage-object table created by this dictionary; actual project/connection/storage contract remains later |
| `Code<family>` | A reviewed version/binding with purpose-specific allowed assertions and transitions, retaining original labels/unknown source when appropriate | Options can be governed data, but changing a label/colour cannot grant a capability or alter approval semantics; full production value list not silently selected |

**Scope combination clarification:** each required portion of a combined record needs a valid capability+scope+purpose+projection path. One assignment may cover all portions, or several independently complete paths may cover their own sites under an explicitly allowed combined-view policy. Never take signing capability from clinicB and only record/site access from clinicA. An allowed partial projection must be explicitly defined and clinically/financially meaningful; no silent dropped portion of a supposedly complete record.

<a id="additional-foundation-field-policy-classes"></a>

### Additional foundation field policy classes

The39earlier clinical field-profile labels remain unchanged. These four additional documentary classes cover the new foundation; they are not production permission enums. The new field dictionaries give a class per field, with narrow exceptions such as DECISIONSTAMP or SUBJECTLINK. SOURCE/Common inheritance still follows the parent record's restricted purpose, not a general metadata-read grant.

| Class | Read projection | Write/approval boundary |
| --- | --- | --- |
| SETUP | Approved necessary organisation/site/team/service directory context for the relevant function; source/registration limits visible where permitted | Delegated setup maintainer proposes records; actual operating/service authority accepts claimed authority/readiness separately. No legal-name, clinical licence, cross-business access or bank power from a directory edit |
| WORKFORCE | HR/competent credential/scope reviewer and delegated lead only necessary engagement/assignment/qualification projection; approved professional directory is narrower | Appropriate owner captures facts; verifier own check; clinical delegate own practice decision; ACCESS independently grants system actions. No reception/owner automatic pay/personnel-file access |
| AUTHORITY | Restricted current setup/access/GOV/operating function for the actual purpose; subject can see specifically permitted own outcome, not all policy/other people | Known local actor/current grant/decision/provisioning commands only; role/scope/actor/publication/restriction fields not generic form inputs. Separate decision/provisioner/execution and no self-elevation |
| APPROVAL | Proposed effect and necessary evidence for actual requester/competent decider/executor; outcome projection can be narrower than full evidence | Each party records only its actual request/decision/issue/result. Decision actor bound to current applicable authority, exact material version and conflict rules; outside source claim not converted to local approval |

Foreign keys and typed links always require endpoint/scope checks even where a field has a different content class. A classifier or readable name does not grant permission to dereference linked clinical, payroll or finance content. Local verified/active/published/signed/approved/confirmed fields are outcomes of checked commands, not arbitrary client-selected status changes; unknown values can be preserved in restricted source intake without faking those milestones.


<a id="foundation-local-control-state-proposals"></a>

### Foundation local control state proposals

These are **proposed machine meanings for new local authority metadata**, not copied clinical workflow statuses, installed Postgres enums or a mandatory source-form vocabulary. Human labels/help text/presentation can be governed separately; changing a label/colour cannot change a transition or grant authority. Other source/domain category families retain exact source meaning and require their own approved bindings. An asserted local milestone still needs the field/decision evidence; preserving an outside claim never activates these local controls.

| Code family | Proposed local values / action meaning | Important guard |
| --- | --- | --- |
| actor_kind | human; service | Actual verified local principal; neither is a clinical role |
| actor_state | active; restricted; disabled | Normal protected work requires active applicable authority; restricted/recovery paths must be explicitly defined, never broad clinical fallback |
| identity_binding_state | pending; verified; restricted; ended | Only current accepted verified subject binding supplies authenticated actor identity; email/phone not binding key |
| role_template_state | maintained; retired | Template existence grants nothing without published applicable version and valid scoped assignment |
| role_version_state / authority_policy_state | draft; published; restricted; retired | Publishing is a checked action over exact revision; no draft or expired/restricted version as current authority. New version does not silently rebind old assignments |
| role_assignment_state | requested; active; restricted; ended | Active assertion plus actual period/source/role/policy/scope required. Expiry is derived from time; need not overwrite history to add an expired flag |
| clinical_scope_state | requested; current; restricted; ended | Separate clinical competence/scope and system grant must both apply; no roster/account shortcut |
| representation_state | active; restricted; ended | Only accepted basis produces a grant; pending/claimed relationship belongs to intake/request/source evidence |
| restriction_state | proposed; current; removed | Current explicit restriction applies only to its scope/action/fields and period; removal needs a decision; expired unrelated assignment is not restriction |
| authority_request_state | draft; submitted; withdrawn; resolved | Material effect frozen at submission; revise via new effect/request. Withdrawal blocks future use without rewriting old valid actions |
| authority_decision_outcome | approved; declined; needs_information | Each is an actual attributed local decision. Not-yet-decided stays absence of decision/request state; outside approval remains source evidence |
| execution_result | instructed; pending; confirmed; failed; uncertain | Request/approval/HTTP transport not confirmation. Reverse/correct an actual financial effect through its own sourced domain path |
| delivery_transport_result | pending; accepted; failed; uncertain | Transport acceptance is not recipient acknowledgement or clinical review |
| bootstrap_state | open; completed; revoked | One bounded initial setup window may cover only its explicit setup actions; expiry also ends future bootstrap use. Closing does not retroactively erase properly created ordinary grants/history |

No time grace, approval amount threshold, statutory consent age or clinical sign-off deadline is invented. Current active decisions/commands must use their applicable rule version; source and historical states remain separately attributable. Typed bindings and complete transition conditions require physical/API tests later, not a claim that these words implement a state machine.
