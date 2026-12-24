# Server View Configuration — Physical Gap Review

Status: proposed physical delta, 17 December 2026. Owner: Codex for reconciliation. [Selected behaviour](../../execution/server-view-contract.md) · [Existing438-table manifest](README.md) · [Selected shared contracts](shared-contracts.md). This is a review ledger, not a replacement manifest, new dictionary baseline, generated Drizzle schema or applied migration. Existing438table/28schema counts remain unchanged until the canonical specification is explicitly revised and checked.

## Existing Owners Reused

The following field review used the saved current physical chapters; hosted/project structure was not queried.

| Existing owner | Existing support | Exact gap/action |
| --- | --- | --- |
| `reference.code_sets`, `code_set_versions`, `code_values` | Family/version identity, labels, code, colour/order, publication/retirement | Preserve stable family/code meaning across releases; add per-business selectable availability through its own owner below. Do not use presentation retirement as workflow-state deletion |
| `applications.option_presentation_versions` | Exact option FK, label/colour/icon override, effective dates and prior version | Reuse presentation ownership. Add optional facility scope and resolve override precedence explicitly; no new arbitrary CSS/SQL fields |
| `applications.page_configuration_versions` | Page key, default page size, allowed columns, default sorts/filters, projection FK and effective/prior version | Add publication/schema/query-contract version, facility scope, selectable page sizes, default grouping/density and transactional child definitions |
| `applications.preference_versions` | Actor/page/data-space, page size, sorts/visibility/grouping/filter JSON | Add typed envelope version, column order, density, scope selection and predecessor/current-selection semantics; record only deliberately saved personal defaults, not every URL transition |
| `applications.saved_views` | Named actor/page/data-space definition, coarse sharing scope/version label | Keep identity/name/owner. Add immutable revision child; migrate existing filter_definition meaning explicitly rather than maintaining two authoritative copies. Add archive/current-revision semantics and explicit grants, not merely a sharing_scope label |
| `analytics.metric_definition_versions` | Metric identity, numerator/denominator/date/exclusion/freshness definitions | Add registered executor key/version and validated parameter contract. Existing prose is explanatory metadata, not executable SQL |
| `analytics.report_definition_versions` | Population/parameter/projection/drilldown contracts and versions | Reuse for actual reports. Temporary table URLs do not become report runs or snapshots |
| `patient.patient_particulars` | Separate source_gender_text/source_sex_text and source/patient links | Proposed optional `gender_option_value_id` UUID FK to `reference.code_values`, with exact governed gender family/version validation; preserve source text and actual selection/mapping provenance. No default/label-based inference; do not reuse it as recorded sex. Reconcile the owning patient dictionary/revision path before V1 accepts this field |
| Existing IAM/projection/audit/operation owners | Real actor, data-space/site/resource grants, field projections, protected operation audit | Reuse enforcement. Stored view scope is a requested selection, never a replacement IAM grant |

Metadata additions remain typed and bounded. Existing generic wording such as 'known source/event value' on application configuration must be replaced with exact registered page/config semantics at V1; do not seed artificial source evidence to satisfy it.

## Proposed New Owners

Nine supporting owners are proposed below. They do not imply nine migrations or implementation approval. All inherit the six required common columns (`id`, `created_at`, `created_by`, `updated_at`, `updated_by`, `public_id`) and the existing business-scope, UUIDv7, row-version, identifier allocator and typed-owner/audit requirements where applicable. Normal public_id remains under the existing numbering contract; register each new kind in V1. The random URL view_ref is a separate purpose-specific reference, not a change to patient/claim public IDs.

### 1. `applications.view_state_snapshots`

| Proposed field | Logical physical type | Requirement / meaning |
| --- | --- | --- |
| `data_space_id`, `owner_actor_id` | UUID FKs | Required; actual business and creator; composite same-space guards |
| `view_ref` | text | Required; unique192-bit random base64url reference, length32; no identity/PHI encoding |
| `page_key`, `query_key` | text | Required registered matching page/query pair |
| `state_schema_version`, `query_contract_version` | integer | Required positive supported versions |
| `page_configuration_version_id` | UUID FK | Required exact published configuration version |
| `scope_mode` | governed code + pinned version | Required explicit-sites versus all-current-permitted-sites; never an authority claim |
| `state_payload` | JSONB | Required validated envelope from the execution owner;64KiB cap, no row/credential payload |
| `paging_context` | JSONB | Optional registered server-only semantic anchor/group position, bounded; not an indefinitely valid transport cursor |
| `source_saved_view_revision_id` | UUID FK | Optional exact named revision used to initialise this state |
| `payload_fingerprint` | bytea | Optional server-keyed canonical digest scoped to owner/page/scope/config for bounded deduplication; never cross-user raw sensitive-text hashes |
| `client_request_key` | text | Required bounded idempotency key scoped to actor/business/create action; same key/different body conflicts |
| `expires_at` | timestamptz(6) | Required finite future expiry; initial temporary-state policy24hours |
| `revoked_at`, `revoked_by` | timestamptz(6), actor FK | Optional paired revocation metadata; body/page/query/scope/config remain immutable |

