# Dictionary

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="logical-organisation-people-and-service-dictionary"></a>

## Logical organisation people and service dictionary

**30 November 2026 — proposed logical foundation v1, research/design only.** This defines party, operating responsibilities, facility/place/team/service and local work/credential context. It follows the [reviewed conceptual structure](facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people), existing source field owners and [hybrid access design](../../platform/access/hybrid-access-model.md#explicit-rbac-abac-and-relationship-design). Names, logical types, requiredness, references and field-policy classes are now explicit proposals—not observed universal source forms, SQL tables/namespaces, Drizzle declarations, current legal grants or an implementation. No code, migration, project or runtime record was created.

**Shared definitions:** every definition below inherits the exact [six common columns](../../platform/data/common-columns.md#common-columns-inherited-by-every-record) and [Provenance group](../../platform/data/reusable-field-groups.md#field-group-provenance) from the existing clinical dictionary. Inheritance is explicit and does not duplicate/rename those fields. New local UUID references resolve to the named definition; original/source references remain text with issuer context. Every persisted association follows the same common-column rule. Existing68clinical definitions/437specific fields are reused unchanged, especially `person`, `patient_record`, `service_session`, `source_association` and `evidence_version`; these are not new duplicate masters.

**Requiredness:** R = known local capture fact required for this logical record; C = required only for the stated supplied pair or asserted milestone; O = optional/unknown. Do not invent exact dates, credentials, legal names, actors, authority or receipt to make an assertion pass. Preserve incomplete outside history as sourced evidence or an explicitly provisional record; asserting current local grant/approval/verification requires actual local authority and known evidence. Unknown does not become zero/false/normal/active. Empty optional selectors or missing scope never mean all records.

**Types and policy:** Text, Code<family>, UUID, Integer, Boolean, Date, IanaZone and Instant have the existing dictionary meanings; code bindings/allowed transitions remain reviewed vocabulary contracts, not deployed hardcoded enums. New [TypedRef/EffectRef/set meanings and guards](../../platform/access/hybrid-access-model.md#foundation-logical-types-and-reference-contracts) are explicit logical value shapes, not hidden generic JSON or automatic SQL columns. The policy column applies the [existing profiles](../../platform/access/field-policy-profiles.md#field-policy-profiles) plus four [foundation classes](../../platform/access/hybrid-access-model.md#additional-foundation-field-policy-classes). Apply record/page/action/scope/field/version/recipient conditions together; no class name is itself a grant. State/issuer/actor/signature/decision fields are command-bound, not an unrestricted input form.

<a id="logical-organisation-people-and-service-dictionary-index"></a>

### Logical organisation people and service dictionary index

| Definition | Meaning | Additional fields |
| --- | --- | --- |
| [`party`](#foundation-record-party) | Source-scoped organisation or individual acting in a stated business capacity. | 9 |
| [`party_person_capacity`](#foundation-record-party-person-capacity) | Associate a local person with an individual/signatory/contact business capacity. | 7 |
| [`party_relationship`](#foundation-record-party-relationship) | A source-described group/parent/management relationship between parties. | 6 |
| [`facility`](#foundation-record-facility) | Named clinic/hospital/lab/pharmacy/home-service establishment as locally maintained. | 8 |
| [`operating_responsibility`](#foundation-record-operating-responsibility) | Which party operates/owns/manages a facility, within a source scope and period. | 7 |
| [`site`](#foundation-record-site) | Physical premises/local place, distinct from address value and operating business. | 6 |
| [`facility_site_use`](#foundation-record-facility-site-use) | Use of a site by a facility with explicit purpose/period. | 6 |
| [`location`](#foundation-record-location) | Meaningful physical subdivision such as floor/room/ward or bed position. | 7 |
| [`department`](#foundation-record-department) | Functional team/unit, not a place or necessarily a separate business. | 7 |
| [`department_site_assignment`](#foundation-record-department-site-assignment) | Explain a department serving a particular site and optional physical location. | 6 |
| [`service_definition`](#foundation-record-service-definition) | Source/version-specific description of a service, not its availability or performance. | 7 |
| [`service_offer`](#foundation-record-service-offer) | A facility offers/arranges a service, with operator/team/site delivery scope. | 8 |
| [`service_location_use`](#foundation-record-service-location-use) | Relevant service delivery place without forcing team=room or service=location. | 6 |
| [`session_offer_link`](#foundation-record-session-offer-link) | Optional exact association from existing service_session to a service offer. | 4 |
| [`work_engagement`](#foundation-record-work-engagement) | A particular local person work arrangement, separate from deployment and account. | 8 |
| [`engagement_party_role`](#foundation-record-engagement-party-role) | Separate employer/agency/host/contracting-party roles within an engagement. | 6 |
| [`work_assignment`](#foundation-record-work-assignment) | A person assigned to work at a stated site/team/service and period. | 11 |
| [`professional_credential`](#foundation-record-professional-credential) | Qualification or professional-register evidence about a local person. | 9 |
| [`credential_check`](#foundation-record-credential-check) | Actual verification event or preserved source check, not the credential itself. | 8 |
| [`record_authority_scope`](#foundation-record-record-authority-scope) | An explicit locally maintained responsibility context for protected records, not a schema or UI app. | 6 |
| [`resource_scope_binding`](#foundation-record-resource-scope-binding) | Typed association from an exact protected local resource to its maintaining scope/sites. | 8 |

<a id="foundation-record-party"></a>

<a id="party-foundation-definition"></a>

#### `party` foundation definition

Source-scoped organisation or individual acting in a stated business capacity.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `party_kind_code` | Code<party_kind> | R | Organisation/individual/source-uncertain kind. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `recorded_name` | Text | R | Name actually maintained for this party. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `legal_name` | Text | O | Known legal/constituted name. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `trading_name` | Text | O | Public or everyday business name. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `party_record_state_code` | Code<party_record_state> | R | Local planning/current/source-only record context. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `constitution_description` | Text | O | Actual constitution/ownership source description. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_from_on` | Date | O | Known business-active date. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_until_on` | Date | O | Known ending date. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `source_limitation_note` | Text | O | Unverified naming/legal/period context. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** No global legal-entity match, ownership proof, patient identity or authority follows from name/classification. Individual-party capacity uses an explicit person link; unknown legal name stays null.

<a id="foundation-record-party-person-capacity"></a>

<a id="party_person_capacity-foundation-definition"></a>

#### `party_person_capacity` foundation definition

Associate a local person with an individual/signatory/contact business capacity.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `party_id` | UUID → [party.id](#foundation-record-party) | R | Party concerned. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | R | Explicitly associated person. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `capacity_code` | Code<party_person_capacity> | R | Individual party/signatory/contact or other declared capacity. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `authority_basis_note` | Text | O | Actual source/decision basis and limits. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `authority_decision_id` | UUID → [authority_decision.id](../../platform/access/dictionary.md#foundation-record-authority-decision) | C | Local accepted authority decision where claimed. | Required for a locally asserted delegated authority, not a name/contact association. | WORKFORCE |

**Record rule:** Same human can hold several capacities. Signatory/contact link never grants application or clinical access; no automatic staff-patient association.

<a id="foundation-record-party-relationship"></a>

<a id="party_relationship-foundation-definition"></a>

#### `party_relationship` foundation definition

A source-described group/parent/management relationship between parties.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `from_party_id` | UUID → [party.id](#foundation-record-party) | R | Party in the stated first role. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `to_party_id` | UUID → [party.id](#foundation-record-party) | R | Other party. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `relationship_kind_code` | Code<party_relationship> | R | Meaning and direction of this relationship. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `relationship_scope_note` | Text | R | What this relationship actually covers. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** No self-edge for the same relationship. Parent/group labels do not prove financial authority, one operator or cross-business record access; not every relation is a tree.

<a id="foundation-record-facility"></a>

<a id="facility-foundation-definition"></a>

#### `facility` foundation definition

Named clinic/hospital/lab/pharmacy/home-service establishment as locally maintained.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `recorded_name` | Text | R | Establishment/service-operation name. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `working_name` | Text | O | Optional local/branch label. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `facility_kind_code` | Code<facility_kind> | R | Source category with issuer/version context, not universal legal classification. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `facility_record_state_code` | Code<facility_record_state> | R | Planning/open/current/closed/source-uncertain context. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `opened_on` | Date | O | Known actual opening date. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `closed_on` | Date | O | Known ending date. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `medicine_system_description` | Text | O | Systems of medicine actually offered/source-described. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `registration_scope_note` | Text | O | Applicable source registration/services/sites and uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** A facility is not automatically a legal party, physical building, SaaS customer or registered clinical-establishment category. Credentials/registration evidence and service readiness remain separate.

<a id="foundation-record-operating-responsibility"></a>

<a id="operating_responsibility-foundation-definition"></a>

#### `operating_responsibility` foundation definition

Which party operates/owns/manages a facility, within a source scope and period.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `party_id` | UUID → [party.id](#foundation-record-party) | R | Responsible party. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | R | Concerned facility. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `responsibility_code` | Code<operating_responsibility> | R | Owner/operator/manager or source-described capacity. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `responsibility_scope_note` | Text | R | Actual limits and source-described responsibility. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `authority_decision_id` | UUID → [authority_decision.id](../../platform/access/dictionary.md#foundation-record-authority-decision) | C | Local accepted operating-scope decision. | Required for an asserted local authority, not merely preserved source declaration. | SETUP |

**Record rule:** Multiple roles/periods may coexist. Property owner, operator and signatory are not equated. Do not force one exclusive operator globally; accepted actual authority for a protected action must be unambiguous.

<a id="foundation-record-site"></a>

<a id="site-foundation-definition"></a>

#### `site` foundation definition

Physical premises/local place, distinct from address value and operating business.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `site_label` | Text | R | Locally meaningful place label. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `site_kind_code` | Code<site_kind> | R | Source-described premises type. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `premises_description` | Text | O | Additional meaningful physical description. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_from_on` | Date | O | Known use/start date. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `time_zone_name` | IanaZone | O | Known IANA reporting/service zone. | Do not infer an instant or legal location from a display locale. | SETUP |

**Record rule:** Address is linked through address_use. Same premises can host independently operated services; no global deduplication or shared record rights from same address.

<a id="foundation-record-facility-site-use"></a>

<a id="facility_site_use-foundation-definition"></a>

#### `facility_site_use` foundation definition

Use of a site by a facility with explicit purpose/period.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | R | Named operation. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `site_id` | UUID → [site.id](#foundation-record-site) | R | Physical place used. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `use_kind_code` | Code<facility_site_use> | R | Clinical/admin/collection/other meaningful use. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `use_scope_note` | Text | R | Parts/services and source limits. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** Several places can serve one operation and one site can host several independently scoped uses. Two buildings do not decide registration/legal scope.

<a id="foundation-record-location"></a>

<a id="location-foundation-definition"></a>

#### `location` foundation definition

Meaningful physical subdivision such as floor/room/ward or bed position.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `site_id` | UUID → [site.id](#foundation-record-site) | R | Containing site. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `parent_location_id` | UUID → [location.id](#foundation-record-location) | O | Optional containing location. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `location_label` | Text | R | Local label within its site/context. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `location_kind_code` | Code<location_kind> | R | Room/ward/position or source-described physical type. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `active_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `location_description` | Text | O | Useful description/uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** No self/ancestor cycle; parent belongs to same site unless explicitly remodelled. A bed position/location does not assert occupancy, cleaning, readiness or capacity.

<a id="foundation-record-department"></a>

<a id="department-foundation-definition"></a>

#### `department` foundation definition

Functional team/unit, not a place or necessarily a separate business.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | O | Responsible facility when this is a facility-local team. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `party_id` | UUID → [party.id](#foundation-record-party) | O | Responsible operating/group party for a shared functional team. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `department_name` | Text | R | Local functional label. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `function_description` | Text | R | Work/function served. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `responsible_person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Known named lead. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** No formal departments required for a single clinic. A named lead is not automatically authorised signatory, actual assignee or system administrator. Exactly one responsible facility or operating/group party. A group-level team may serve several explicitly accepted facilities/sites without inventing one owning hospital; this never grants group-wide records.

<a id="foundation-record-department-site-assignment"></a>

<a id="department_site_assignment-foundation-definition"></a>

#### `department_site_assignment` foundation definition

Explain a department serving a particular site and optional physical location.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `department_id` | UUID → [department.id](#foundation-record-department) | R | Functional unit. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `site_id` | UUID → [site.id](#foundation-record-site) | R | Relevant site. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `location_id` | UUID → [location.id](#foundation-record-location) | O | Relevant physical sublocation. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `assignment_scope_note` | Text | R | Which work this site association covers. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** If location supplied, it belongs to site. Cross-site unit work is explicit; assignment does not mean all-site staff/patient permission.

<a id="foundation-record-service-definition"></a>

<a id="service_definition-foundation-definition"></a>

#### `service_definition` foundation definition

Source/version-specific description of a service, not its availability or performance.

**Inherits:** Common + Provenance. **Field-policy default:** CATALOGUE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `service_name` | Text | R | Meaningful offered-work name. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |
| `service_kind_code` | Code<service_kind> | R | Service category binding. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |
| `version_label` | Text | O | Maintained/source version context. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |
| `service_code` | Text | O | Original source/registry code. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |
| `service_code_system` | Text | C | Issuer/coding system. | Required with service_code; version retained if known. | CATALOGUE |
| `service_code_version` | Text | O | Actual code-system version. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |
| `service_description` | Text | O | Work described. | No extra condition; preserve actual source/uncertainty and record rule below. | CATALOGUE |

**Record rule:** No universal CPT/ICD/service catalogue or automatic bill/rate. Code/name equality does not prove same service, licensing or billability.

<a id="foundation-record-service-offer"></a>

<a id="service_offer-foundation-definition"></a>

#### `service_offer` foundation definition

A facility offers/arranges a service, with operator/team/site delivery scope.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | R | Offering facility. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `service_definition_id` | UUID → [service_definition.id](#foundation-record-service-definition) | R | Actual service definition. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `department_id` | UUID → [department.id](#foundation-record-department) | O | Relevant department. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `fulfilling_party_id` | UUID → [party.id](#foundation-record-party) | O | Known delivering operator. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `fulfilment_kind_code` | Code<service_fulfilment> | R | In-house/external/uncertain source context. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known offer start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known offer end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `offer_scope_note` | Text | R | Delivery/acceptance constraints and source uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** Outside fulfilment remains a separate operator. Offer is not request acceptance, scheduled appointment, actual care, credentialing or payer participation. A department may be facility-local or party/group-owned; cross-facility delivery needs explicit compatible accepted scope/source, not a universal department.facility_id equality rule or automatic group access.

<a id="foundation-record-service-location-use"></a>

<a id="service_location_use-foundation-definition"></a>

#### `service_location_use` foundation definition

Relevant service delivery place without forcing team=room or service=location.

**Inherits:** Common + Provenance. **Field-policy default:** SETUP; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `service_offer_id` | UUID → [service_offer.id](#foundation-record-service-offer) | R | Service offer. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `site_id` | UUID → [site.id](#foundation-record-site) | R | Relevant site. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `location_id` | UUID → [location.id](#foundation-record-location) | O | Optional location within site. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |
| `delivery_scope_note` | Text | R | Actual work/limits here. | No extra condition; preserve actual source/uncertainty and record rule below. | SETUP |

**Record rule:** Location must belong to site; source dates and facility site use compatible where local assertion made. A linked room is not automatically staffed/ready.

<a id="foundation-record-session-offer-link"></a>

<a id="session_offer_link-foundation-definition"></a>

#### `session_offer_link` foundation definition

Optional exact association from existing service_session to a service offer.

**Inherits:** Common + Provenance. **Field-policy default:** LINK; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `service_session_id` | UUID → [service_session.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-service-session) | R | Existing planned session. | No extra condition; preserve actual source/uncertainty and record rule below. | LINK |
| `service_offer_id` | UUID → [service_offer.id](#foundation-record-service-offer) | R | Actual relevant offer. | No extra condition; preserve actual source/uncertainty and record rule below. | LINK |
| `association_basis` | Text | R | Source/basis for this relation. | No extra condition; preserve actual source/uncertainty and record rule below. | LINK |
| `intended_scope_note` | Text | R | Which offered service/session scope is represented. | No extra condition; preserve actual source/uncertainty and record rule below. | LINK |

**Record rule:** No mandatory relink for partial external arrangement or generic availability; no duplicate service_session definition or silent addition to its fields. Appointment stays separate.

<a id="foundation-record-work-engagement"></a>

<a id="work_engagement-foundation-definition"></a>

#### `work_engagement` foundation definition

A particular local person work arrangement, separate from deployment and account.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | R | Known locally associated work person. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `engagement_kind_code` | Code<engagement_kind> | R | Direct/visiting/agency/trainee or supported arrangement. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `engagement_reference` | Text | O | Actual contract/file/source number. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `designation_text` | Text | O | Source designation/post. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `appointed_on` | Date | O | Known appointment date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `joined_on` | Date | O | Known actual joining date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `ends_on` | Date | O | Known ending date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `source_period_note` | Text | O | Incomplete/source period context. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** An actual local work relationship uses a known person; unidentified historical source remains sourced evidence, not fake staff. Appointment, joining and return-from-leave differ.

<a id="foundation-record-engagement-party-role"></a>

<a id="engagement_party_role-foundation-definition"></a>

#### `engagement_party_role` foundation definition

Separate employer/agency/host/contracting-party roles within an engagement.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `work_engagement_id` | UUID → [work_engagement.id](#foundation-record-work-engagement) | R | Work arrangement. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `party_id` | UUID → [party.id](#foundation-record-party) | R | Participating party. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `party_role_code` | Code<engagement_party_role> | R | Actual employer/host/agency/other stated role. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `role_scope_note` | Text | R | Actual source limits. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** No assumed single employer=facility. This link gives no payroll, clinical or application access.

<a id="foundation-record-work-assignment"></a>

<a id="work_assignment-foundation-definition"></a>

#### `work_assignment` foundation definition

A person assigned to work at a stated site/team/service and period.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | R | Assigned person. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `work_engagement_id` | UUID → [work_engagement.id](#foundation-record-work-engagement) | O | Supporting engagement. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | R | Facility context. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `site_id` | UUID → [site.id](#foundation-record-site) | O | Site scope. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `department_id` | UUID → [department.id](#foundation-record-department) | O | Team scope. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `service_offer_id` | UUID → [service_offer.id](#foundation-record-service-offer) | O | Service scope. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `assignment_role_code` | Code<work_assignment_role> | R | Actual responsibility/function. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_from_on` | Date | O | Known starting date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `effective_until_on` | Date | O | Known ending date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `assignment_limits` | Text | O | Limits/supervision/temporary cover as source says. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `individual_clinical_scope_id` | UUID → [individual_clinical_scope.id](../../platform/access/dictionary.md#foundation-record-individual-clinical-scope) | O | Applicable separate clinical scope. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** At least a meaningful facility/function scope; supplied site/team/service must be compatible. Same person can have several assignments; ending one need not end another, engagement or credential. Roster is not patient-care acceptance.

<a id="foundation-record-professional-credential"></a>

<a id="professional_credential-foundation-definition"></a>

#### `professional_credential` foundation definition

Qualification or professional-register evidence about a local person.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | R | Locally associated professional. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `credential_kind_code` | Code<credential_kind> | R | Qualification/registration/licence source purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `credential_title` | Text | R | Actually stated qualification/registration type. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `issuing_body_label` | Text | O | Actual institution/council/source. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `credential_reference` | Text | O | Original number/reference. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `qualification_year_text` | Text | O | Actually supplied year/partial year. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `issued_on` | Date | O | Known issue/registration date. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `valid_until_on` | Date | O | Expiry only when actually applicable/known. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `source_status_text` | Text | O | Source-described current/historical status. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** Conditional to profession; not all staff need a council number. Evidence does not itself grant practice scope, employment or login; source currentness preserved.

<a id="foundation-record-credential-check"></a>

<a id="credential_check-foundation-definition"></a>

#### `credential_check` foundation definition

Actual verification event or preserved source check, not the credential itself.

**Inherits:** Common + Provenance. **Field-policy default:** WORKFORCE; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `professional_credential_id` | UUID → [professional_credential.id](#foundation-record-professional-credential) | R | Evidence checked. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `check_origin_code` | Code<verification_origin> | R | Local check versus source-described historical check. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `check_result_code` | Code<credential_check_result> | R | Supported result/uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `checked_at` | Instant | C | Actual known check instant. | Known for claimed completed local check; preserve partial outside timing in source_check_note. | EVENT |
| `checker_actor_id` | UUID → [actor.id](../../platform/access/dictionary.md#foundation-record-actor) | C | Actual local verifier. | Required for completed local check; never fabricate outside verifier actor. | DECISIONSTAMP |
| `source_checker_label` | Text | O | Outside described checker. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `check_method_source` | Text | R | Source/method actually used. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |
| `source_check_note` | Text | O | Limits/partial timing/conflicts. | No extra condition; preserve actual source/uncertainty and record rule below. | WORKFORCE |

**Record rule:** No inference of current validity from an old check. Verification and local grant separate; actual actor and audit writer distinct.

<a id="foundation-record-record-authority-scope"></a>

<a id="record_authority_scope-foundation-definition"></a>

#### `record_authority_scope` foundation definition

An explicit locally maintained responsibility context for protected records, not a schema or UI app.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `responsible_party_id` | UUID → [party.id](#foundation-record-party) | R | Actual party responsible in the stated capacity. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `scope_label` | Text | R | Meaningful local context label. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `responsibility_basis_code` | Code<record_responsibility> | R | Basis for maintenance/custody/operation, not assumed legal data ownership. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `scope_record_state_code` | Code<scope_record_state> | R | Provisional/accepted/restricted/retired context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `source_authority_note` | Text | R | Actual known basis/limits. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `authority_decision_id` | UUID → [authority_decision.id](../../platform/access/dictionary.md#foundation-record-authority-decision) | C | Local accepted scope authority. | Required before using this as active protected-action authority; provisional planning does not grant access. | AUTHORITY |

**Record rule:** Do not force SaaS customer=legal party=facility=tenant. Party can be created restricted, then accepted scope/bindings established in trusted bootstrap; no public default during linkage.

<a id="foundation-record-resource-scope-binding"></a>

<a id="resource_scope_binding-foundation-definition"></a>

#### `resource_scope_binding` foundation definition

Typed association from an exact protected local resource to its maintaining scope/sites.

**Inherits:** Common + Provenance. **Field-policy default:** AUTHORITY; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `record_authority_scope_id` | UUID → [record_authority_scope.id](#foundation-record-record-authority-scope) | R | Maintaining context. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `resource_ref` | TypedRef | R | Allowed registered resource kind plus internal UUID; exact contract, never arbitrary table/path. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `facility_id` | UUID → [facility.id](#foundation-record-facility) | O | Applicable source facility. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `site_id` | UUID → [site.id](#foundation-record-site) | O | Applicable site portion. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `scope_role_code` | Code<resource_scope_role> | R | Maintainer/affected-site/source or other explicitly reviewed role. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `binding_basis` | Text | R | Why this scope/portion applies. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_from_at` | Instant | O | Known local effective start. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |
| `effective_until_at` | Instant | O | Known ending instant. | No extra condition; preserve actual source/uncertainty and record rule below. | AUTHORITY |

**Record rule:** Repeated site portions explicit, not broad visibility OR. Full record needs applicable combined-scope rule. Physical typed FK/per-domain association strategy remains reviewable; generic unchecked UUID is prohibited.

**This owner covers:** 21proposed logical definitions/150additional field rows. These counts exclude inherited Common/Provenance fields and do not select a physical table count. The [foundation integration blueprint](../../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint) owns cross-domain links, bootstrap, workflow checks and remaining physical decisions.
