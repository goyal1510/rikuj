# Contact and identifier dictionary

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="logical-contacts-identifiers-and-patient-association-dictionary"></a>

## Logical contacts identifiers and patient association dictionary

**30 November 2026 — proposed logical foundation v1, research/design only.** This defines source-specific address/contact use, issuer references, related people and optional local particulars. It follows the [reviewed conceptual structure](../organisation/facilities/relationships.md#first-conceptual-erd-organisation-facilities-and-people), existing source field owners and [hybrid access design](../../platform/access/hybrid-access-model.md#explicit-rbac-abac-and-relationship-design). Names, logical types, requiredness, references and field-policy classes are now explicit proposals—not observed universal source forms, SQL tables/namespaces, Drizzle declarations, current legal grants or an implementation. No code, migration, project or runtime record was created.

**Shared definitions:** every definition below inherits the exact [six common columns](../../platform/data/common-columns.md#common-columns-inherited-by-every-record) and [Provenance group](../../platform/data/reusable-field-groups.md#field-group-provenance) from the existing clinical dictionary. Inheritance is explicit and does not duplicate/rename those fields. New local UUID references resolve to the named definition; original/source references remain text with issuer context. Every persisted association follows the same common-column rule. Existing68clinical definitions/437specific fields are reused unchanged, especially `person`, `patient_record`, `service_session`, `source_association` and `evidence_version`; these are not new duplicate masters.

**Requiredness:** R = known local capture fact required for this logical record; C = required only for the stated supplied pair or asserted milestone; O = optional/unknown. Do not invent exact dates, credentials, legal names, actors, authority or receipt to make an assertion pass. Preserve incomplete outside history as sourced evidence or an explicitly provisional record; asserting current local grant/approval/verification requires actual local authority and known evidence. Unknown does not become zero/false/normal/active. Empty optional selectors or missing scope never mean all records.

**Types and policy:** Text, Code<family>, UUID, Integer, Boolean, Date and Instant have the existing dictionary meanings; code bindings/allowed transitions remain reviewed vocabulary contracts, not deployed hardcoded enums. New [TypedRef/EffectRef/set meanings and guards](../../platform/access/hybrid-access-model.md#foundation-logical-types-and-reference-contracts) are explicit logical value shapes, not hidden generic JSON or automatic SQL columns. The policy column applies the [existing profiles](../../platform/access/field-policy-profiles.md#field-policy-profiles) plus four [foundation classes](../../platform/access/hybrid-access-model.md#additional-foundation-field-policy-classes). Apply record/page/action/scope/field/version/recipient conditions together; no class name is itself a grant. State/issuer/actor/signature/decision fields are command-bound, not an unrestricted input form.

<a id="logical-contacts-identifiers-and-patient-association-dictionary-index"></a>

### Logical contacts identifiers and patient association dictionary index

| Definition | Meaning | Additional fields |
| --- | --- | --- |
| [`address_source`](#foundation-record-address-source) | Reusable source-described address content without global identity semantics. | 9 |
| [`address_use`](#foundation-record-address-use) | Whose address and for which purpose/period. | 10 |
| [`contact_point`](#foundation-record-contact-point) | Actual phone/email/other contact value with source and contactability uncertainty. | 7 |
| [`contact_use`](#foundation-record-contact-use) | Who may be contacted, and for which particular operational purpose. | 12 |
| [`patient_related_person`](#foundation-record-patient-related-person) | Purpose-specific patient/booker/helper/emergency/financial association, not an authority grant. | 9 |
| [`issuer_identifier`](#foundation-record-issuer-identifier) | An actual issuer/kind-scoped external/local reference for a stated holder. | 12 |
| [`patient_particulars`](#foundation-record-patient-particulars) | Optional additional source-labelled particulars within a local registration, not a second patient master. | 8 |

<a id="foundation-record-address-source"></a>

<a id="address_source-foundation-definition"></a>

#### `address_source` foundation definition

Reusable source-described address content without global identity semantics.

**Inherits:** Common + Provenance. **Field-policy default:** CONTACT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `address_line_1` | Text | O | Actual first line or meaningful source description. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `address_line_2` | Text | O | Actual further line. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `locality` | Text | O | Supplied locality/village/town. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `district` | Text | O | Supplied district. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `state_region` | Text | O | Supplied state/region. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `postal_code` | Text | O | Source postal code as text. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `country_context` | Text | O | Actual country context. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `original_address_text` | Text | C | Original meaningful partial/unstructured address. | At least one meaningful structured component or original description; do not invent absent components. | CONTACT |
| `address_uncertainty_note` | Text | O | Limits/partial source. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |

**Record rule:** No mandatory geocode, GPS, complete postcode or India-only inferred value. Meaningful source components sufficient. Correcting one issuer/use does not silently rewrite all other holders.

<a id="foundation-record-address-use"></a>

<a id="address_use-foundation-definition"></a>

#### `address_use` foundation definition

Whose address and for which purpose/period.

**Inherits:** Common + Provenance. **Field-policy default:** CONTACT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Person holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `patient_record_id` | UUID → [patient_record.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | O | Local registration holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `party_id` | UUID → [party.id](../organisation/dictionary.md#foundation-record-party) | O | Party holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `facility_id` | UUID → [facility.id](../organisation/dictionary.md#foundation-record-facility) | O | Facility holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `site_id` | UUID → [site.id](../organisation/dictionary.md#foundation-record-site) | O | Site holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `address_source_id` | UUID → [address_source.id](#foundation-record-address-source) | R | Actual address content. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `use_purpose_code` | Code<address_use_purpose> | R | Residential/correspondence/service/registered/other actual purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `use_source_note` | Text | O | Actual reported use/uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |

**Record rule:** Exactly one holder reference. Multiple uses allowed; a household/site address does not merge holders. Source/authority scope checked on association; no universal primary-address uniqueness.

<a id="foundation-record-contact-point"></a>

<a id="contact_point-foundation-definition"></a>

#### `contact_point` foundation definition

Actual phone/email/other contact value with source and contactability uncertainty.

**Inherits:** Common + Provenance. **Field-policy default:** CONTACT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `channel_code` | Code<contact_channel> | R | Actual contact kind. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `contact_value` | Text | R | Supplied value, privately handled. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `normalised_value` | Text | O | Validated normalised representation if supported. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `contactability_state_code` | Code<contactability_state> | R | Reported/checked/unknown/retired context, not identity proof. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `checked_at` | Instant | C | Actual check instant. | Required only for locally claimed completed check. | DECISIONSTAMP |
| `checker_actor_id` | UUID → [actor.id](../../platform/access/dictionary.md#foundation-record-actor) | C | Actual local check actor/service. | Required for locally completed check; source check label stays provenance. | DECISIONSTAMP |
| `contactability_evidence` | Text | C | Actual method/evidence/uncertainty. | Required for a locally completed contactability claim: actual method/source and checked value context. Do not record OTP/password/token secrets. | CONTACT |

**Record rule:** Same phone/email can belong to many purpose uses. Normalisation/check does not establish identity, consent, representation or deliverability forever; no public global lookup.

<a id="foundation-record-contact-use"></a>

<a id="contact_use-foundation-definition"></a>

#### `contact_use` foundation definition

Who may be contacted, and for which particular operational purpose.

**Inherits:** Common + Provenance. **Field-policy default:** CONTACT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Person holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `patient_record_id` | UUID → [patient_record.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | O | Local registration holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `party_id` | UUID → [party.id](../organisation/dictionary.md#foundation-record-party) | O | Party holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `facility_id` | UUID → [facility.id](../organisation/dictionary.md#foundation-record-facility) | O | Facility holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `site_id` | UUID → [site.id](../organisation/dictionary.md#foundation-record-site) | O | Site holder. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `contact_point_id` | UUID → [contact_point.id](#foundation-record-contact-point) | R | Actual value. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `contact_person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Known person answering/holding value if different. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `use_purpose_code` | Code<contact_use_purpose> | R | Booking/contact/billing/other specified purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `stated_relationship` | Text | O | Source-described relationship. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `message_preference_code` | Code<communication_preference> | O | Actually stated preference/unknown context. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | CONTACT |

**Record rule:** Exactly one holder; contact_person_id is not authority. Message permission and content selection checked separately. A claimed preference does not overrule applicable rights/restrictions or create blanket consent.

<a id="foundation-record-patient-related-person"></a>

<a id="patient_related_person-foundation-definition"></a>

#### `patient_related_person` foundation definition

Purpose-specific patient/booker/helper/emergency/financial association, not an authority grant.

**Inherits:** Common + Provenance. **Field-policy default:** IDENT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `patient_record_id` | UUID → [patient_record.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | R | Particular local patient context. | No extra condition; preserve actual source/uncertainty and record rule below. | SUBJECTLINK |
| `related_person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Known locally associated other person. | No extra condition; preserve actual source/uncertainty and record rule below. | SUBJECTLINK |
| `source_person_label` | Text | C | Meaningful supplied other-person identity when not linked. | Required if no related_person_id; no fake person. | IDENT |
| `relationship_purpose_code` | Code<patient_relationship_purpose> | R | Actual purpose, repeated where needed. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `stated_relationship` | Text | O | Source claim such as parent/spouse, not legal conclusion. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `contact_use_id` | UUID → [contact_use.id](#foundation-record-contact-use) | O | Relevant contact for this purpose. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `effective_from_on` | Date | O | Known start. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `effective_until_on` | Date | O | Known end. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `association_limits` | Text | O | Scope/uncertainty/assistance context. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |

**Record rule:** Named guarantor/guardian/emergency contact/booker/payer need not be same person. Representation, financial obligation and clinical consent are separate evidence/decisions.

<a id="foundation-record-issuer-identifier"></a>

<a id="issuer_identifier-foundation-definition"></a>

#### `issuer_identifier` foundation definition

An actual issuer/kind-scoped external/local reference for a stated holder.

**Inherits:** Common + Provenance. **Field-policy default:** IDENT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `person_id` | UUID → [person.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-person) | O | Person holder. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `patient_record_id` | UUID → [patient_record.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | O | Local registration holder. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `party_id` | UUID → [party.id](../organisation/dictionary.md#foundation-record-party) | O | Party holder. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `facility_id` | UUID → [facility.id](../organisation/dictionary.md#foundation-record-facility) | O | Facility holder. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `site_id` | UUID → [site.id](../organisation/dictionary.md#foundation-record-site) | O | Site holder. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `identifier_kind_code` | Code<identifier_kind> | R | Actual source reference kind. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `identifier_value` | Text | R | Original supplied reference. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `issuer_party_id` | UUID → [party.id](../organisation/dictionary.md#foundation-record-party) | O | Known issuer. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `issuer_label` | Text | C | Actual source issuer/context when not linked. | Required or explicit source uncertainty when issuer unknown; never claim globally verified reference. | IDENT |
| `identifier_scope_note` | Text | R | Issuer/system/period/purpose and unknowns. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `valid_from_on` | Date | O | Actual known validity start. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `valid_until_on` | Date | O | Actual known end. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |

**Record rule:** Exactly one holder. Not public_id, clinical code, identity proof or automatic match; no cross-issuer unique-value assumption. Existing patient_record.local_reference retains its original meaning, no forced duplicated copy.

<a id="foundation-record-patient-particulars"></a>

<a id="patient_particulars-foundation-definition"></a>

#### `patient_particulars` foundation definition

Optional additional source-labelled particulars within a local registration, not a second patient master.

**Inherits:** Common + Provenance. **Field-policy default:** IDENT; individual field policy below takes precedence without widening record access.

| Field name | Logical type / relationship | Required | Purpose | Conditional rule / limit | Field policy |
| --- | --- | --- | --- | --- | --- |
| `patient_record_id` | UUID → [patient_record.id](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) | R | Maintaining local registration. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `preferred_name` | Text | O | Supplied preferred name. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `source_sex_text` | Text | O | Actually source-labelled sex entry. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `source_gender_text` | Text | O | Actually source-labelled gender entry, distinct from sex. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `preferred_language_text` | Text | O | Stated communication language. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `communication_assistance_note` | Text | O | Necessary reported assistance/uncertainty. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `recorded_as_of_on` | Date | O | Known source/as-of date. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |
| `supersedes_particulars_id` | UUID → [patient_particulars.id](#foundation-record-patient-particulars) | O | Prior maintained version if applicable. | No extra condition; preserve actual source/uncertainty and record rule below. | IDENT |

**Record rule:** At least one meaningful supplied particular or limitation; no default male, forced binary, inferred sex/gender conversion or clinical impairment diagnosis. DOB/age/name source fields remain existing person/patient_record, not duplicated here. Supersedes link must concern the same local patient and be directed/acyclic; original source and older particulars retained.

**This owner covers:** 7proposed logical definitions/67additional field rows. These counts exclude inherited Common/Provenance fields and do not select a physical table count. The [foundation integration blueprint](../../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint) owns cross-domain links, bootstrap, workflow checks and remaining physical decisions.
