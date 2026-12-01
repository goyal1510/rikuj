# Dictionary

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="logical-identity-access-approval-and-disclosure-dictionary"></a>

## Logical identity access approval and disclosure dictionary

**30 November 2026 — proposed logical foundation v1, research/design only.** This defines actual actor and authenticated identity, role/capability/version/scoped assignments, local decisions and exact disclosure evidence. It follows the [reviewed conceptual structure](../../domains/organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people), existing source field owners and [hybrid access design](hybrid-access-model.md#explicit-rbac-abac-and-relationship-design). Names, logical types, requiredness, references and field-policy classes are now explicit proposals—not observed universal source forms, SQL tables/namespaces, Drizzle declarations, current legal grants or an implementation. No code, migration, project or runtime record was created.

**Shared definitions:** every definition below inherits the exact [six common columns](../data/common-columns.md#common-columns-inherited-by-every-record) and [Provenance group](../data/reusable-field-groups.md#field-group-provenance) from the existing clinical dictionary. Inheritance is explicit and does not duplicate/rename those fields. New local UUID references resolve to the named definition; original/source references remain text with issuer context. Every persisted association follows the same common-column rule. Existing68clinical definitions/437specific fields are reused unchanged, especially `person`, `patient_record`, `service_session`, `source_association` and `evidence_version`; these are not new duplicate masters.

**Requiredness:** R = known local capture fact required for this logical record; C = required only for the stated supplied pair or asserted milestone; O = optional/unknown. Do not invent exact dates, credentials, legal names, actors, authority or receipt to make an assertion pass. Preserve incomplete outside history as sourced evidence or an explicitly provisional record; asserting current local grant/approval/verification requires actual local authority and known evidence. Unknown does not become zero/false/normal/active. Empty optional selectors or missing scope never mean all records.

**Types and policy:** Text, Code<family>, UUID, Integer, Boolean, Date and Instant have the existing dictionary meanings; code bindings/allowed transitions remain reviewed vocabulary contracts, not deployed hardcoded enums. New [TypedRef/EffectRef/set meanings and guards](hybrid-access-model.md#foundation-logical-types-and-reference-contracts) are explicit logical value shapes, not hidden generic JSON or automatic SQL columns. The policy column applies the [existing profiles](field-policy-profiles.md#field-policy-profiles) plus four [foundation classes](hybrid-access-model.md#additional-foundation-field-policy-classes). Apply record/page/action/scope/field/version/recipient conditions together; no class name is itself a grant. State/issuer/actor/signature/decision fields are command-bound, not an unrestricted input form.

<a id="logical-identity-access-approval-and-disclosure-dictionary-index"></a>

### Logical identity access approval and disclosure dictionary index

| Definition | Meaning | Additional fields |
| --- | --- | --- |
| [`actor`](#foundation-record-actor) | Actual local human/service writer identity, distinct from a clinician/source subject. | 6 |
| [`auth_identity_binding`](#foundation-record-auth-identity-binding) | Verified authentication-subject to local actor mapping; email/phone not identity key. | 7 |
| [`capability_definition`](#foundation-record-capability-definition) | Stable domain/resource/action contract referenced by executable handlers and governed role data. | 7 |
| [`role_template`](#foundation-record-role-template) | Stable role grouping identity, not a person duty grant. | 5 |
| [`role_template_version`](#foundation-record-role-template-version) | Immutable approved meaning of a role and its capability bindings. | 7 |
| [`role_capability_binding`](#foundation-record-role-capability-binding) | One versioned role-to-capability relation with constrained policy reference. | 4 |
| [`authority_policy_version`](#foundation-record-authority-policy-version) | Named reviewed rules/conditions, not arbitrary database scripts or a consent flag. | 10 |
| [`field_projection_version`](#foundation-record-field-projection-version) | Reviewed per-action read/input/filter/export field set. | 7 |
| [`access_scope`](#foundation-record-access-scope) | Approved purpose/context for a grant; not independently an authority grant. | 5 |
| [`access_scope_member`](#foundation-record-access-scope-member) | Explicit typed target selector in an access scope. | 8 |
| [`scoped_role_assignment`](#foundation-record-scoped-role-assignment) | Actual actor/role-version grant tied to one compatible scope and period. | 9 |
| [`bounded_delegation`](#foundation-record-bounded-delegation) | Explicit narrower authority given by a current eligible delegator. | 9 |
| [`delegation_capability`](#foundation-record-delegation-capability) | Exact permitted action subset for one delegation. | 3 |
| [`individual_clinical_scope`](#foundation-record-individual-clinical-scope) | A local practice/signing scope decision separate from credentials and login. | 8 |
| [`clinical_scope_credential_link`](#foundation-record-clinical-scope-credential-link) | Evidence/check actually supporting a clinical-scope decision. | 4 |
| [`subject_representation_grant`](#foundation-record-subject-representation-grant) | Accepted limited patient/action representation, not a family link or raw source claim. | 8 |
| [`access_restriction`](#foundation-record-access-restriction) | An explicit scoped action/field restriction, different from an expired assignment. | 11 |
| [`authority_request`](#foundation-record-authority-request) | Exact proposed sensitive command/effect with known revision and evidence. | 9 |
| [`authority_decision`](#foundation-record-authority-decision) | Actual local accountable decision over one exact requested effect. | 11 |
| [`approved_execution_event`](#foundation-record-approved-execution-event) | Actual protected instruction/result, separate from approving it. | 9 |
| [`disclosure_request`](#foundation-record-disclosure-request) | What copies were requested, by whom, for which subject/purpose/recipient. | 9 |
| [`disclosure_selection_item`](#foundation-record-disclosure-selection-item) | One exact record/version/field or derivative selection and permitted recipient scope. | 8 |
| [`disclosure_delivery_event`](#foundation-record-disclosure-delivery-event) | Actual issue/transmission and acknowledgement for one selected item. | 9 |
| [`action_audit_event`](#foundation-record-action-audit-event) | Minimal trusted action provenance without dumping protected domain values into logs. | 10 |
| [`support_access_session`](#foundation-record-support-access-session) | Time/purpose/record/action-limited protected assistance. | 9 |
| [`bootstrap_authority_event`](#foundation-record-bootstrap-authority-event) | Explicit one-time attributable authority for initial bounded setup, not a runtime bypass. | 8 |

<a id="foundation-record-actor"></a>

<a id="actor-foundation-definition"></a>

#### `actor` foundation definition

Actual local human/service writer identity, distinct from a clinician/source subject.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `actor_kind_code` | Code<actor_kind> | R | Human/service principal kind. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `actor_label` | Text | R | Safe internal principal label. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `person_id` | UUID → [person.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Explicit checked work-person association where appropriate. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `actor_state_code` | Code<actor_state> | R | Local principal status. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `service_identity_ref` | Text | C | Trusted service identity reference. | Required for service actor; not a secret/token. | AUTHORITY |
| `bootstrap_basis_note` | Text | O | Actual initial trustee/identity basis. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Every new write has a real actor. Initial actor may self-reference common audit columns only for a real verified principal created via an explicit trusted bootstrap, not an invented user; no automatic clinical or broad runtime grant.

<a id="foundation-record-auth-identity-binding"></a>

<a id="auth_identity_binding-foundation-definition"></a>

#### `auth_identity_binding` foundation definition

Verified authentication-subject to local actor mapping; email/phone not identity key.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Bound local principal. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `auth_issuer` | Text | R | Trusted configured identity issuer. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `auth_subject` | Text | R | Provider/Auth canonical subject, not email. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `binding_state_code` | Code<identity_binding_state> | R | Local accepted/restricted/ended binding context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `verified_at` | Instant | C | Actual local binding verification time. | Required for accepted binding. | DECISIONSTAMP |
| `verified_by_actor_id` | UUID → [actor.id](#foundation-record-actor) | C | Actual binding verifier/service. | Required for accepted binding; actual authentication evidence needed. | DECISIONSTAMP |
| `ended_at` | Instant | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** One active issuer+subject cannot silently point to multiple actors. Linked provider/email change cannot merge people/clinical records; Supabase managed Auth remains outside our actor table.

<a id="foundation-record-capability-definition"></a>

<a id="capability_definition-foundation-definition"></a>

#### `capability_definition` foundation definition

Stable domain/resource/action contract referenced by executable handlers and governed role data.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `capability_key` | Text | R | Stable dot-based action key. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `domain_key` | Text | R | Reviewed domain namespace. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `resource_key` | Text | R | Reviewed resource kind. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `action_key` | Text | R | Implemented action identity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `description` | Text | R | Meaning and boundaries. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `is_sensitive` | Boolean | R | Known reviewed sensitive-effect classification. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `code_contract_revision` | Text | R | Reviewed handler/policy contract revision. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Key must match reviewed namespace parts and known command registry; adding a row cannot create executable authority. No blanket admin or source metadata role.

<a id="foundation-record-role-template"></a>

<a id="role_template-foundation-definition"></a>

#### `role_template` foundation definition

Stable role grouping identity, not a person duty grant.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `role_key` | Text | R | Stable internal role-template key. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `display_name` | Text | R | Operational role name. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `purpose_description` | Text | R | Who/what this template serves. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `record_authority_scope_id` | UUID → [record_authority_scope.id](../../domains/organisation/dictionary.md#foundation-record-record-authority-scope) | R | Maintaining authority for local template. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `role_template_state_code` | Code<role_template_state> | R | Maintained/retired local template context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Role labels do not confer clinical practice/record/financial rights. One person may receive separately scoped template versions; no hierarchy-based implicit all-access.

<a id="foundation-record-role-template-version"></a>

<a id="role_template_version-foundation-definition"></a>

#### `role_template_version` foundation definition

Immutable approved meaning of a role and its capability bindings.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `role_template_id` | UUID → [role_template.id](#foundation-record-role-template) | R | Stable identity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `version_number` | Integer | R | Positive maintained version number. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `role_version_state_code` | Code<role_version_state> | R | Draft/published/restricted source state governed by action. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_policy_version_id` | UUID → [authority_policy_version.id](#foundation-record-authority-policy-version) | R | Applicable baseline. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `publication_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | C | Actual publication decision. | Required to assert active published version. | AUTHORITY |
| `effective_from_at` | Instant | C | Local publication start. | Required when locally active. | AUTHORITY |
| `effective_until_at` | Instant | O | Known limit. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Changing a role creates a new version/accepted assignment policy, not a silent rewrite of prior approvals; physical uniqueness template+version reviewed later. Initial publication may use a proper bootstrap-supported decision; no fabricated earlier active staff grant is required.

<a id="foundation-record-role-capability-binding"></a>

<a id="role_capability_binding-foundation-definition"></a>

#### `role_capability_binding` foundation definition

One versioned role-to-capability relation with constrained policy reference.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `role_template_version_id` | UUID → [role_template_version.id](#foundation-record-role-template-version) | R | Specific role meaning. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `capability_definition_id` | UUID → [capability_definition.id](#foundation-record-capability-definition) | R | Known executable action. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_policy_version_id` | UUID → [authority_policy_version.id](#foundation-record-authority-policy-version) | R | Applicable mandatory conditions. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `field_projection_version_id` | UUID → [field_projection_version.id](#foundation-record-field-projection-version) | R | Specific allowed field/action projection. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No binding can waive mandatory clinical/relationship/independent-approval rules. Effective published set is not editable without versioned authority review; no duplicate binding from retry.

<a id="foundation-record-authority-policy-version"></a>

<a id="authority_policy_version-foundation-definition"></a>

#### `authority_policy_version` foundation definition

Named reviewed rules/conditions, not arbitrary database scripts or a consent flag.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `policy_key` | Text | R | Stable policy identity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `version_number` | Integer | R | Positive version number. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `rule_bundle_key` | Text | R | Registered constrained rule bundle. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `rule_contract_revision` | Text | R | Reviewed executable semantics revision, not user code. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `policy_state_code` | Code<authority_policy_state> | R | Publication/restriction context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `publication_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | C | Actual competent publication basis. | Required for asserted active local policy, apart from explicit trusted bootstrap basis. | AUTHORITY |
| `effective_from_at` | Instant | C | Known local active start. | Required when locally active. | AUTHORITY |
| `effective_until_at` | Instant | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `bootstrap_basis_note` | Text | C | Recorded initial baseline authority where no earlier policy decision exists. | Required only for explicit initial trusted baseline, not routine bypass. | AUTHORITY |
| `bootstrap_authority_event_id` | UUID → [bootstrap_authority_event.id](#foundation-record-bootstrap-authority-event) | C | Actual bounded initial policy setup basis. | Required for initial baseline publication without an ordinary prior publication decision. Plaintext bootstrap note alone is not authority. | AUTHORITY |

**Record rule:** Bootstrap exception is bounded setup evidence with no automatic patient/clinical/financial power. Historical source policy can remain evidence, not an active local grant.

<a id="foundation-record-field-projection-version"></a>

<a id="field_projection_version-foundation-definition"></a>

#### `field_projection_version` foundation definition

Reviewed per-action read/input/filter/export field set.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `projection_key` | Text | R | Stable projection purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `version_number` | Integer | R | Positive version number. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `record_kind_key` | Text | R | Known registered logical record contract. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `operation_kind_code` | Code<projection_operation> | R | Read/create/correct/filter/export or named checked operation. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `allowed_field_keys` | FieldKeySet | R | Explicit non-empty reviewed set or explicit empty/no-fields projection. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `semantic_guard_key` | Text | R | Registered state/version/purpose guard, not an expression. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_policy_version_id` | UUID → [authority_policy_version.id](#foundation-record-authority-policy-version) | R | Owning policy version. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** FieldKeySet resolves exact dictionary/API contract keys; unknown fields denied. Empty is none, never wildcard; fields grant no object access. Read does not imply filter/export/write.

<a id="foundation-record-access-scope"></a>

<a id="access_scope-foundation-definition"></a>

#### `access_scope` foundation definition

Approved purpose/context for a grant; not independently an authority grant.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `record_authority_scope_id` | UUID → [record_authority_scope.id](../../domains/organisation/dictionary.md#foundation-record-record-authority-scope) | R | Operating/custody context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `purpose_key` | Text | R | Known allowed work purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `scope_label` | Text | R | Meaningful description. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `member_combination_code` | Code<scope_combination> | R | Registered explicit selector semantics, not arbitrary query expression. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_policy_version_id` | UUID → [authority_policy_version.id](#foundation-record-authority-policy-version) | R | Approved scope evaluation meaning. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No members means no target access, not all business/future sites. Members are explicitly named; future sites need accepted new scope. Bootstrap configuration of own operator is a different capability, not patient access. Once included in a submitted authority effect or an active grant, material scope/member expansion needs a new immutable scope/effect and decision; do not widen existing grants by adding rows behind the same scope ID.

<a id="foundation-record-access-scope-member"></a>

<a id="access_scope_member-foundation-definition"></a>

#### `access_scope_member` foundation definition

Explicit typed target selector in an access scope.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Scope whose selector this is. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `party_id` | UUID → [party.id](../../domains/organisation/dictionary.md#foundation-record-party) | O | Explicit operator/configuration target. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `facility_id` | UUID → [facility.id](../../domains/organisation/dictionary.md#foundation-record-facility) | O | Facility selector. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `site_id` | UUID → [site.id](../../domains/organisation/dictionary.md#foundation-record-site) | O | Site selector. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `service_offer_id` | UUID → [service_offer.id](../../domains/organisation/dictionary.md#foundation-record-service-offer) | O | Service selector. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `patient_record_id` | UUID → [patient_record.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | O | Subject selector. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `resource_ref` | TypedRef | O | Exact registered resource selector where needed. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `selector_dimension_code` | Code<scope_selector_dimension> | R | Meaning of the one supplied typed selector. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Exactly one target; dimension must match. Multiple members in a permitted dimension can form an explicit set; required dimensions intersect under registered policy. No cross-role scope stitching or arbitrary raw SQL table/ID lookup. Child membership is part of material scope revision; a readable parent does not permit adding a cross-operator or wider selector.

<a id="foundation-record-scoped-role-assignment"></a>

<a id="scoped_role_assignment-foundation-definition"></a>

#### `scoped_role_assignment` foundation definition

Actual actor/role-version grant tied to one compatible scope and period.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual assignee. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `role_template_version_id` | UUID → [role_template_version.id](#foundation-record-role-template-version) | R | Exact role version. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Compatible scope/purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `assignment_state_code` | Code<role_assignment_state> | R | Requested/active/restricted/ended assertion governed by command. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_from_at` | Instant | C | Local grant start. | Required for locally active grant. | AUTHORITY |
| `effective_until_at` | Instant | O | Known grant end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | C | Actual grant authority. | Required for local active assignment. | AUTHORITY |
| `removed_at` | Instant | O | Actual removal. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `removal_reason` | Text | C | Actual scope/removal basis. | Required for asserted removal. | AUTHORITY |

**Record rule:** Evaluate capability and scope on same valid assignment. G08effective grant is derived, not another editable permission truth. Expired/inapplicable assignment ignored; explicit restrictions handled separately.

<a id="foundation-record-bounded-delegation"></a>

<a id="bounded_delegation-foundation-definition"></a>

#### `bounded_delegation` foundation definition

Explicit narrower authority given by a current eligible delegator.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `source_assignment_id` | UUID → [scoped_role_assignment.id](#foundation-record-scoped-role-assignment) | R | Original current authority path. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `delegator_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual delegating actor. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `delegate_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual delegate. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Approved subset of source scope. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_from_at` | Instant | R | Actual local start. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_until_at` | Instant | R | Explicit bounded end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Actual delegation decision. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `revoked_at` | Instant | O | Actual revocation. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `delegation_limits` | Text | R | Specific approved limits. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Delegate differs from delegator; time/scope/action subset cannot expand original grant. No automatic recursive re-delegation or self-delegation to bypass financial conflict. Source expiry/restriction re-evaluated at execution.

<a id="foundation-record-delegation-capability"></a>

<a id="delegation_capability-foundation-definition"></a>

#### `delegation_capability` foundation definition

Exact permitted action subset for one delegation.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `bounded_delegation_id` | UUID → [bounded_delegation.id](#foundation-record-bounded-delegation) | R | Delegation. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `capability_definition_id` | UUID → [capability_definition.id](#foundation-record-capability-definition) | R | Known action actually included in source authority. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `field_projection_version_id` | UUID → [field_projection_version.id](#foundation-record-field-projection-version) | R | Narrower compatible field/action projection. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No undeclared action or wider projection. Link is not a second standalone grant; scope/time/source/conflict still required.

<a id="foundation-record-individual-clinical-scope"></a>

<a id="individual_clinical_scope-foundation-definition"></a>

#### `individual_clinical_scope` foundation definition

A local practice/signing scope decision separate from credentials and login.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-person) | R | Actual known local practitioner. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Local facility/site/service scope. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `clinical_scope_description` | Text | R | Actual practice/decision/signing limits. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `supervision_limits` | Text | O | Actual supervision restrictions. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_from_at` | Instant | C | Local effective start. | Required for asserted current local scope. | WORKFORCE |
| `effective_until_at` | Instant | O | Actual known end. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `clinical_scope_state_code` | Code<clinical_scope_state> | R | Requested/current/restricted/ended context. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | C | Competent local grant decision. | Required to assert current local scope. | WORKFORCE |

**Record rule:** Does not itself grant UI/system data access. Historical unknown professional/grant claims remain evidence, not fabricated local person/current privilege.

<a id="foundation-record-clinical-scope-credential-link"></a>

<a id="clinical_scope_credential_link-foundation-definition"></a>

#### `clinical_scope_credential_link` foundation definition

Evidence/check actually supporting a clinical-scope decision.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `individual_clinical_scope_id` | UUID → [individual_clinical_scope.id](#foundation-record-individual-clinical-scope) | R | Scope decision. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `professional_credential_id` | UUID → [professional_credential.id](../../domains/organisation/dictionary.md#foundation-record-professional-credential) | R | Supporting credential. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `credential_check_id` | UUID → [credential_check.id](../../domains/organisation/dictionary.md#foundation-record-credential-check) | O | Relevant actual check. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `supported_scope_note` | Text | R | What the evidence supports and known limitations. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** Credential person must match scope person; check belongs to credential. Degree/registration/check alone not blanket practice or data access.

<a id="foundation-record-subject-representation-grant"></a>

<a id="subject_representation_grant-foundation-definition"></a>

#### `subject_representation_grant` foundation definition

Accepted limited patient/action representation, not a family link or raw source claim.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `representative_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual authenticated representative. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `patient_record_id` | UUID → [patient_record.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | R | Particular local subject context, which can be provisional. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Explicit action/purpose projection scope. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `accepted_capacity_note` | Text | R | Actual accepted basis/capacity and limits. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Applicable competent authority decision. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_from_at` | Instant | R | Local start. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_until_at` | Instant | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `representation_state_code` | Code<representation_state> | R | Active/restricted/ended assertion state. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No national ID required; no shared-phone/spouse/paid-by auto access. Source-only/undecided requests remain requests; exact-document disclosure can be decided without inventing a broad patient-wide grant. Applicable rights/capacity rules need selected policy.

<a id="foundation-record-access-restriction"></a>

<a id="access_restriction-foundation-definition"></a>

#### `access_restriction` foundation definition

An explicit scoped action/field restriction, different from an expired assignment.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Affected scope. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `actor_id` | UUID → [actor.id](#foundation-record-actor) | O | Specific actor if restriction actor-scoped. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `capability_definition_id` | UUID → [capability_definition.id](#foundation-record-capability-definition) | R | Exact affected action. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `restriction_extent_code` | Code<restriction_extent> | R | Action or declared fields, not implicit all-world ban. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `restricted_field_keys` | FieldKeySet | C | Exact fields if field-scoped. | Required for field extent; no empty=all inference. | AUTHORITY |
| `restriction_basis` | Text | R | Actual reason/source and authority limits. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Actual competent restriction decision. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_from_at` | Instant | R | Local start. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_until_at` | Instant | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `restriction_state_code` | Code<restriction_state> | R | Actual proposed/current/removed context governed by its action. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `removal_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | C | Actual authority ending this restriction. | Required for asserted removal, not a caller checkbox. | AUTHORITY |

**Record rule:** Applicable explicit restriction wins; scope and action known. Removing/revising restriction needs separate authority; old expired role is not an all-role denial. No client-supplied suspension flag accepted.

<a id="foundation-record-authority-request"></a>

<a id="authority_request-foundation-definition"></a>

#### `authority_request` foundation definition

Exact proposed sensitive command/effect with known revision and evidence.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `requestor_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual local requestor. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `capability_definition_id` | UUID → [capability_definition.id](#foundation-record-capability-definition) | R | Known requested action. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | R | Requested purpose/scope. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `target_ref` | TypedRef | R | Registered target record/context; target may be pending local proposal. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `effect_revision_ref` | EffectRef | R | Domain-owned immutable proposed-effect revision under a registered contract. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `authority_policy_version_id` | UUID → [authority_policy_version.id](#foundation-record-authority-policy-version) | R | Applicable decision rules. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `request_state_code` | Code<authority_request_state> | R | Draft/submitted/withdrawn/resolved source assertion. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `requested_at` | Instant | R | Actual local request time. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `request_reason` | Text | R | Meaningful purpose/reason. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |

**Record rule:** EffectRef is not arbitrary JSON/SQL or only a hash/summary; exact typed domain fields/source version must be retained and resolvable. Material change creates new revision/applicability, not silent reuse of an approval. The exact material effect includes referenced role-capability bindings, scope members, field projections and disclosure selection items as applicable, not merely the parent ID; preserve/freeze that full versioned meaning. Requestor names the real initiating principal, not whichever service performed the database write; a service acting for a human cannot erase that initiating/conflict context.

<a id="foundation-record-authority-decision"></a>

<a id="authority_decision-foundation-definition"></a>

#### `authority_decision` foundation definition

Actual local accountable decision over one exact requested effect.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `authority_request_id` | UUID → [authority_request.id](#foundation-record-authority-request) | R | Specific local request. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `effect_revision_ref` | EffectRef | R | Exact effect/version decided. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `deciding_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual current local decider. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `authority_assignment_id` | UUID → [scoped_role_assignment.id](#foundation-record-scoped-role-assignment) | C | Current supporting authority path. | Required for a direct assignment path; if delegation supplied, its source path must match. Exactly one applicable direct, delegation or permitted bootstrap authority mode. | APPROVAL |
| `bounded_delegation_id` | UUID → [bounded_delegation.id](#foundation-record-bounded-delegation) | O | Actual delegation if used. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `bootstrap_authority_event_id` | UUID → [bootstrap_authority_event.id](#foundation-record-bootstrap-authority-event) | C | Initial bounded setup authority path. | Only for permitted initial setup and no existing ordinary authority path; never arbitrary normal-action fallback. | APPROVAL |
| `decision_outcome_code` | Code<authority_decision_outcome> | R | Actual local outcome; claimed outside outcome stays separate source evidence. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `decided_at` | Instant | R | Actual trusted local decision instant. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `decision_reason` | Text | R | Actual basis/limits. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `conflict_check_code` | Code<approval_conflict_check> | R | Registered check result, not caller checkbox. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `valid_until_at` | Instant | O | Known execution-applicability limit. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |

**Record rule:** Decision request/effect/policy/scope and current duty match. Sensitive requester/beneficiary independence applied per policy. Importing an outside approval never manufactures local actor/delegation. The authority path must be explicitly resolved: direct assignment belongs to deciding actor, delegation names that actor and matching source, or bootstrap event names the actual actor and allowed setup-only effect. No combining unrelated paths. Precisely: bootstrap path excludes direct/delegation references; delegated path names a delegation for the deciding actor and any supplied assignment equals its source; otherwise direct assignment belongs to the deciding actor. A decision is not authorised by an unrelated valid assignment. Independence checks evaluate the actual initiating/deciding/delegating principals and applicable beneficiary conflict, not merely unequal actor UUIDs, logins or role names. A service account cannot launder self-approval; unresolved material conflict routes clarification rather than fabricated approval.

<a id="foundation-record-approved-execution-event"></a>

<a id="approved_execution_event-foundation-definition"></a>

#### `approved_execution_event` foundation definition

Actual protected instruction/result, separate from approving it.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Applicable local decision. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `effect_revision_ref` | EffectRef | R | Exact unchanged authorised effect. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `executing_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual executor. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `logical_operation_key` | Text | R | Scope/action/provider/target-bound operation identity, not patient name. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `execution_result_code` | Code<execution_result> | R | Instructed/pending/confirmed/failed/uncertain actual context. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `instructed_at` | Instant | R | Actual known instruction time. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `confirmed_at` | Instant | C | Actual local instant when authorised confirmation evidence is accepted/observed; not source settlement/service time. | Required for locally confirmed execution milestone with actual result evidence. Outside event time/partial date remains separately in source evidence/domain facts; do not substitute this observation time for it. | EVENT |
| `result_evidence_version_id` | UUID → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | O | Exact source result evidence. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `result_evidence_note` | Text | C | Actual confirmation/uncertainty when no file/API object linked. | Required for confirmation without linked evidence; never infer success from approved state. | APPROVAL |

**Record rule:** Recheck active authority/effect/limits/prior result before side effect; network send not made atomic by a SQL transaction. G21/G22full operation/attempt contract still needed before live effects. Actual outside events without this local decision remain sourced domain facts, not fabricated execution rows. Source confirmation time may be external; local actor/time metadata binds the actual recorder, not an invented provider employee. Never claim exact confirmation time if only date/uncertain source is known; preserve actual fact/evidence through the domain source path instead.

<a id="foundation-record-disclosure-request"></a>

<a id="disclosure_request-foundation-definition"></a>

#### `disclosure_request` foundation definition

What copies were requested, by whom, for which subject/purpose/recipient.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `requestor_actor_id` | UUID → [actor.id](#foundation-record-actor) | O | Known logged-in requestor. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `source_requestor_label` | Text | C | Actual outside requestor if not linked. | Known actor or meaningful source label required. | APPROVAL |
| `patient_record_id` | UUID → [patient_record.id](../../domains/clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | O | Known local subject. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `subject_evidence_version_id` | UUID → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | C | Exact subject source when local association absent. | Local subject or meaningful exact source context required; no fake patient. | APPROVAL |
| `request_purpose` | Text | R | Actual requested use. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `intended_recipient_label` | Text | R | Actual recipient context. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `recipient_contact_use_id` | UUID → [contact_use.id](../../domains/patient-access/contact-and-identifier-dictionary.md#foundation-record-contact-use) | O | Particular delivery contact purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `claimed_authority_basis` | Text | R | Actual stated basis/uncertainty; not accepted grant. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `authority_request_id` | UUID → [authority_request.id](#foundation-record-authority-request) | O | Local reviewed decision request. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |

**Record rule:** Request capture does not require pretending verified authority or local registration. Source claim, lawful/applicable basis and local disclosure decision differ; no relationship/fee/management-title shortcut.

<a id="foundation-record-disclosure-selection-item"></a>

<a id="disclosure_selection_item-foundation-definition"></a>

#### `disclosure_selection_item` foundation definition

One exact record/version/field or derivative selection and permitted recipient scope.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `disclosure_request_id` | UUID → [disclosure_request.id](#foundation-record-disclosure-request) | R | Actual request. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `source_ref` | TypedRef | R | Exact allowed record/evidence version selection. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `field_projection_version_id` | UUID → [field_projection_version.id](#foundation-record-field-projection-version) | C | Allowed structured selection/masking definition. | Required for structured/field projection; exact document-page/derivative selection can be separately described. | APPROVAL |
| `document_selection_note` | Text | C | Exact relevant pages/parts/version if document selection. | Required where no structured projection; vague whole-chart intent not enough. | APPROVAL |
| `derivative_evidence_version_id` | UUID → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | O | Separate redacted/released derivative if used. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Exact permitted selection decision. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `recipient_purpose_scope` | Text | R | Actual approved recipient/use/limits. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `future_access_until_at` | Instant | O | Applicable future-access expiry. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |

**Record rule:** Exact selection/effect/recipient match; added item/new version/purpose change re-evaluated. Custodian metadata access is not content/disclosure approval; original retained after redaction.

<a id="foundation-record-disclosure-delivery-event"></a>

<a id="disclosure_delivery_event-foundation-definition"></a>

#### `disclosure_delivery_event` foundation definition

Actual issue/transmission and acknowledgement for one selected item.

**Inherits:** Common + Provenance. **Field-policy default:** APPROVAL; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `disclosure_selection_item_id` | UUID → [disclosure_selection_item.id](#foundation-record-disclosure-selection-item) | R | Exact permitted item. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `issuing_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual issuer/service. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `recipient_contact_use_id` | UUID → [contact_use.id](../../domains/patient-access/contact-and-identifier-dictionary.md#foundation-record-contact-use) | O | Actual recipient channel/use. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `recipient_source_label` | Text | C | Actual delivery recipient when no local contact link. | Actual linked recipient or meaningful source label; differs from intended if evidenced and reauthorised. | APPROVAL |
| `logical_operation_key` | Text | R | Actual scoped delivery operation identity. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `issued_at` | Instant | R | Known actual issue. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `transport_result_code` | Code<delivery_transport_result> | R | Known accepted/failed/uncertain transport context. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |
| `acknowledged_at` | Instant | O | Known actual acknowledgement. | No extra condition; preserve actual source/uncertainty and record rule below. | EVENT |
| `acknowledgement_evidence` | Text | O | Actual kind/source and uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | APPROVAL |

**Record rule:** No sent→received→reviewed shortcut. One event per item can share a batch operation; future access/revocation policy does not pretend downloaded copies recalled. External actual delivery history can be preserved as source evidence when local selection absent, not fabricated approval.

<a id="foundation-record-action-audit-event"></a>

<a id="action_audit_event-foundation-definition"></a>

#### `action_audit_event` foundation definition

Minimal trusted action provenance without dumping protected domain values into logs.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual local actor. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `capability_definition_id` | UUID → [capability_definition.id](#foundation-record-capability-definition) | R | Known attempted action. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `target_ref` | TypedRef | O | Actual known target; denial may occur before target disclosable. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `access_scope_id` | UUID → [access_scope.id](#foundation-record-access-scope) | O | Known evaluated context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `occurred_at` | Instant | R | Trusted audit event time. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `audit_outcome_code` | Code<audit_outcome> | R | Actual allowed/denied/failed outcome. | No extra condition; preserve actual source/uncertainty and record rule below. | DECISIONSTAMP |
| `logical_operation_key` | Text | O | Scoped correlation/operation identity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `changed_field_keys` | FieldKeySet | O | Names only; sensitive before/after values stay in protected source revision. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | O | Applicable decision if any. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `safe_reason_code` | Text | O | Approved non-sensitive reason identifier. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No caller-editable audit actor or log deletion. Absence of known target does not require fake ID; denied-request logging does not prove a successful clinical/financial action. Retention and high-volume physical storage remain later.

<a id="foundation-record-support-access-session"></a>

<a id="support_access_session-foundation-definition"></a>

#### `support_access_session` foundation definition

Time/purpose/record/action-limited protected assistance.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `support_actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual permitted support identity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `scoped_role_assignment_id` | UUID → [scoped_role_assignment.id](#foundation-record-scoped-role-assignment) | R | Actual approved limited assistance grant. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](#foundation-record-authority-decision) | R | Separate applicable approval. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `support_request_reference` | Text | R | Actual issue/request reference. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `starts_at` | Instant | R | Actual allowed local start. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `ends_at` | Instant | R | Explicit bounded allowed end. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `activated_at` | Instant | O | Actual activation if done. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `terminated_at` | Instant | O | Actual removal if done. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `assistance_purpose` | Text | R | Explicit limited reason. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** No routine global support role or implicit impersonation. Local normal diagnostics use minimal non-patient data; protected assistance needs fresh approved scope and traceable actions; requestor cannot self-approve.

<a id="foundation-record-bootstrap-authority-event"></a>

<a id="bootstrap_authority_event-foundation-definition"></a>

#### `bootstrap_authority_event` foundation definition

Explicit one-time attributable authority for initial bounded setup, not a runtime bypass.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `actor_id` | UUID → [actor.id](#foundation-record-actor) | R | Actual verified initial operator/service. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `record_authority_scope_id` | UUID → [record_authority_scope.id](../../domains/organisation/dictionary.md#foundation-record-record-authority-scope) | R | Exact provisional/accepted operating scope. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `trusted_operator_basis` | Text | R | Actual out-of-band trustee/operating authorisation source; not a client self-claim. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `allowed_setup_action_keys` | CapabilityKeySet | R | Explicit known setup-only actions under reviewed bootstrap contract. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `recorded_at` | Instant | R | Actual trusted setup event time. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `expires_at` | Instant | R | Explicit bounded validity; not indefinite global role. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `bootstrap_state_code` | Code<bootstrap_state> | R | Actual recorded/consumed/restricted state. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `basis_evidence_version_id` | UUID → [evidence_version.id](../../domains/clinical-care/dictionary/evidence-and-review.md#dictionary-record-evidence-version) | O | Known supporting evidence if held. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Only a separately trusted setup procedure can record/apply this event after actual identity/operator verification. No clinical signing, payout, universal support or general request-time fallback. Consume/limit specific decisions under one explicit scope and window; preserve exact audit writer. No bootstrap project/user is created by this document.

**This owner covers:** 26proposed logical definitions/200additional field rows. These counts exclude inherited Common/Provenance fields and do not select a physical table count. The [foundation integration blueprint](../../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint) owns cross-domain links, bootstrap, workflow checks and remaining physical decisions.