State payload is protected patient-adjacent data, readable only through current owner/grant checks. It is not stored in public schema or browser-accessible tables. Normal expiry does not hard-delete evidence with a hold. Payload disposal must reconcile the existing immutable-record/retention contracts before SQL is generated.

### 2. `applications.view_state_scope_members`

Required `data_space_id`, `view_state_snapshot_id` FK; `facility_id` FK required for an explicit facility member, `site_id` FK optional for a narrower site. Add registered `scope_dimension`, `sort_order` integer. Unique parent/facility/site/dimension membership with explicit null semantics. No empty explicit selection masquerades as all sites. Site must belong to the selected facility under the existing applicable facility-site relationships; all-current-permitted scope has no persisted grant list. Validate current authorisation on every read. Use concrete relationships rather than facility UUID arrays with no integrity checks in opaque JSON.

### 3. `applications.saved_view_revisions`

Required `data_space_id`, `saved_view_id` FK, positive `revision_number`, `page_configuration_version_id` FK, `query_key`, `query_contract_version`, `state_schema_version`, typed `definition_payload`; optional `previous_revision_id` FK and archive/revocation metadata. Unique `(data_space_id,saved_view_id,revision_number)`. Exact named definition is immutable; parameters that remain dynamic, such as Today, are explicitly typed relative parameters with a date basis, not a previously evaluated date silently labelled Today. References to a revision do not follow the latest root automatically. Root current-revision selection uses expected row_version and same-root guards; no cyclic predecessor links.

### 4. `applications.view_access_grants`

Required `data_space_id`, `recipient_actor_id` FK, actual `granted_by` actor FK, `granted_at`, `expires_at`, allowlisted `purpose_key`; optional concrete existing disclosure/approval decision FK where the applicable policy requires it. Exactly one of `view_state_snapshot_id` or `saved_view_revision_id` is populated, each a concrete FK with same-space checks. Optional paired `revoked_at`/`revoked_by`. Initial permission is read-use only: no editing, delegation, copying new grants or broader patient access. Effective expiry cannot exceed a temporary parent. Owner sharing/revocation authority and recipient business membership are verified, not inferred from an email address. No default anonymous or whole-business grant.

### 5–8. Published Page-Configuration Children

All four owners have required `data_space_id`, `page_configuration_version_id` FK, stable registered key and integer display order. Their version is the parent publication; do not publish a child independently. Unique keys/order rules and concrete same-space parent/projection compatibility are validated atomically.

| Proposed owner | Required specific fields | Optional / conditional fields |
| --- | --- | --- |
| `applications.page_column_definitions` | `column_key`, `field_key`, `display_label`, `renderer_key`, `default_visible`, `can_hide`, `can_sort`, `can_search`, `can_group` | Allowed width/pinning bounds; required primary link columns cannot be hidden; query/projection registry decides supported flags |
| `applications.page_filter_definitions` | `filter_key`, `field_key`, registered `value_type`, bounded `operator_keys`, typed `default_value` or explicit absent default | `option_source_key`, governed family/version FK pair, bounded source parameters, multi-select/count semantics. An option source selects a supported lookup, not an arbitrary API URL |
| `applications.page_group_definitions` | `group_key`, `field_key`, bounded registered aggregate keys, `order_policy_key`, `null_label`, positive `child_page_size` | Governed family/version relation and permitted bucketing parameters; no arbitrary date/clinical formula strings |
| `applications.page_card_definitions` | `card_key`, `display_label`, `metric_definition_version_id` FK, `population_policy_key`, `date_basis_key`, semantic `colour_token`, `is_filter_action` | Typed `click_predicate`, `replaced_filter_keys`, `selected_predicate`, `self_excluded_filter_keys`, freshness parameters. Predicate required for actionable card; no action invented for a descriptive card |

Metric executor/click predicate compatibility is checked before publication. The same status predicate used by a card and filter remains one dimension, not two duplicate active filters. Card population/exclusion parameters must not remove authority conditions.

### 9. `applications.option_availability_versions`

Required `data_space_id`, `option_value_id` FK to an exact governed reference option, `allow_new_selection` boolean, `effective_from_at`, `availability_policy_version`; optional `facility_id` FK, `effective_until_at`, `previous_version_id` FK and bounded change reason. Non-overlapping effective periods per option/scope; business base plus explicit facility override are deterministic. This chooses where an existing governed value can be newly selected. It does not rewrite an existing patient's value, publish a new clinical meaning or make a retired family generally active. Existing historical display/search remains permitted under current access. All new writes revalidate exact family/version and availability inside the protected command.

## Patient Option Relationship Gap

The saved `patient.patient_particulars` definition has separate source gender/sex text but no explicit controlled gender-option FK. A configurable dropdown alone would not connect a patient to the governed value. The proposed nullable `gender_option_value_id` retains the exact code-value version with family validation; an unknown/unmapped source stays null with original text. Existing records must not be backfilled merely by matching labels. Where an actual normalisation is performed, retain its basis/actor/source through the existing patient particulars/revision command; decide whether an additional bounded mapping-context field is needed at V1. Updating availability never changes this FK. Recorded sex requires its own meaning/family if later normalised, not reuse of this relationship. This is a proposed domain refinement, not an applied column.

## Existing-Owner Additions To Finalise In V1

| Owner | Proposed additions/refinement |
| --- | --- |
| Page configuration | `schema_version`, `query_key`, `query_contract_version`, `publication_state`, nullable `facility_id`, `allowed_page_sizes`, `default_group_keys`, `default_density`, published-child graph validation. Preserve effective/prior version and projection FK |
| Preferences | `preference_schema_version`, `column_order`, `density`, explicit scope mode/facility selection, `previous_version_id` and unique current-selection semantics. Do not copy temporary sensitive search into durable defaults automatically |
| Saved-view root | `current_revision_id`, archive fields, concrete revision command/version rules. Explicitly migrate legacy JSON into an initial revision before removing/deprecating the old write path |
| Option presentation | Optional facility override scope; prove same business and deterministic base/override lookup; no availability semantics hidden in colour/label fields |
| Metric definitions | `executor_key`, `executor_version`, typed `parameters_contract` and clear semantic version relation. Existing prose retained as explanation |

These are gaps against saved definitions, not a statement that their columns are currently absent in a remotely inspected database. No hosted comparison was performed in this task. At V1 compare actual maintained Drizzle schema/structural fixtures before accepting any ALTER/new owner proposal.

## Constraints, Index Candidates And Migration Dependencies

- Enforce current-user/business boundaries, concrete FKs, same-space pairs and field projection on reads/writes. Runtime role has forced/default-deny RLS and no direct browser metadata/state mutation; validate role behaviour using actual existing enforcement contracts before enabling anything. Configuration publishing is a separate permission from using a view. Share-grant authority cannot manufacture data access.
- Unique `view_ref`; unique actor/business/client-request key. Index `(data_space_id,owner_actor_id,page_key,created_at)` for bounded private-state management; index `expires_at` for batch expiry. Never use a partial-index predicate such as `expires_at > now()`; current time is not immutable.
- Scope-member referencing indexes lead with `(data_space_id,view_state_snapshot_id)` and target indexes follow the actual join plan. Child metadata indexes lead with `(data_space_id,page_configuration_version_id,display_order)`; verify existing-prefix reuse rather than adding a redundant index per FK blindly.
- Grants need concrete target/recipient lookup indexes and expiry/revocation filtering. Named revisions need root/revision uniqueness and current-root FK checks. Active configuration/availability use non-overlap guards under publication locks; same-scope intervals are half-open with an explicit open upper bound, not infinity sentinels.
- Deduplication is an optimisation, not unique global query identity. Retry uniqueness is explicit; no accidental uniqueness constraint on patient search text or payload hash. Cross-tab changes create independent immutable snapshots; no last-writer-wins mutation of a shared link.
- Initial state TTL24hours and API cursor TTL15minutes are different mechanisms. Restore safe semantic position after full validation or explicitly reset its page with notice. Do not increase cursor validity to match a long-lived URL.
- Measure query plans for actual patient/site/projection joins, status/option lookups, search, sort/tie-breaker, card populations and grouping. The metadata tables do not create efficient domain indexes automatically. No benchmark/capacity certification is implied.

Proposed dependency order after V1 review: (1) registry/option publication contracts and existing FK roots; (2) parent page-config refinements and column/filter/group children; (3) metric executor refinement and card children; (4) preference/named-root refinements and immutable named revisions; (5) temporary state and concrete scope members; (6) explicit view grants; (7) retention/revocation/cache policies, positive/negative role tests and query performance; (8) Patient Directory then remaining owner rollout. Add circular root/current-revision FKs only after both owners exist and verify deferred transactional integrity. These are build dependencies, not permission to create migrations now.

## Review Gate Before Physical Specification Changes

Confirm ownership/typed-reference kinds, exact page/query keys, scope membership, grant/disclosure links, retained versus purgeable audit semantics, option-family publication authority, default relative-date handling, migration of existing saved/preference JSON, and allowed quota policy. Carry SV01–SV20 from the execution owner into actual tests. Publish a checked canonical manifest delta before Drizzle generation. Hosting remains deferred.
